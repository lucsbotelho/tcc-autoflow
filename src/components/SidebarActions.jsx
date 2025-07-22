import React from "react";
import "./SidebarActions.css";

export default function SidebarActions({ onClear, onRun, onDashboard }) {
  return (
    <div className="actions-card">
      <button
        className="action-buttons run-btn"
        onClick={onRun}
        style={{ width: "100%", marginBottom: "15px" }}
      >
        <i className="fas fa-play"></i>
        <span className="sidebar-text">Executar</span>
      </button>

      <h3>
        <i className="fas fa-tools"></i>{" "}
        <span className="sidebar-text">Ações</span>
      </h3>
      <div className="action-buttons">
        <button className="destructive" onClick={onClear}>
          <i className="fas fa-trash"></i>
          <span className="sidebar-text">Limpar Tudo</span>
        </button>
        <button onClick={onDashboard}>
          <i className="fas fa-arrow-left"></i>
          <span className="sidebar-text">Voltar</span>
        </button>
      </div>
    </div>
  );
}
