import React from "react";
import "./FloatingHeader.css";

export default function FloatingHeader({
  name,
  onNameChange,
  onSave,
  onThemeToggle,
  theme,
  nodeCount,
  edgeCount,
}) {
  return (
    <div className="floating-header">
      {/* Contador de Nós e Arestas*/}
      <div className="stats-display">
        <span>Nós: {nodeCount}</span>
        <span> | </span>
        <span>Arestas: {edgeCount}</span>
      </div>

      {/* Campo de Nome do Fluxograma */}
      <input
        type="text"
        className="flowchart-name-input"
        value={name}
        onChange={onNameChange}
        placeholder="Nome do Fluxograma"
      />

      {/* Ações do Cabeçalho */}
      <div className="header-actions">
        <button onClick={onSave} title="Salvar">
          <i className="fas fa-save"></i>
        </button>
        <button onClick={onThemeToggle} title="Alternar Tema">
          <i className={theme === "light" ? "fas fa-moon" : "fas fa-sun"}></i>
        </button>
      </div>
    </div>
  );
}
