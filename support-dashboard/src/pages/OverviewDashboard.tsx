import React from "react";

type KPIProps = {
  title: string;
  value: string | number;
};

const KPI = ({ title, value }: KPIProps) => {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        flex: 1,
        textAlign: "center",
      }}
    >
      <h3 style={{ margin: 0, color: "#444841", fontSize: "14px" }}>
        {title}
      </h3>
      <h1 style={{ margin: "10px 0", color: "#151c27" }}>{value}</h1>
    </div>
  );
};

const OverviewDashboard: React.FC = () => {
  return (
    <div
      style={{
        background: "#f9f9ff",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      {/* HEADER */}
      <div style={{ marginBottom: "20px" }}>
        <h1 style={{ color: "#151c27" }}>
          Customer Support Analytics Dashboard
        </h1>
        <p style={{ color: "#444841" }}>
          Overview of ticket performance and insights
        </p>
      </div>

      {/* KPI ROW */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <KPI title="Total Tickets" value="5000" />
        <KPI title="Avg Resolution Time (hrs)" value="30.4" />
        <KPI title="Avg Satisfaction Score" value="1.52" />
        <KPI title="High Priority Tickets" value="820" />
      </div>

      {/* CHART PLACEHOLDERS */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
        
        <div
          style={{
            background: "#ffffff",
            padding: "20px",
            borderRadius: "12px",
            minHeight: "250px",
          }}
        >
          <h3>Tickets by Category</h3>
          <p>📊 Chart will be added here (Recharts / Chart.js)</p>
        </div>

        <div
          style={{
            background: "#ffffff",
            padding: "20px",
            borderRadius: "12px",
            minHeight: "250px",
          }}
        >
          <h3>Tickets by Channel</h3>
          <p>📊 Chart will be added here</p>
        </div>

        <div
          style={{
            background: "#ffffff",
            padding: "20px",
            borderRadius: "12px",
            minHeight: "250px",
          }}
        >
          <h3>Tickets by Status</h3>
          <p>📊 Chart will be added here</p>
        </div>

        <div
          style={{
            background: "#ffffff",
            padding: "20px",
            borderRadius: "12px",
            minHeight: "250px",
          }}
        >
          <h3>Monthly Trend</h3>
          <p>📈 Chart will be added here</p>
        </div>

      </div>
    </div>
  );
};

export default OverviewDashboard;