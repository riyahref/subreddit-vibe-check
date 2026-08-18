/**
 * Service to fetch public subreddit hot posts via the serverless function.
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
 * Fetches up to 50 hot posts from a public subreddit via /api/reddit serverless endpoint.
 * @param {string} subreddit
 * @returns {Promise<{ posts: Array, subredditName: string, fetchedAt: string }>}
 */
export async function fetchSubredditHotPosts(subreddit) {
  const { valid, name, error } = sanitizeSubredditInput(subreddit);
  if (!valid) {
    throw new Error(error);
  }

  const apiUrl = `/api/reddit?subreddit=${encodeURIComponent(name)}`;

  let response;
  try {
    response = await fetch(apiUrl);
  } catch (err) {
    throw new Error(
      "Network failure: Unable to reach API server. Please check your connection.",
    );
  }

  let json;
  try {
    json = await response.json();
  } catch (err) {
    throw new Error(`Subreddit "r/${name}" returned an invalid response.`);
  }

  if (response.status === 404 || json.error === 404) {
    throw new Error(json.message || `Subreddit "r/${name}" was not found.`);
  }

  if (response.status === 403 || json.error === 403) {
    throw new Error(
      json.message ||
        `Access denied to "r/${name}". This subreddit may be private or banned.`,
    );
  }

  if (response.status === 429 || json.error === 429) {
    throw new Error(
      json.message ||
        "Reddit rate limit reached. Please wait a few seconds and try again.",
    );
  }

  if (response.status === 400 || json.error === 400) {
    throw new Error(json.message || "Invalid subreddit parameter.");
  }

  if (!response.ok || json.error) {
    throw new Error(json.message || `Error fetching subreddit "r/${name}".`);
  }

  const children = json?.data?.children;

  if (!Array.isArray(children)) {
    throw new Error(
      `Subreddit "r/${name}" was not found or has no public post data.`,
    );
  }

  if (children.length === 0) {
    throw new Error(
      `Subreddit "r/${name}" exists but has no hot posts right now.`,
    );
  }

  const posts = children.map((item, index) => {
    const p = item.data;
    return {
      id: p.id || `post-${index}`,
      title: p.title || "Untitled Post",
      score: p.score ?? 0,
      numComments: p.num_comments ?? 0,
      permalink: p.permalink
        ? `https://reddit.com${p.permalink}`
        : `https://reddit.com/r/${name}`,
      createdUtc: p.created_utc || Math.floor(Date.now() / 1000),
      author: p.author || "deleted",
      flair: p.link_flair_text || null,
      isStickied: Boolean(p.stickied),
      thumbnail:
        p.thumbnail && p.thumbnail.startsWith("http") ? p.thumbnail : null,
      url: p.url || null,
    };
  });

  return {
    posts,
    subredditName: name,
    fetchedAt: new Date().toISOString(),
  };
}
