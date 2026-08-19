import sampleData from "../data/sampleData.json";

/**
 * Service to fetch public subreddit hot posts with client-side & sample fallback.
 */

/**
 * Sanitizes and validates a subreddit name input.
 * @param {string} input
 * @returns {{ valid: boolean, name: string, error?: string }}
 */
export function sanitizeSubredditInput(input) {
  if (!input || typeof input !== "string") {
    return { valid: false, name: "", error: "Please enter a subreddit name." };
  }

  let cleaned = input.trim();
  cleaned = cleaned.replace(/^\/?(r\/)?/i, "");
  cleaned = cleaned.replace(/\/$/, "");

  if (!cleaned) {
    return { valid: false, name: "", error: "Subreddit name cannot be empty." };
  }

  const subredditRegex = /^[a-zA-Z0-9_]{2,21}$/;
  if (!subredditRegex.test(cleaned)) {
    return {
      valid: false,
      name: cleaned,
      error:
        "Subreddit names must be 2–21 characters and contain only letters, numbers, and underscores.",
    };
  }

  return { valid: true, name: cleaned };
}

/**
 * Helper to process raw Reddit listing JSON into clean post objects.
 */
function parseRedditPosts(children, subredditName) {
  return children.map((item, index) => {
    const p = item.data;
    return {
      id: p.id || `post-${index}`,
      title: p.title || "Untitled Post",
      score: p.score ?? 0,
      numComments: p.num_comments ?? 0,
      permalink: p.permalink
        ? `https://reddit.com${p.permalink}`
        : `https://reddit.com/r/${subredditName}`,
      createdUtc: p.created_utc || Math.floor(Date.now() / 1000),
      author: p.author || "deleted",
      flair: p.link_flair_text || null,
      isStickied: Boolean(p.stickied),
      thumbnail:
        p.thumbnail && p.thumbnail.startsWith("http") ? p.thumbnail : null,
      url: p.url || null,
    };
  });
}

/**
 * Fetches up to 50 hot posts from a public subreddit.
 * Tier 1: Direct client-side fetch from Reddit API.
 * Tier 2: Serverless endpoint (/api/reddit).
 * Tier 3: Local bundled sample dataset fallback.
 *
 * @param {string} subreddit
 * @returns {Promise<{ posts: Array, subredditName: string, fetchedAt: string, isSampleData: boolean }>}
 */
export async function fetchSubredditHotPosts(subreddit) {
  const { valid, name, error } = sanitizeSubredditInput(subreddit);
  if (!valid) {
    throw new Error(error);
  }

  // 1. Try Direct Client-Side Fetch from Browser
  const directUrl = `https://www.reddit.com/r/${encodeURIComponent(name)}/hot.json?limit=50`;
  try {
    const directRes = await fetch(directUrl, {
      headers: {
        "User-Agent": "web:subreddit-vibe-check:v1.0.0 (by /u/vibecheck_bot2)",
        Accept: "application/json",
      },
    });

    if (directRes.ok) {
      const json = await directRes.json();
      const children = json?.data?.children;
      if (Array.isArray(children) && children.length > 0) {
        return {
          posts: parseRedditPosts(children, name),
          subredditName: name,
          fetchedAt: new Date().toISOString(),
          isSampleData: false,
        };
      }
    }
  } catch (err) {
    console.warn(
      `[redditApi] Direct client-side fetch for r/${name} failed:`,
      err,
    );
  }

  // 2. Try Server-Side Endpoint
  try {
    const serverRes = await fetch(
      `/api/reddit?subreddit=${encodeURIComponent(name)}`,
    );
    if (serverRes.ok) {
      const json = await serverRes.json();
      const children = json?.data?.children;
      if (Array.isArray(children) && children.length > 0) {
        return {
          posts: parseRedditPosts(children, name),
          subredditName: name,
          fetchedAt: new Date().toISOString(),
          isSampleData: false,
        };
      }
    }
  } catch (err) {
    console.warn(
      `[redditApi] Serverless endpoint fetch for r/${name} failed:`,
      err,
    );
  }

  // 3. Fallback to Local Bundled Sample Dataset
  console.info(
    `[redditApi] Live API access unavailable. Using cached sample dataset for r/${name}`,
  );
  const key = name.toLowerCase();
  const isExactSample = Boolean(sampleData[key]);
  const samplePayload = sampleData[key] || sampleData.technology;

  if (samplePayload?.data?.children?.length > 0) {
    return {
      posts: parseRedditPosts(samplePayload.data.children, name),
      subredditName: name,
      fetchedAt: new Date().toISOString(),
      isSampleData: true,
      isExactSample,
    };
  }

  throw new Error(`Unable to load data or sample fallback for r/${name}.`);
}
