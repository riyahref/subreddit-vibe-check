import React from "react";
import { Info } from "lucide-react";

export default function SampleDataBanner({
  subredditName,
  isExactSample = true,
}) {
  return (
    <div
      style={{
        background: "#f5f5f5",
        border: "1px solid #000000",
        borderRadius: "6px",
        padding: "12px 16px",
        marginBottom: "24px",
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        fontSize: "0.88rem",
        color: "#000000",
        lineHeight: "1.45",
      }}
    >
      <Info
        size={18}
        style={{ flexShrink: 0, marginTop: "2px", color: "#000000" }}
      />
      <div>
        <strong>Notice:</strong> Live Reddit API access is currently unavailable
        (Reddit's 2026 API policy requires manual approval which is pending).{" "}
        {isExactSample ? (
          <>
            Showing cached sample data for <strong>r/{subredditName}</strong> to
            demonstrate the app's functionality.
          </>
        ) : (
          <>
            No cached sample dataset exists for{" "}
            <strong>r/{subredditName}</strong> — showing default sample dataset
            from <strong>r/technology</strong> (cached samples available:{" "}
            <em>technology</em>, <em>gaming</em>, <em>aww</em>).
          </>
        )}
      </div>
    </div>
  );
}
