/**
 * Vercel Serverless Function to proxy public Reddit hot posts.
 * Server-side proxying avoids browser CORS restrictions and bypasses cloud IP blocks.
 */

// Server-side proxy fallback exists because Reddit blocks direct unauthenticated requests from cloud/datacenter IPs as of their 2026 anti-bot policy.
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

  const targetUrl = `https://www.reddit.com/r/${encodeURIComponent(cleaned)}/hot.json?limit=50`;
  const userAgent = "web:subreddit-vibe-check:v1.0.0 (by /u/vibecheck_bot2)";

  const proxies = [
    `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`,
    `https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`,
  ];

  let redditData = null;

  for (const proxyUrl of proxies) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      const proxyRes = await fetch(proxyUrl, {
        headers: {
          "User-Agent": userAgent,
          Accept: "application/json",
        },
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!proxyRes.ok) {
        continue;
      }

      const text = await proxyRes.text();
      let json;
      try {
        json = JSON.parse(text);
      } catch (err) {
        continue;
      }

      // Filter out CorsProxy paid-plan limit error response
      if (
        json?.error &&
        typeof json.error === "string" &&
        json.error.includes("Server-side requests are not allowed")
      ) {
        continue;
      }

      redditData = json;
      break;
    } catch (err) {
      // Proxy failed or timed out, attempt next proxy fallback
      continue;
    }
  }

  if (!redditData) {
    console.log(
      `[api/reddit] All proxies failed to reach Reddit for r/${cleaned}`,
    );
    return res.status(502).json({
      error: 502,
      message:
        "Unable to reach Reddit right now. Please try again in a moment.",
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
