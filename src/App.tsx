import React, { useState } from "react";
import AgentPerformancePage from "./pages/AgentPerformancePage";
import ChannelAnalysisPage from "./pages/ChannelAnalysisPage";
import OverviewDashboard from "./pages/OverviewDashboard";
import SLAAnalysisPage from "./pages/SLAAnalysisPage";
import TicketAnalysisPage from "./pages/TicketAnalysisPage";
import TimeAnalysisPage from "./pages/TimeAnalysisPage";

type PageKey = "overview" | "tickets" | "agents" | "time" | "channel" | "sla";

type NavItem = {
  key: PageKey;
  label: string;
};

const navItems: NavItem[] = [
  { key: "overview", label: "Overview" },
  { key: "tickets", label: "Tickets" },
  { key: "agents", label: "Agents" },
  { key: "time", label: "Time" },
  { key: "channel", label: "Channel" },
  { key: "sla", label: "SLA" },
];

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageKey>("overview");

  const renderPage = () => {
    switch (activePage) {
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
      case "overview":
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        background: "#f6f7fb",
        color: "#172033",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <aside
        style={{
          width: "260px",
          background: "#172033",
          color: "#ffffff",
          padding: "28px 20px",
          boxSizing: "border-box",
        }}
      >
        <h2 style={{ margin: "0 0 28px", fontSize: "22px", lineHeight: 1.25 }}>
          Support Analytics
        </h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {navItems.map((item) => {
            const isActive = activePage === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActivePage(item.key)}
                style={{
                  width: "100%",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 14px",
                  textAlign: "left",
                  cursor: "pointer",
                  color: isActive ? "#172033" : "#d8dee9",
                  background: isActive ? "#ffffff" : "transparent",
                  fontSize: "15px",
                  fontWeight: isActive ? 700 : 500,
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <main
        style={{
          flex: 1,
          minWidth: 0,
          padding: "32px",
          boxSizing: "border-box",
          overflowY: "auto",
        }}
      >
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
