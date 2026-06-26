import React from "react";

const SLAAnalysisPage: React.FC = () => {
  // dummy SLA data (you can replace with PostgreSQL later)
  const slaData = [
    {
      id: "TCK-1001",
      priority: "Critical",
      status: "Open",
      age: 48,
      slaLimit: 24,
    },
    {
      id: "TCK-1002",
      priority: "High",
      status: "In Progress",
      age: 12,
      slaLimit: 24,
    },
    {
      id: "TCK-1003",
      priority: "Low",
      status: "Resolved",
      age: 5,
      slaLimit: 48,
    },
    {
      id: "TCK-1004",
      priority: "Critical",
      status: "Open",
      age: 72,
      slaLimit: 24,
    },
    {
      id: "TCK-1005",
      priority: "High",
      status: "Pending",
      age: 30,
      slaLimit: 24,
    },
  ];

  // SLA breach calculation
  const breached = slaData.filter((t) => t.age > t.slaLimit).length;
  const total = slaData.length;

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>🚨 SLA Monitoring</h1>

      {/* KPI CARDS */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <KPI title="Total Tickets" value={total} color="#2F80ED" />
        <KPI title="SLA Breached" value={breached} color="#EB5757" />
        <KPI
          title="SLA Compliance"
          value={`${Math.round(((total - breached) / total) * 100)}%`}
          color="#27AE60"
        />
      </div>

      {/* TABLE */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#fff",
          }}
        >
          <thead>
            <tr style={{ background: "#151c27", color: "#fff" }}>
              <th style={th}>Ticket ID</th>
              <th style={th}>Priority</th>
              <th style={th}>Status</th>
              <th style={th}>Age (hrs)</th>
              <th style={th}>SLA Limit</th>
              <th style={th}>Status</th>
            </tr>
          </thead>

          <tbody>
            {slaData.map((t) => {
              const isBreached = t.age > t.slaLimit;

              return (
                <tr key={t.id}>
                  <td style={td}>{t.id}</td>
                  <td style={td}>{t.priority}</td>
                  <td style={td}>{t.status}</td>
                  <td style={td}>{t.age}</td>
                  <td style={td}>{t.slaLimit}</td>
                  <td
                    style={{
                      ...td,
                      color: isBreached ? "red" : "green",
                      fontWeight: "bold",
                    }}
                  >
                    {isBreached ? "BREACHED" : "OK"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* KPI CARD */
const KPI = ({
  title,
  value,
  color,
}: {
  title: string;
  value: string | number;
  color: string;
}) => {
  return (
    <div
      style={{
        flex: 1,
        padding: "15px",
        borderRadius: "10px",
        background: "#f4f6f8",
        borderLeft: `6px solid ${color}`,
      }}
    >
      <h4>{title}</h4>
      <h2 style={{ color }}>{value}</h2>
    </div>
  );
};

const th: React.CSSProperties = {
  padding: "12px",
  textAlign: "left",
};

const td: React.CSSProperties = {
  padding: "12px",
  borderBottom: "1px solid #ddd",
};

export default SLAAnalysisPage;