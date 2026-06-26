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

const AgentPerformancePage: React.FC = () => {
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
          Agent Performance Dashboard
        </h1>
        <p style={{ marginTop: "6px", color: "#444841" }}>
          Evaluate support team efficiency and productivity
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
        <KPI title="Total Tickets Handled" value="1,250" subtitle="+8% this month" />
        <KPI title="Avg Resolution Time" value="18.4 hrs" subtitle="Improving" />
        <KPI title="Avg Satisfaction Score" value="4.1 / 5" subtitle="Good performance" />
        <KPI title="SLA Compliance" value="92%" subtitle="Within target" />
      </div>

      {/* CHART SECTION */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
        }}
      >
        {/* Tickets per Agent */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Tickets Handled per Agent</h3>
          <p>📊 Bar Chart: Agent vs Ticket Count</p>
        </div>

        {/* Resolution Time */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Avg Resolution Time per Agent</h3>
          <p>📊 Bar Chart: Agent vs Resolution Time</p>
        </div>

        {/* Satisfaction Score */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Customer Satisfaction by Agent</h3>
          <p>📊 Bar Chart: Agent vs Satisfaction Score</p>
        </div>

        {/* Ranking Table */}
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <h3 style={{ color: "#151c27" }}>Agent Ranking (Best → Worst)</h3>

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
                <th>Agent</th>
                <th>Tickets</th>
                <th>Resolution</th>
                <th>Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Agent A</td>
                <td>320</td>
                <td>16h</td>
                <td>4.5</td>
              </tr>
              <tr>
                <td>Agent B</td>
                <td>280</td>
                <td>20h</td>
                <td>4.2</td>
              </tr>
              <tr>
                <td>Agent C</td>
                <td>250</td>
                <td>22h</td>
                <td>3.9</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AgentPerformancePage;