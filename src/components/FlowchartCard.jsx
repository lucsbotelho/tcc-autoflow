import React from "react";
import "./FlowchartCard.css";
function FlowchartCard({ flowchart, onDelete, onEdit }) {
  // Formata a data para um formato mais legível
  const formattedDate = new Date(flowchart.updatedAt).toLocaleDateString(
    "pt-BR",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }
  );

  return (
    <div className="flowchart-card" onClick={onEdit}>
      <div className="card-thumbnail">
        {/* Aqui está a lógica que verifica se a miniatura existe */}
        {flowchart.thumbnail ? (
          <img
            src={flowchart.thumbnail}
            alt={`Miniatura do fluxograma ${flowchart.name}`}
            className="thumbnail-image"
          />
        ) : (
          // Se não existir, mostra o ícone antigo como fallback
          <i className="fas fa-sitemap"></i>
        )}
      </div>
      <div className="card-content">
        <h3 className="card-title">{flowchart.name}</h3>
        <p className="card-date">Modificado em: {formattedDate}</p>
      </div>
      <div className="card-footer">
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation(); // Impede que o clique no botão ative o onEdit do card
            onDelete(flowchart.id);
          }}
        >
          <i className="fas fa-trash"></i> Excluir
        </button>
      </div>
    </div>
  );
}

export default FlowchartCard;
