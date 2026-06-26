import React from "react";

type CardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
};

const KPI: React.FC<CardProps> = ({ title, value, subtitle }) => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "22px",
        borderRadius: "16px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        flex: 1,
        minWidth: "200px",
      }}
    >
      <div style={{ fontSize: "12px", color: "#444841" }}>
        {title.toUpperCase()}
      </div>

      <div style={{ fontSize: "34px", fontWeight: 700, color: "#151c27" }}>
        {value}
      </div>

      {subtitle && (
        <div style={{ fontSize: "12px", color: "#6b7280", marginTop: "6px" }}>
          {subtitle}
        </div>
      )}
    </div>
  );
};

const TimeAnalysisPage: React.FC = () => {
  return (
    <div
      style={{
        background: "#f9f9ff",
        minHeight: "100vh",
        padding: "32px",
        fontFamily: "Inter, Arial",
      }}
    >
      {/* HEADER */}
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ margin: 0, color: "#151c27" }}>
          Time Analysis Dashboard
        </h1>
        <p style={{ marginTop: "6px", color: "#444841" }}>
          Analyze workload patterns, peak hours, and ticket trends over time
        </p>
      </div>

      {/* KPI ROW */}
      <div
        style={{
          display: "flex",
          gap: "24px",
          flexWrap: "wrap",
          marginBottom: "24px",
        }}
      >
        <KPI title="Total Tickets This Month" value="1,240" />
        <KPI title="Peak Hour Volume" value="18:00" subtitle="Highest traffic time" />
        <KPI title="Avg Resolution Time Trend" value="18.6 hrs" subtitle="Improving over time" />
        <KPI title="Busiest Day" value="Monday" subtitle="Highest ticket volume" />
      </div>

      {/* GRID SECTION */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
        }}
      >
        {/* TICKETS BY MONTH */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Tickets by Month</h3>
          <p>📈 Line Chart: created_date → monthly trend</p>
        </div>

        {/* WEEKDAY ANALYSIS */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Tickets by Weekday</h3>
          <p>📊 Bar Chart: Monday → Sunday workload distribution</p>
        </div>

        {/* PEAK HOURS */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Peak Hours Analysis</h3>
          <p>🔥 Heatmap / Bar Chart: hourly ticket volume (0–23h)</p>
        </div>

        {/* RESOLUTION TREND */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Resolution Time Trend</h3>
          <p>📉 Line Chart: avg resolution_time_hours over time</p>
        </div>
      </div>
    </div>
  );
};

export default TimeAnalysisPage;