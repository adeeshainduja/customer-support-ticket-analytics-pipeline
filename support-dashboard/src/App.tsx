import React, { useState } from "react";

import OverviewDashboard from "./pages/OverviewDashboard";
import TicketAnalysisPage from "./pages/TicketAnalysisPage";
import AgentPerformancePage from "./pages/AgentPerformancePage";
import TimeAnalysisPage from "./pages/TimeAnalysisPage";
import ChannelAnalysisPage from "./pages/ChannelAnalysisPage";
import SLAAnalysisPage from "./pages/SLAAnalysisPage";

type Page =
  | "overview"
  | "tickets"
  | "agents"
  | "time"
  | "channel"
  | "sla";

export default function App() {
  const [activePage, setActivePage] = useState<Page>("overview");

  const renderPage = () => {
    switch (activePage) {
      case "overview":
        return <OverviewDashboard />;
      case "tickets":
        return <TicketAnalysisPage />;
      case "agents":
        return <AgentPerformancePage />;
      case "time":
        return <TimeAnalysisPage />;
      case "channel":
        return <ChannelAnalysisPage />;
      case "sla":
        return <SLAAnalysisPage />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "250px", background: "#111827", color: "white", padding: "20px" }}>
        <h2>Support Dashboard</h2>

        {["overview","tickets","agents","time","channel","sla"].map((page) => (
          <div
            key={page}
            onClick={() => setActivePage(page as Page)}
            style={{
              padding: "10px",
              cursor: "pointer",
              background: activePage === page ? "#2563eb" : "transparent",
              marginTop: "10px",
              borderRadius: "6px"
            }}
          >
            {page.toUpperCase()}
          </div>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: "20px" }}>
        {renderPage()}
      </div>
    </div>
  );
}