import React from "react";

export default function Maintenance() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f6fa",
      }}
    >
      <h1 style={{ color: "#222", fontSize: 36, marginBottom: 16 }}>
        🚧 Site en maintenance
      </h1>
      <p style={{ color: "#555", fontSize: 20 }}>
        Nous effectuons actuellement une maintenance.
        <br />
        Merci de revenir plus tard.
      </p>
    </div>
  );
}
