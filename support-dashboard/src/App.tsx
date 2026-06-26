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

const App: React.FC = () => {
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

          <SidebarButton
            label="Agent Performance"
            active={activePage === "agents"}
            onClick={() => setActivePage("agents")}
          />

          <SidebarButton
            label="Time Analysis"
            active={activePage === "time"}
            onClick={() => setActivePage("time")}
          />

          <SidebarButton
            label="Channel Analysis"
            active={activePage === "channel"}
            onClick={() => setActivePage("channel")}
          />

          <SidebarButton
            label="SLA Monitoring"
            active={activePage === "sla"}
            onClick={() => setActivePage("sla")}
          />
        </nav>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: "20px" }}>{renderPage()}</div>
    </div>
  );
};

/* Sidebar Button */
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
        transition: "0.2s",
      }}
    >
      {label}
    </div>
  );
};

export default App;