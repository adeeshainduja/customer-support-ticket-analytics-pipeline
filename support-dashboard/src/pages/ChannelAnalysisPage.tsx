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

const ChannelAnalysisPage: React.FC = () => {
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
          Channel Analysis Dashboard
        </h1>
        <p style={{ marginTop: "6px", color: "#444841" }}>
          Analyze performance of customer support communication channels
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
        <KPI title="Most Used Channel" value="Email" subtitle="42% of tickets" />
        <KPI title="Best Satisfaction Channel" value="Chat" subtitle="4.6 / 5" />
        <KPI title="Fastest Channel" value="Chat" subtitle="12.3 hrs avg" />
        <KPI title="Total Channels" value="5" subtitle="Email, Phone, Chat..." />
      </div>

      {/* MAIN GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
        }}
      >
        {/* PIE CHART */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Channel Distribution</h3>
          <p>🥧 Pie Chart: Email vs Phone vs Chat vs Web vs Social</p>
        </div>

        {/* SATISFACTION */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Channel vs Satisfaction</h3>
          <p>📊 Bar Chart: Avg satisfaction score per channel</p>
        </div>

        {/* RESOLUTION TIME */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Channel vs Resolution Time</h3>
          <p>📉 Bar Chart: Avg resolution time per channel</p>
        </div>

        {/* INSIGHT TABLE */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Channel Performance Summary</h3>

          <table
            style={{
              width: "100%",
              marginTop: "10px",
              borderCollapse: "collapse",
              fontSize: "14px",
            }}
          >
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
                <th>Channel</th>
                <th>Tickets</th>
                <th>Satisfaction</th>
                <th>Resolution Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Email</td>
                <td>4200</td>
                <td>3.8</td>
                <td>32h</td>
              </tr>
              <tr>
                <td>Chat</td>
                <td>2100</td>
                <td>4.6</td>
                <td>12h</td>
              </tr>
              <tr>
                <td>Phone</td>
                <td>1800</td>
                <td>4.1</td>
                <td>24h</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ChannelAnalysisPage;