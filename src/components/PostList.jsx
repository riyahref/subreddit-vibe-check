import React, { useState, useMemo } from "react";
import PostCard from "./PostCard";
import { Search, ArrowUpDown, Filter, Layers } from "lucide-react";

export default function PostList({ posts }) {
  const [filterCategory, setFilterCategory] = useState("all"); // 'all' | 'positive' | 'neutral' | 'negative'
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default"); // 'default' | 'sentiment-high' | 'sentiment-low' | 'upvotes' | 'comments'

  const categoryCounts = useMemo(() => {
    if (!Array.isArray(posts))
      return { all: 0, positive: 0, neutral: 0, negative: 0 };
    return posts.reduce(
      (acc, post) => {
        acc.all++;
        const cat = post.sentiment.category;
        if (acc[cat] !== undefined) acc[cat]++;
        return acc;
      },
      { all: 0, positive: 0, neutral: 0, negative: 0 },
    );
  }, [posts]);

  const processedPosts = useMemo(() => {
    if (!Array.isArray(posts)) return [];

    let result = [...posts];

    if (filterCategory !== "all") {
      result = result.filter((p) => p.sentiment.category === filterCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((p) => p.title.toLowerCase().includes(q));
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "sentiment-high":
          return b.sentiment.comparative - a.sentiment.comparative;
        case "sentiment-low":
          return a.sentiment.comparative - b.sentiment.comparative;
        case "upvotes":
          return b.score - a.score;
        case "comments":
          return b.numComments - a.numComments;
        case "default":
        default:
          return 0;
      }
    });

    return result;
  }, [posts, filterCategory, searchQuery, sortBy]);

  if (!Array.isArray(posts) || posts.length === 0) {
    return null;
  }

  return (
    <div>
      {/* Header, Filter & Controls Panel */}
      <div
        className="panel-card"
        style={{
          padding: "16px 20px",
          marginBottom: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            justify: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Layers size={20} color="#000000" />
            <h3
              style={{
                fontSize: "1.15rem",
                fontWeight: 800,
                margin: 0,
                color: "#000000",
              }}
            >
              All Hot Posts ({posts.length})
            </h3>
          </div>

          {/* Sort Dropdown */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <label
              htmlFor="sort-select"
              style={{
                fontSize: "0.82rem",
                color: "#000000",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <ArrowUpDown size={14} /> Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: "#ffffff",
                border: "1px solid #000000",
                color: "#000000",
                borderRadius: "4px",
                padding: "6px 12px",
                fontSize: "0.82rem",
                fontWeight: 700,
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="default">Hot Order (Default)</option>
              <option value="sentiment-high">Highest Sentiment</option>
              <option value="sentiment-low">Lowest Sentiment</option>
              <option value="upvotes">Most Upvotes</option>
              <option value="comments">Most Comments</option>
            </select>
          </div>
        </div>

        {/* Filter Pills & Keyword Input */}
        <div
          style={{
            display: "flex",
            justify: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          {/* Filter Pills */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              onClick={() => setFilterCategory("all")}
              style={{
                background: filterCategory === "all" ? "#000000" : "#ffffff",
                color: filterCategory === "all" ? "#ffffff" : "#000000",
                border: "1px solid #000000",
                borderRadius: "4px",
                padding: "5px 12px",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              All ({categoryCounts.all})
            </button>

            <button
              onClick={() => setFilterCategory("positive")}
              style={{
                background:
                  filterCategory === "positive" ? "#000000" : "#ffffff",
                color: filterCategory === "positive" ? "#ffffff" : "#000000",
                border: "1px solid #000000",
                borderRadius: "4px",
                padding: "5px 12px",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Positive ({categoryCounts.positive})
            </button>

            <button
              onClick={() => setFilterCategory("neutral")}
              style={{
                background:
                  filterCategory === "neutral" ? "#737373" : "#ffffff",
                color: filterCategory === "neutral" ? "#ffffff" : "#000000",
                border: "1px solid #737373",
                borderRadius: "4px",
                padding: "5px 12px",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Neutral ({categoryCounts.neutral})
            </button>

            <button
              onClick={() => setFilterCategory("negative")}
              style={{
                background:
                  filterCategory === "negative" ? "#ffffff" : "#ffffff",
                color: "#000000",
                border:
                  filterCategory === "negative"
                    ? "2px solid #000000"
                    : "1px dashed #000000",
                borderRadius: "4px",
                padding: "5px 12px",
                fontSize: "0.8rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Negative ({categoryCounts.negative})
            </button>
          </div>

          {/* Quick Keyword Filter Input */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "#ffffff",
              border: "1px solid #000000",
              borderRadius: "4px",
              padding: "6px 12px",
              minWidth: "200px",
            }}
          >
            <Search size={14} color="#000000" />
            <input
              type="text"
              placeholder="Filter titles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#000000",
                fontSize: "0.8rem",
                fontWeight: 600,
                width: "100%",
              }}
            />
          </div>
        </div>
      </div>

      {/* Post List Cards */}
      {processedPosts.length > 0 ? (
        <div>
          {processedPosts.map((post, idx) => (
            <PostCard key={post.id} post={post} rank={idx + 1} />
          ))}
        </div>
      ) : (
        <div
          className="panel-card"
          style={{
            padding: "36px",
            textAlign: "center",
            color: "var(--text-muted)",
          }}
        >
          <Filter
            size={32}
            style={{ marginBottom: "12px", opacity: 0.7 }}
            color="#000000"
          />
          <h4
            style={{ color: "#000000", marginBottom: "4px", fontWeight: 800 }}
          >
            No matching posts found
          </h4>
          <p style={{ fontSize: "0.85rem" }}>
            Try resetting your search query or sentiment filter.
          </p>
        </div>
      )}
    </div>
  );
}
