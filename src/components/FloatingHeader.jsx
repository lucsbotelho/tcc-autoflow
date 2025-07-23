import React from "react";
import "./FloatingHeader.css";

export default function FloatingHeader({
  name,
  onNameChange,
  onSave,
  onThemeToggle,
  theme,
}) {
  return (
    <div className="floating-header">
      <input
        type="text"
        className="flowchart-name-input"
        value={name}
        onChange={onNameChange}
        placeholder="Nome do Fluxograma"
      />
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
