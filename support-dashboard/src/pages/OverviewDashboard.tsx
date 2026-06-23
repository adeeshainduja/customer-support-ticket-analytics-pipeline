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
