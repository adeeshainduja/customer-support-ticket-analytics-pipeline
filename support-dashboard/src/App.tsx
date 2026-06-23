import React, { useState } from "react";

import OverviewDashboard from "./pages/OverviewDashboard";
import TicketAnalysisPage from "./pages/TicketAnalysisPage";

// (You will add these later)
// import AgentPerformancePage from "./pages/AgentPerformancePage";
// import TimeAnalysisPage from "./pages/TimeAnalysisPage";
// import ChannelAnalysisPage from "./pages/ChannelAnalysisPage";
// import SLAAnalysisPage from "./pages/SLAAnalysisPage";

type Page =
  | "overview"
  | "tickets";
//  | "agents"
//  | "time"
//  | "channel"
//  | "sla";

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>("overview");

  const renderPage = () => {
    switch (activePage) {
      case "overview":
        return <OverviewDashboard />;
      case "tickets":
        return <TicketAnalysisPage />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <div
        style={{
          width: "240px",
          background: "#151c27",
          color: "#fff",
          padding: "20px",
        }}
      >
        <h2 style={{ color: "#2F80ED" }}>Support Analytics</h2>

        <nav style={{ marginTop: "30px" }}>
          <SidebarButton
            label="Overview"
            active={activePage === "overview"}
            onClick={() => setActivePage("overview")}
          />

          <SidebarButton
            label="Ticket Analysis"
            active={activePage === "tickets"}
            onClick={() => setActivePage("tickets")}
          />

          {/* Future pages */}
          <SidebarButton label="Agent Performance" disabled />
          <SidebarButton label="Time Analysis" disabled />
          <SidebarButton label="Channel Analysis" disabled />
          <SidebarButton label="SLA Monitoring" disabled />
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1 }}>{renderPage()}</div>
    </div>
  );
};

/**
 * Sidebar Button Component
 */
const SidebarButton = ({
  label,
  active,
  onClick,
  disabled,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) => {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      style={{
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "8px",
        cursor: disabled ? "not-allowed" : "pointer",
        background: active ? "#2F80ED" : "transparent",
        opacity: disabled ? 0.4 : 1,
        color: "#fff",
      }}
    >
      {label}
    </div>
  );
};

export default App;