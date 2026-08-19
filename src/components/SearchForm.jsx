import React, { useState, useEffect } from "react";
import { X, ArrowRight } from "lucide-react";
import { sanitizeSubredditInput } from "../services/redditApi";

const PRESET_SUBREDDITS = [
  { name: "technology", label: "r/technology" },
  { name: "reactjs", label: "r/reactjs" },
  { name: "stocks", label: "r/stocks" },
  { name: "gaming", label: "r/gaming" },
  { name: "aww", label: "r/aww" },
  { name: "science", label: "r/science" },
  { name: "worldnews", label: "r/worldnews" },
];

export default function SearchForm({ onSearch, isLoading, currentSubreddit }) {
  const [inputVal, setInputVal] = useState(currentSubreddit || "technology");
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (currentSubreddit) {
      setInputVal(currentSubreddit);
    }
  }, [currentSubreddit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = sanitizeSubredditInput(inputVal);
    if (!result.valid) {
      setValidationError(result.error);
      return;
    }

    setValidationError("");
    onSearch(result.name);
  };

  const handleInputChange = (e) => {
    setInputVal(e.target.value);
    if (validationError) {
      setValidationError("");
    }
  };

  const handlePresetClick = (name) => {
    setInputVal(name);
    setValidationError("");
    onSearch(name);
  };

  return (
    <div style={{ marginBottom: "32px" }}>
      <form onSubmit={handleSubmit}>
        <div
          className="search-box-row"
          style={{
            padding: "6px 6px 6px 16px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderRadius: "6px",
            border: "1px solid #000000",
            background: "#ffffff",
          }}
        >
          {/* Prefix */}
          <span
            style={{
              color: "#000000",
              fontWeight: 800,
              fontSize: "1.1rem",
              userSelect: "none",
            }}
          >
            r/
          </span>

          {/* Input */}
          <input
            type="text"
            value={inputVal}
            onChange={handleInputChange}
            placeholder="enter subreddit (e.g. technology, reactjs)..."
            disabled={isLoading}
            id="subreddit-search-input"
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#000000",
              fontSize: "1.05rem",
              fontWeight: 600,
              fontFamily: "inherit",
            }}
          />

          {/* Clear button */}
          {inputVal && !isLoading && (
            <button
              type="button"
              onClick={() => setInputVal("")}
              style={{
                background: "transparent",
                border: "none",
                color: "#737373",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                alignItems: "center",
              }}
              title="Clear input"
            >
              <X size={18} />
            </button>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            id="subreddit-submit-btn"
            style={{
              background: "#000000",
              color: "#ffffff",
              border: "1px solid #000000",
              borderRadius: "4px",
              padding: "12px 24px",
              fontSize: "0.95rem",
              fontWeight: 700,
              cursor: isLoading ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              opacity: isLoading ? 0.7 : 1,
              transition: "all 0.15s ease",
            }}
          >
            {isLoading ? (
              <>
                <div
                  style={{
                    width: "14px",
                    height: "14px",
                    border: "2px solid rgba(255, 255, 255, 0.4)",
                    borderTopColor: "#ffffff",
                    borderRadius: "50%",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
                <span>Scanning...</span>
              </>
            ) : (
              <>
                <span>Check Vibe</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Validation error message */}
      {validationError && (
        <p
          style={{
            color: "#000000",
            fontSize: "0.85rem",
            marginTop: "8px",
            marginLeft: "4px",
            fontWeight: 700,
          }}
        >
          ⚠️ {validationError}
        </p>
      )}

      {/* Presets */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginTop: "16px",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontSize: "0.8rem",
            color: "#525252",
            fontWeight: 700,
            marginRight: "4px",
          }}
        >
          POPULAR:
        </span>

        {PRESET_SUBREDDITS.map((item) => {
          const isSelected = currentSubreddit === item.name;
          return (
            <button
              key={item.name}
              onClick={() => handlePresetClick(item.name)}
              disabled={isLoading}
              style={{
                background: isSelected ? "#000000" : "#ffffff",
                border: "1px solid #000000",
                color: isSelected ? "#ffffff" : "#000000",
                borderRadius: "4px",
                padding: "4px 12px",
                fontSize: "0.82rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {item.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
