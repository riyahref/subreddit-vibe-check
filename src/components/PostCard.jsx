import React from "react";
import {
  ExternalLink,
  ThumbsUp,
  MessageSquare,
  Clock,
  Pin,
} from "lucide-react";

function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k";
  }
  return num.toString();
}

function timeAgo(createdUtc) {
  const seconds = Math.floor(Date.now() / 1000) - createdUtc;
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function PostCard({ post, rank }) {
  const {
    title,
    score,
    numComments,
    permalink,
    createdUtc,
    author,
    flair,
    isStickied,
    sentiment,
  } = post;
  const { category, comparative, positiveWords, negativeWords } = sentiment;

  const getBadgeClass = () => {
    switch (category) {
      case "positive":
        return "badge-positive";
      case "negative":
        return "badge-negative";
      default:
        return "badge-neutral";
    }
  };

  const getScorePrefix = () => {
    if (comparative > 0) return `+${comparative.toFixed(2)}`;
    return comparative.toFixed(2);
  };

  return (
    <div
      className="panel-card"
      style={{
        padding: "16px 20px",
        marginBottom: "10px",
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        gap: "16px",
        alignItems: "center",
        background: isStickied ? "#fafafa" : "#ffffff",
        borderColor: isStickied ? "#000000" : "#e5e5e5",
      }}
    >
      {/* Rank badge */}
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "4px",
          background: "#ffffff",
          border: "1px solid #000000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.85rem",
          fontWeight: 800,
          color: "#000000",
        }}
      >
        #{rank}
      </div>

      {/* Main Content */}
      <div style={{ minWidth: 0 }}>
        {/* Title */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "8px",
            marginBottom: "6px",
          }}
        >
          {isStickied && (
            <span
              style={{
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                gap: "2px",
                fontSize: "0.72rem",
                fontWeight: 800,
                background: "#000000",
                padding: "2px 6px",
                borderRadius: "2px",
                marginTop: "2px",
                flexShrink: 0,
              }}
            >
              <Pin size={10} /> PINNED
            </span>
          )}

          {flair && (
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 600,
                color: "#000000",
                background: "#f5f5f5",
                border: "1px solid #d4d4d4",
                padding: "2px 6px",
                borderRadius: "2px",
                marginTop: "2px",
                flexShrink: 0,
              }}
            >
              {flair}
            </span>
          )}

          <a
            href={permalink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#000000",
              fontSize: "0.98rem",
              fontWeight: 600,
              textDecoration: "none",
              lineHeight: 1.4,
            }}
          >
            {title}
          </a>
        </div>

        {/* Sentiment Keywords Tags & Meta Info */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            flexWrap: "wrap",
            fontSize: "0.78rem",
            color: "var(--text-muted)",
          }}
        >
          {/* Author */}
          <span>
            by <strong>u/{author}</strong>
          </span>

          {/* Age */}
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <Clock size={12} /> {timeAgo(createdUtc)}
          </span>

          {/* Upvotes */}
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: "#000000",
              fontWeight: 600,
            }}
          >
            <ThumbsUp size={12} /> {formatNumber(score)}
          </span>

          {/* Comments */}
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: "#000000",
            }}
          >
            <MessageSquare size={12} /> {formatNumber(numComments)}
          </span>

          {/* Highlighted detected sentiment words */}
          {positiveWords.length > 0 && (
            <span
              style={{ color: "#000000", fontWeight: 700, fontSize: "0.72rem" }}
            >
              + {positiveWords.slice(0, 3).join(", ")}
            </span>
          )}
          {negativeWords.length > 0 && (
            <span
              style={{
                color: "#525252",
                fontStyle: "italic",
                fontSize: "0.72rem",
              }}
            >
              - {negativeWords.slice(0, 3).join(", ")}
            </span>
          )}
        </div>
      </div>

      {/* Sentiment Badge & External Link */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          className={getBadgeClass()}
          style={{
            padding: "6px 12px",
            borderRadius: "4px",
            fontSize: "0.82rem",
            fontWeight: 700,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            minWidth: "85px",
          }}
        >
          <span
            style={{
              textTransform: "uppercase",
              fontSize: "0.75rem",
              letterSpacing: "0.04em",
            }}
          >
            {category}
          </span>
          <span style={{ fontSize: "0.72rem", opacity: 0.9 }}>
            {getScorePrefix()}
          </span>
        </div>

        <a
          href={permalink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "#ffffff",
            border: "1px solid #000000",
            color: "#000000",
            borderRadius: "4px",
            padding: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textDecoration: "none",
          }}
          title="Open post on Reddit"
        >
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}
