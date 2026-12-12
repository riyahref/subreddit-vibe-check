/**
 * Vercel Serverless Function: fetch a subreddit's hot posts through Reddit's
 * official OAuth API (application-only "client_credentials" grant).
 *
 * Set REDDIT_CLIENT_ID and REDDIT_CLIENT_SECRET (create a "script" or "web"
 * app at https://www.reddit.com/prefs/apps). Without them this endpoint
 * returns 503 and the client falls back to the bundled sample dataset.
 */

const USER_AGENT = "web:subreddit-vibe-check:v1.0.0 (by /u/vibecheck_bot2)";
let cachedToken = null; // { value, expiresAt }

async function getAppToken(clientId, clientSecret) {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.value;
  }
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": USER_AGENT,
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) {
    throw new Error(`Reddit token request failed (${res.status})`);
  }
  const json = await res.json();
  cachedToken = {
    value: json.access_token,
    expiresAt: Date.now() + (json.expires_in || 3600) * 1000,
  };
  return cachedToken.value;
}

export default async function handler(req, res) {
  const subreddit = req.query?.subreddit;

  if (!subreddit || typeof subreddit !== "string") {
    return res.status(400).json({
      error: 400,
      message: "Please provide a subreddit parameter.",
    });
  }

  const cleaned = subreddit
    .trim()
    .replace(/^\/?(r\/)?/i, "")
    .replace(/\/$/, "");
  const subredditRegex = /^[A-Za-z0-9_]{2,21}$/;

  if (!subredditRegex.test(cleaned)) {
    return res.status(400).json({
      error: 400,
      message:
        "Subreddit names must be 2–21 characters and contain only letters, numbers, and underscores.",
    });
  }

  const clientId = process.env.REDDIT_CLIENT_ID;
  const clientSecret = process.env.REDDIT_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return res.status(503).json({
      error: 503,
      message: "Live Reddit access is not configured on this deployment.",
    });
  }

  let redditData;
  try {
    const token = await getAppToken(clientId, clientSecret);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    const redditRes = await fetch(
      `https://oauth.reddit.com/r/${encodeURIComponent(cleaned)}/hot?limit=50&raw_json=1`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "User-Agent": USER_AGENT,
          Accept: "application/json",
        },
        signal: controller.signal,
      },
    );
    clearTimeout(timeoutId);

    if (redditRes.status === 404) redditData = { error: 404 };
    else if (redditRes.status === 403) redditData = { error: 403 };
    else if (redditRes.status === 429) redditData = { error: 429 };
    else if (!redditRes.ok) redditData = { error: redditRes.status };
    else redditData = await redditRes.json();
  } catch (err) {
    console.log(`[api/reddit] Reddit API request failed for r/${cleaned}: ${err.message}`);
    return res.status(502).json({
      error: 502,
      message: "Unable to reach Reddit right now. Please try again in a moment.",
    });
  }

  // Handle Reddit-level error structures returned inside the payload
  if (redditData.error === 404 || redditData.message === "Not Found") {
    return res.status(404).json({
      error: 404,
      message: `Subreddit "r/${cleaned}" was not found.`,
    });
  }

  if (
    redditData.error === 403 ||
    redditData.message === "Forbidden" ||
    redditData.reason === "private" ||
    redditData.reason === "banned"
  ) {
    return res.status(403).json({
      error: 403,
      message: `Couldn't fetch r/${cleaned} right now — it may be private, banned, or temporarily unavailable. Please try again.`,
    });
  }

  if (redditData.error === 429) {
    return res.status(429).json({
      error: 429,
      message:
        "Reddit rate limit reached. Please wait a few seconds and try again.",
    });
  }

  if (redditData.error) {
    return res.status(500).json({
      error: 500,
      message: `Couldn't fetch r/${cleaned} right now — it may be private, banned, or temporarily unavailable. Please try again.`,
    });
  }

  return res.status(200).json(redditData);
}
