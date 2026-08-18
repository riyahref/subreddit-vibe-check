import Sentiment from "sentiment";

const sentiment = new Sentiment();

/**
 * Analyzes sentiment for a list of Reddit posts using the 'sentiment' npm package.
 * @param {Array} posts
 * @returns {Object} Analyzed posts and aggregate vibe report
 */
export function analyzeSubredditVibe(posts) {
  if (!Array.isArray(posts) || posts.length === 0) {
    return null;
  }

  let totalComparative = 0;
  let totalRawScore = 0;
  let positiveCount = 0;
  let neutralCount = 0;
  let negativeCount = 0;

  let mostPositivePost = null;
  let mostNegativePost = null;

  const analyzedPosts = posts.map((post) => {
    const result = sentiment.analyze(post.title);
    const rawScore = result.score;
    const comparative = result.comparative;
    const positiveWords = result.positive || [];
    const negativeWords = result.negative || [];

    // Categorization logic based on comparative score and raw score thresholds
    let category = "neutral";
    if (comparative > 0.03 || rawScore > 0) {
      category = "positive";
      positiveCount++;
    } else if (comparative < -0.03 || rawScore < 0) {
      category = "negative";
      negativeCount++;
    } else {
      neutralCount++;
    }

    totalComparative += comparative;
    totalRawScore += rawScore;

    const analyzedItem = {
      ...post,
      sentiment: {
        rawScore,
        comparative,
        positiveWords,
        negativeWords,
        category,
      },
    };

    if (
      !mostPositivePost ||
      comparative > mostPositivePost.sentiment.comparative
    ) {
      mostPositivePost = analyzedItem;
    }
    if (
      !mostNegativePost ||
      comparative < mostNegativePost.sentiment.comparative
    ) {
      mostNegativePost = analyzedItem;
    }

    return analyzedItem;
  });

  const total = analyzedPosts.length;
  const avgComparative = total > 0 ? totalComparative / total : 0;
  const avgScore = total > 0 ? totalRawScore / total : 0;

  const posPercent = Math.round((positiveCount / total) * 100);
  const neuPercent = Math.round((neutralCount / total) * 100);
  const negPercent = Math.max(0, 100 - posPercent - neuPercent);

  // Overall Vibe Classification based on aggregate metrics
  let overallVibe = "Mixed";
  let vibeTone = "neutral";

  if (avgComparative >= 0.12 || posPercent >= 60) {
    overallVibe = "Overwhelmingly Positive";
    vibeTone = "high-positive";
  } else if (
    avgComparative >= 0.03 ||
    (posPercent > negPercent && posPercent >= 40)
  ) {
    overallVibe = "Mostly Positive";
    vibeTone = "positive";
  } else if (avgComparative <= -0.12 || negPercent >= 60) {
    overallVibe = "Overwhelmingly Negative";
    vibeTone = "high-negative";
  } else if (
    avgComparative <= -0.03 ||
    (negPercent > posPercent && negPercent >= 40)
  ) {
    overallVibe = "Mostly Negative";
    vibeTone = "negative";
  } else {
    overallVibe = "Mixed & Balanced";
    vibeTone = "mixed";
  }

  // Calculate 0–100 Vibe Index (50 is neutral midpoint)
  const clampedComparative = Math.max(-0.5, Math.min(0.5, avgComparative));
  const vibeIndex = Math.round(((clampedComparative + 0.5) / 1) * 100);

  return {
    analyzedPosts,
    stats: {
      total,
      positiveCount,
      neutralCount,
      negativeCount,
      posPercent,
      neuPercent,
      negPercent,
      avgComparative,
      avgScore,
      overallVibe,
      vibeTone,
      vibeIndex,
      mostPositivePost,
      mostNegativePost,
    },
  };
}
