import React from "react";
import "./EmptyState.css";

function EmptyState({ onCreateNew }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <i className="fas fa-folder-open"></i>
      </div>
      <h3>Nenhum fluxograma por aqui</h3>
      <p>Que tal criar seu primeiro fluxograma agora mesmo?</p>
      <button onClick={onCreateNew} className="btn btn-primary">
        <i className="fas fa-plus"></i> Criar meu primeiro fluxograma
      </button>
    </div>
  );
}

export default EmptyState;
