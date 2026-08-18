import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { PieChart as PieIcon, BarChart3 } from "lucide-react";

const COLOR_MAP = {
  Positive: "#000000",
  Neutral: "#737373",
  Negative: "#d4d4d4",
};

export default function VibeChart({ stats, analyzedPosts }) {
  const [chartType, setChartType] = useState("donut"); // 'donut' | 'bar'

  if (!stats) return null;

  const pieData = [
    {
      name: "Positive",
      value: stats.positiveCount,
      percentage: stats.posPercent,
    },
    {
      name: "Neutral",
      value: stats.neutralCount,
      percentage: stats.neuPercent,
    },
    {
      name: "Negative",
      value: stats.negativeCount,
      percentage: stats.negPercent,
    },
  ];

  const barData = [
    { range: "< -0.2", label: "Strong Neg", count: 0, color: "#404040" },
    { range: "-0.2 to -0.04", label: "Mild Neg", count: 0, color: "#737373" },
    { range: "Neutral", label: "Neutral", count: 0, color: "#a3a3a3" },
    { range: "0.04 to 0.2", label: "Mild Pos", count: 0, color: "#404040" },
    { range: "> 0.2", label: "Strong Pos", count: 0, color: "#000000" },
  ];

  if (Array.isArray(analyzedPosts)) {
    analyzedPosts.forEach((post) => {
      const comp = post.sentiment.comparative;
      if (comp < -0.2) barData[0].count++;
      else if (comp < -0.04) barData[1].count++;
      else if (comp <= 0.04) barData[2].count++;
      else if (comp <= 0.2) barData[3].count++;
      else barData[4].count++;
    });
  }

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #000000",
            padding: "8px 12px",
            borderRadius: "4px",
            fontSize: "0.82rem",
            color: "#000000",
          }}
        >
          <div style={{ fontWeight: 800 }}>{item.name} Sentiment</div>
          <div style={{ fontWeight: 600 }}>
            {item.value} posts ({item.percentage}%)
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #000000",
            padding: "8px 12px",
            borderRadius: "4px",
            fontSize: "0.82rem",
            color: "#000000",
          }}
        >
          <div style={{ fontWeight: 800 }}>
            {item.label} ({item.range})
          </div>
          <div style={{ fontWeight: 600 }}>{item.count} posts</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      className="panel-card"
      style={{ padding: "24px", marginBottom: "32px" }}
    >
      {/* Chart Header & Controls */}
      <div
        style={{
          display: "flex",
          justify: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div>
          <h3
            style={{
              fontSize: "1.15rem",
              fontWeight: 800,
              margin: 0,
              color: "#000000",
            }}
          >
            Sentiment Distribution
          </h3>
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Breakdown across all analyzed 50 hot posts
          </p>
        </div>

        {/* View Switcher */}
        <div style={{ display: "flex", gap: "4px" }}>
          <button
            onClick={() => setChartType("donut")}
            style={{
              background: chartType === "donut" ? "#000000" : "#ffffff",
              color: chartType === "donut" ? "#ffffff" : "#000000",
              border: "1px solid #000000",
              borderRadius: "4px",
              padding: "6px 12px",
              fontSize: "0.8rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.15s ease",
            }}
          >
            <PieIcon size={14} />
            <span>Donut</span>
          </button>

          <button
            onClick={() => setChartType("bar")}
            style={{
              background: chartType === "bar" ? "#000000" : "#ffffff",
              color: chartType === "bar" ? "#ffffff" : "#000000",
              border: "1px solid #000000",
              borderRadius: "4px",
              padding: "6px 12px",
              fontSize: "0.8rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.15s ease",
            }}
          >
            <BarChart3 size={14} />
            <span>Spectrum</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas Area */}
      <div style={{ width: "100%", height: 250, position: "relative" }}>
        {chartType === "donut" ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={COLOR_MAP[entry.name]}
                    stroke="#000000"
                    strokeWidth={1}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomPieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis
                dataKey="label"
                stroke="#000000"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                stroke="#000000"
                fontSize={12}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar dataKey="count" radius={[2, 2, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell
                    key={`bar-${index}`}
                    fill={entry.color}
                    stroke="#000000"
                    strokeWidth={1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Custom Monochrome Legend */}
      <div
        style={{
          display: "flex",
          justify: "center",
          alignItems: "center",
          gap: "24px",
          marginTop: "16px",
          flexWrap: "wrap",
          paddingTop: "12px",
          borderTop: "1px solid #e5e5e5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.85rem",
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "2px",
              background: COLOR_MAP.Positive,
              border: "1px solid #000",
            }}
          />
          <span style={{ color: "#000000", fontWeight: 600 }}>Positive:</span>
          <strong>{stats.posPercent}%</strong>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.85rem",
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "2px",
              background: COLOR_MAP.Neutral,
              border: "1px solid #000",
            }}
          />
          <span style={{ color: "#000000", fontWeight: 600 }}>Neutral:</span>
          <strong>{stats.neuPercent}%</strong>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.85rem",
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "2px",
              background: COLOR_MAP.Negative,
              border: "1px solid #000",
            }}
          />
          <span style={{ color: "#000000", fontWeight: 600 }}>Negative:</span>
          <strong>{stats.negPercent}%</strong>
        </div>
      </div>
    </div>
  );
}
