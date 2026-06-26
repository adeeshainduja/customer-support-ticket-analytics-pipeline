import React from "react";

type KPI = {
  title: string;
  value: string;
};

const kpis: KPI[] = [
  { title: "Average Resolution", value: "7.8h" },
  { title: "Peak Hour", value: "2 PM" },
  { title: "Busiest Day", value: "Monday" },
];

const TimeAnalysisPage: React.FC = () => {
  return (
    <section>
      <h1 style={{ margin: "0 0 24px", fontSize: "32px" }}>Time Analysis</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        {kpis.map((kpi) => (
          <div
            key={kpi.title}
            style={{
              background: "#ffffff",
              border: "1px solid #e1e6ef",
              borderRadius: "8px",
              padding: "20px",
              boxShadow: "0 8px 24px rgba(23, 32, 51, 0.06)",
            }}
          >
            <div style={{ color: "#697386", fontSize: "14px" }}>{kpi.title}</div>
            <div
              style={{
                color: "#172033",
                fontSize: "30px",
                fontWeight: 700,
                marginTop: "8px",
              }}
            >
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          minHeight: "320px",
          background: "#ffffff",
          border: "1px dashed #aab4c3",
          borderRadius: "8px",
          padding: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#697386",
          fontSize: "18px",
        }}
      >
        Ticket volume by hour, weekday, and month chart placeholder
      </div>
    </section>
  );
};

export default TimeAnalysisPage;
