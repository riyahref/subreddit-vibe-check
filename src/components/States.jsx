import React from "react";
import {
  Sparkles,
  AlertCircle,
  RefreshCw,
  Search,
  CheckCircle2,
  Cpu,
  BarChart,
  Lock,
  WifiOff,
  Clock,
} from "lucide-react";

export function EmptyState() {
  return (
    <div
      className="panel-card"
      style={{
        padding: "48px 24px",
        textAlign: "center",
        marginBottom: "32px",
      }}
    >
      <div
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "6px",
          border: "1px solid #000000",
          background: "#000000",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px auto",
        }}
      >
        <Sparkles size={32} />
      </div>

      <h2
        style={{
          fontSize: "1.8rem",
          fontWeight: 900,
          color: "#000000",
          marginBottom: "10px",
        }}
      >
        Discover the Current Vibe of Any Subreddit
      </h2>
      <p
        style={{
          maxWidth: "560px",
          margin: "0 auto 28px auto",
          color: "var(--text-muted)",
          fontSize: "0.95rem",
          lineHeight: 1.6,
        }}
      >
        Enter any public subreddit above to fetch its top 50 hot posts, analyze
        title sentiment client-side, and visualize community tone.
      </p>

      {/* Feature Highlights Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            padding: "16px",
            borderRadius: "4px",
            background: "#ffffff",
            border: "1px solid #000000",
            textAlign: "left",
          }}
        >
          <Cpu size={20} color="#000000" style={{ marginBottom: "8px" }} />
          <h4
            style={{
              fontSize: "0.92rem",
              color: "#000000",
              fontWeight: 800,
              marginBottom: "4px",
            }}
          >
            Fast NLP Analysis
          </h4>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            Lexicon-based AFINN sentiment scoring executed directly in your
            browser.
          </p>
        </div>

        <div
          style={{
            padding: "16px",
            borderRadius: "4px",
            background: "#ffffff",
            border: "1px solid #000000",
            textAlign: "left",
          }}
        >
          <BarChart size={20} color="#000000" style={{ marginBottom: "8px" }} />
          <h4
            style={{
              fontSize: "0.92rem",
              color: "#000000",
              fontWeight: 800,
              marginBottom: "4px",
            }}
          >
            Visual Breakdown
          </h4>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            Interactive Donut and Score Spectrum distribution charts.
          </p>
        </div>

        <div
          style={{
            padding: "16px",
            borderRadius: "4px",
            background: "#ffffff",
            border: "1px solid #000000",
            textAlign: "left",
          }}
        >
          <CheckCircle2
            size={20}
            color="#000000"
            style={{ marginBottom: "8px" }}
          />
          <h4
            style={{
              fontSize: "0.92rem",
              color: "#000000",
              fontWeight: 800,
              marginBottom: "4px",
            }}
          >
            No Auth Needed
          </h4>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
            Serverless API endpoint proxies public Reddit JSON with zero API
            keys.
          </p>
        </div>
      </div>
    </div>
  );
}

export function LoadingState({ subredditName }) {
  return (
    <div style={{ marginBottom: "32px" }}>
      {/* Loading banner */}
      <div
        className="panel-card"
        style={{
          padding: "36px",
          textAlign: "center",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "3px solid #e5e5e5",
            borderTopColor: "#000000",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            margin: "0 auto 16px auto",
          }}
        />
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 800,
            color: "#000000",
            marginBottom: "6px",
          }}
        >
          Scanning r/{subredditName}...
        </h3>
        <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
          Fetching top 50 hot posts & calculating sentiment scores
        </p>
      </div>

      {/* Skeleton cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="panel-card"
            style={{
              padding: "20px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              className="skeleton-bw"
              style={{ width: "36px", height: "36px", borderRadius: "4px" }}
            />
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <div
                className="skeleton-bw"
                style={{ width: `${55 + (n % 3) * 15}%`, height: "18px" }}
              />
              <div
                className="skeleton-bw"
                style={{ width: "35%", height: "14px" }}
              />
            </div>
            <div
              className="skeleton-bw"
              style={{ width: "80px", height: "32px", borderRadius: "4px" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorState({ error, onRetry, onTryDefault }) {
  const getErrorIcon = () => {
    const errStr = error.toLowerCase();
    if (
      errStr.includes("private") ||
      errStr.includes("banned") ||
      errStr.includes("access denied")
    ) {
      return <Lock size={32} color="#000000" />;
    }
    if (errStr.includes("network") || errStr.includes("internet")) {
      return <WifiOff size={32} color="#000000" />;
    }
    if (errStr.includes("rate limit")) {
      return <Clock size={32} color="#000000" />;
    }
    return <AlertCircle size={32} color="#000000" />;
  };

  return (
    <div
      className="panel-card"
      style={{
        padding: "36px 24px",
        textAlign: "center",
        marginBottom: "32px",
        borderStyle: "dashed",
      }}
    >
      <div
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "4px",
          border: "1px solid #000000",
          background: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 16px auto",
        }}
      >
        {getErrorIcon()}
      </div>

      <h3
        style={{
          fontSize: "1.3rem",
          fontWeight: 800,
          color: "#000000",
          marginBottom: "8px",
        }}
      >
        Unable to fetch subreddit vibe
      </h3>

      <p
        style={{
          maxWidth: "500px",
          margin: "0 auto 24px auto",
          color: "var(--text-muted)",
          fontSize: "0.92rem",
          lineHeight: 1.5,
        }}
      >
        {error}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        {onRetry && (
          <button
            onClick={onRetry}
            style={{
              background: "#000000",
              color: "#ffffff",
              border: "1px solid #000000",
              borderRadius: "4px",
              padding: "10px 20px",
              fontSize: "0.88rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <RefreshCw size={16} />
            <span>Try Again</span>
          </button>
        )}

        {onTryDefault && (
          <button
            onClick={() => onTryDefault("technology")}
            style={{
              background: "#ffffff",
              color: "#000000",
              border: "1px solid #000000",
              borderRadius: "4px",
              padding: "10px 20px",
              fontSize: "0.88rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Search size={16} />
            <span>Try r/technology</span>
          </button>
        )}
      </div>
    </div>
  );
}
