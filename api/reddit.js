/**
 * Vercel Serverless Function to proxy public Reddit hot posts.
 * Server-side fetching avoids browser CORS restrictions while attaching
 * a proper User-Agent header.
 */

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

  const redditUrl = `https://www.reddit.com/r/${encodeURIComponent(cleaned)}/hot.json?limit=50`;

  try {
    const redditRes = await fetch(redditUrl, {
      headers: {
        "User-Agent": "web:subreddit-vibe-check:v1.0.0 (by /u/vibecheck_app)",
        Accept: "application/json",
      },
    });

    if (redditRes.status === 404) {
      return res.status(404).json({
        error: 404,
        message: `Subreddit "r/${cleaned}" was not found.`,
      });
    }

    if (redditRes.status === 403) {
      return res.status(403).json({
        error: 403,
        message: `Access denied to "r/${cleaned}". This subreddit may be private, quarantined, or banned.`,
      });
    }

    if (redditRes.status === 429) {
      return res.status(429).json({
        error: 429,
        message:
          "Reddit rate limit reached. Please wait a few seconds and try again.",
      });
    }

    if (!redditRes.ok) {
      return res.status(redditRes.status).json({
        error: redditRes.status,
        message: `Reddit API returned HTTP error ${redditRes.status}.`,
      });
    }

    const data = await redditRes.json();
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({
      error: 500,
      message: "Network failure while attempting to reach Reddit servers.",
    });
  }
}
