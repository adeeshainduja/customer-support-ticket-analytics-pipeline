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