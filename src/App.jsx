import React, { useState, useEffect, useCallback } from "react";
import confetti from "canvas-confetti";

import Header from "./components/Header";
import SearchForm from "./components/SearchForm";
import VibeSummary from "./components/VibeSummary";
import VibeChart from "./components/VibeChart";
import PostList from "./components/PostList";
import SampleDataBanner from "./components/SampleDataBanner";
import { EmptyState, LoadingState, ErrorState } from "./components/States";

import { fetchSubredditHotPosts } from "./services/redditApi";
import { analyzeSubredditVibe } from "./services/sentimentService";

export default function App() {
  const [currentSubreddit, setCurrentSubreddit] = useState("technology");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [vibeResult, setVibeResult] = useState(null);

  const handleSearch = useCallback(async (subreddit) => {
    if (!subreddit) return;

    setIsLoading(true);
    setError(null);
    setCurrentSubreddit(subreddit);

    try {
      const { posts, subredditName, fetchedAt, isSampleData } =
        await fetchSubredditHotPosts(subreddit);
      const analysis = analyzeSubredditVibe(posts);

      setVibeResult({
        subredditName,
        fetchedAt,
        isSampleData,
        stats: analysis.stats,
        analyzedPosts: analysis.analyzedPosts,
      });

      // Trigger confetti celebration if overall vibe is overwhelmingly positive
      if (analysis.stats.vibeTone === "high-positive") {
        confetti({
          particleCount: 50,
          spread: 50,
          origin: { y: 0.6 },
          colors: ["#000000", "#525252", "#a3a3a3"],
        });
      }
    } catch (err) {
      setError(err.message || "Failed to fetch subreddit vibe.");
      setVibeResult(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch initial default subreddit on load
  useEffect(() => {
    handleSearch("technology");
  }, [handleSearch]);

  return (
    <div className="app-container">
      <Header />

      <SearchForm
        onSearch={handleSearch}
        isLoading={isLoading}
        currentSubreddit={currentSubreddit}
      />

      {/* Main Content Area */}
      <main>
        {isLoading && <LoadingState subredditName={currentSubreddit} />}

        {!isLoading && error && (
          <ErrorState
            error={error}
            onRetry={() => handleSearch(currentSubreddit)}
            onTryDefault={(sub) => handleSearch(sub)}
          />
        )}

        {!isLoading && !error && !vibeResult && (
          <EmptyState onSelectPreset={(sub) => handleSearch(sub)} />
        )}

        {!isLoading && !error && vibeResult && (
          <>
            {vibeResult.isSampleData && (
              <SampleDataBanner
                subredditName={vibeResult.subredditName}
                isExactSample={vibeResult.isExactSample}
              />
            )}

            <VibeSummary
              stats={vibeResult.stats}
              subredditName={vibeResult.subredditName}
              fetchedAt={vibeResult.fetchedAt}
            />

            <VibeChart
              stats={vibeResult.stats}
              analyzedPosts={vibeResult.analyzedPosts}
            />

            <PostList posts={vibeResult.analyzedPosts} />
          </>
        )}
      </main>

      {/* Footer */}
      <footer
        style={{
          marginTop: "64px",
          paddingTop: "24px",
          borderTop: "1px solid #000000",
          textAlign: "center",
          color: "#525252",
          fontSize: "0.82rem",
          fontWeight: 500,
        }}
      >
        <p>
          Subreddit Vibe Check • Built with React, Vite & AFINN Sentiment •
          Strict Minimalist Design
        </p>
      </footer>
    </div>
  );
}
