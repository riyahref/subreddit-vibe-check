import React from "react";
import {
  Smile,
  Meh,
  Frown,
  ExternalLink,
  Award,
  AlertTriangle,
} from "lucide-react";

export default function VibeSummary({ stats, subredditName, fetchedAt }) {
  if (!stats) return null;

  const {
    total,
    positiveCount,
    neutralCount,
    negativeCount,
    posPercent,
    neuPercent,
    negPercent,
    avgComparative,
    overallVibe,
    vibeTone,
    vibeIndex,
    mostPositivePost,
    mostNegativePost,
  } = stats;

  const getVibeIcon = () => {
    switch (vibeTone) {
      case "high-positive":
      case "positive":
        return <Smile size={32} strokeWidth={2} color="#000000" />;
      case "high-negative":
      case "negative":
        return <Frown size={32} strokeWidth={2} color="#000000" />;
      default:
        return <Meh size={32} strokeWidth={2} color="#000000" />;
    }
  };

  const formattedDate = fetchedAt
    ? new Date(fetchedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "Just now";

  return (
    <div style={{ marginBottom: "32px" }}>
      {/* Main Panel Card */}
      <div className="panel-card" style={{ padding: "24px" }}>
        {/* Header Meta */}
        <div
          style={{
            display: "flex",
            justify: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "20px",
            paddingBottom: "16px",
            borderBottom: "1px solid #e5e5e5",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  color: "#000000",
                }}
              >
                r/{subredditName}
              </span>
              <a
                href={`https://reddit.com/r/${subredditName}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#000000",
                  display: "flex",
                  alignItems: "center",
                  textDecoration: "none",
                }}
                title="View on Reddit"
              >
                <ExternalLink size={16} />
              </a>
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Analyzed top {total} hot posts • Updated at {formattedDate}
            </p>
          </div>

          <div
            style={{
              padding: "6px 12px",
              border: "1px solid #000000",
              borderRadius: "4px",
              fontSize: "0.82rem",
              fontWeight: 600,
              color: "#000000",
            }}
          >
            Avg Score: <strong>{avgComparative.toFixed(3)}</strong>
          </div>
        </div>

        {/* Hero Vibe Indicator & Meter */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          {/* Label Box */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "6px",
                border: "1px solid #000000",
                background: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {getVibeIcon()}
            </div>

            <div>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--text-muted)",
                }}
              >
                Overall Community Vibe
              </span>
              <h2
                style={{
                  fontSize: "1.65rem",
                  fontWeight: 800,
                  color: "#000000",
                  marginTop: "2px",
                }}
              >
                {overallVibe}
              </h2>
            </div>
          </div>

          {/* Vibe Meter Gauge */}
          <div>
            <div
              style={{
                display: "flex",
                justify: "space-between",
                fontSize: "0.8rem",
                color: "#000000",
                marginBottom: "6px",
                fontWeight: 700,
              }}
            >
              <span>Negative (0)</span>
              <span>
                Vibe Index: <strong>{vibeIndex}/100</strong>
              </span>
              <span>Positive (100)</span>
            </div>

            <div
              style={{
                height: "10px",
                borderRadius: "5px",
                background:
                  "linear-gradient(90deg, #e5e5e5 0%, #737373 50%, #000000 100%)",
                position: "relative",
                border: "1px solid #000000",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-4px",
                  left: `${Math.max(2, Math.min(98, vibeIndex))}%`,
                  transform: "translateX(-50%)",
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  background: "#000000",
                  border: "2px solid #ffffff",
                }}
              />
            </div>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
          }}
        >
          {/* Positive Card (Solid Black) */}
          <div
            className="badge-positive"
            style={{
              padding: "16px",
              borderRadius: "4px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "0.82rem", fontWeight: 700 }}>
                Positive
              </span>
              <Smile size={16} />
            </div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>
              {posPercent}%
            </div>
            <span style={{ fontSize: "0.75rem", opacity: 0.8 }}>
              {positiveCount} of {total} posts
            </span>
          </div>

          {/* Neutral Card (Gray Outline) */}
          <div
            className="badge-neutral"
            style={{
              padding: "16px",
              borderRadius: "4px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "0.82rem", fontWeight: 700 }}>
                Neutral
              </span>
              <Meh size={16} />
            </div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>
              {neuPercent}%
            </div>
            <span style={{ fontSize: "0.75rem", opacity: 0.8 }}>
              {neutralCount} of {total} posts
            </span>
          </div>

          {/* Negative Card (Hollow / Dashed Outline) */}
          <div
            className="badge-negative"
            style={{
              padding: "16px",
              borderRadius: "4px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "0.82rem", fontWeight: 700 }}>
                Negative
              </span>
              <Frown size={16} />
            </div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>
              {negPercent}%
            </div>
            <span style={{ fontSize: "0.75rem", opacity: 0.8 }}>
              {negativeCount} of {total} posts
            </span>
          </div>
        </div>
      </div>

      {/* Top Positive & Top Negative Callouts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "16px",
          marginTop: "16px",
        }}
      >
        {/* Most Positive Post */}
        {mostPositivePost && (
          <div
            className="panel-card"
            style={{
              padding: "18px",
              borderLeft: "4px solid #000000",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "8px",
                color: "#000000",
                fontSize: "0.82rem",
                fontWeight: 800,
              }}
            >
              <Award size={16} />
              <span>
                MOST POSITIVE POST (+
                {mostPositivePost.sentiment.comparative.toFixed(2)})
              </span>
            </div>
            <a
              href={mostPositivePost.permalink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#000000",
                fontSize: "0.92rem",
                fontWeight: 600,
                textDecoration: "none",
                lineHeight: 1.4,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
              title={mostPositivePost.title}
            >
              {mostPositivePost.title}
            </a>
          </div>
        )}

        {/* Most Negative Post */}
        {mostNegativePost && (
          <div
            className="panel-card"
            style={{
              padding: "18px",
              borderStyle: "dashed",
              borderLeft: "4px solid #737373",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "8px",
                color: "#000000",
                fontSize: "0.82rem",
                fontWeight: 800,
              }}
            >
              <AlertTriangle size={16} />
              <span>
                MOST NEGATIVE POST (
                {mostNegativePost.sentiment.comparative.toFixed(2)})
              </span>
            </div>
            <a
              href={mostNegativePost.permalink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#000000",
                fontSize: "0.92rem",
                fontWeight: 600,
                textDecoration: "none",
                lineHeight: 1.4,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
              title={mostNegativePost.title}
            >
              {mostNegativePost.title}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
