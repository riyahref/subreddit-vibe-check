import React from "react";
import { Activity, ShieldCheck, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header style={{ marginBottom: "32px" }}>
      <div
        style={{
          display: "flex",
          justify: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          paddingBottom: "24px",
          borderBottom: "1px solid #000000",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "6px",
              background: "#000000",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Activity size={24} strokeWidth={2} />
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <h1
                style={{
                  fontSize: "1.75rem",
                  fontWeight: 800,
                  margin: 0,
                  color: "#000000",
                  letterSpacing: "-0.03em",
                }}
              >
                Subreddit Vibe Check
              </h1>
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: "4px",
                  background: "#000000",
                  color: "#ffffff",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                v1.0
              </span>
            </div>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.88rem",
                marginTop: "2px",
              }}
            >
              Real-time client-side sentiment analysis for Reddit communities
            </p>
          </div>
        </div>

        {/* Tech Info Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "#000000",
              border: "1px solid #000000",
              borderRadius: "4px",
              background: "#ffffff",
            }}
          >
            <ShieldCheck size={14} />
            <span>100% Client-Side</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "#000000",
              border: "1px solid #000000",
              borderRadius: "4px",
              background: "#ffffff",
            }}
          >
            <Sparkles size={14} />
            <span>50 Hot Posts</span>
          </div>
        </div>
      </div>
    </header>
  );
}
