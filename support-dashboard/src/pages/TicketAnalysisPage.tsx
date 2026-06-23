import React from "react";

type Props = {};

const Card = ({ title, children }: any) => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "24px",
        borderRadius: "16px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
      }}
    >
      <h3 style={{ marginBottom: "12px", color: "#151c27" }}>{title}</h3>
      {children}
    </div>
  );
};

const TicketAnalysisPage: React.FC<Props> = () => {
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
        <h1 style={{ margin: 0, color: "#151c27" }}>Ticket Analysis</h1>
        <p style={{ margin: "6px 0 0 0", color: "#444841" }}>
          Deep analysis of customer support ticket patterns
        </p>
      </div>

      {/* FILTER SECTION */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <select style={filterStyle}>
          <option>Category</option>
        </select>

        <select style={filterStyle}>
          <option>Priority</option>
        </select>

        <select style={filterStyle}>
          <option>Channel</option>
        </select>

        <select style={filterStyle}>
          <option>Status</option>
        </select>
      </div>

      {/* TOP CHARTS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginBottom: "24px",
        }}
      >
        <Card title="Tickets by Category">
          <div>📊 Bar Chart (Category vs Ticket Count)</div>
        </Card>

        <Card title="Priority Distribution">
          <div>📊 Pie Chart (Critical / High / Medium / Low)</div>
        </Card>
      </div>

      {/* MIDDLE SECTION */}
      <div
        style={{
          marginBottom: "24px",
        }}
      >
        <Card title="Ticket Status Breakdown">
          <div>📊 Open / Closed / Pending / Resolved</div>
        </Card>
      </div>

      {/* TABLE SECTION */}
      <Card title="Raw Ticket Data">
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Channel</th>
                <th>Status</th>
                <th>Agent</th>
                <th>Resolution Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#1001</td>
                <td>Billing</td>
                <td>High</td>
                <td>Email</td>
                <td>Open</td>
                <td>Agent A</td>
                <td>12h</td>
              </tr>
              <tr>
                <td>#1002</td>
                <td>Technical</td>
                <td>Critical</td>
                <td>Chat</td>
                <td>Closed</td>
                <td>Agent B</td>
                <td>5h</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const filterStyle: React.CSSProperties = {
  padding: "10px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  background: "#fff",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "12px",
};

export default TicketAnalysisPage;