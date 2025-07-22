import React, { useState, useEffect } from "react";
import "./EditPanel.css";

// Componente de formulário para o nó de Processo
function ProcessoForm({ data, onDataChange }) {
  return (
    <div className="edit-section">
      <label>Rótulo:</label>
      <input
        type="text"
        className="edit-input"
        value={data.label || ""}
        onChange={(e) => onDataChange({ ...data, label: e.target.value })}
      />
    </div>
  );
}

// Componente de formulário para o nó de Entrevista Técnica
function EntrevistaTecnicaForm({ data, onDataChange }) {
  return (
    <>
      <div className="edit-section">
        <label>Rótulo:</label>
        <input
          type="text"
          className="edit-input"
          value={data.label || ""}
          onChange={(e) => onDataChange({ ...data, label: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Data da Entrevista:</label>
        <input
          type="date"
          className="edit-input"
          value={data.date || ""}
          onChange={(e) => onDataChange({ ...data, date: e.target.value })}
        />
      </div>
      <div className="edit-section">
        <label>Comentários / Stacks (separar por vírgula):</label>
        <textarea
          className="edit-input"
          rows="3"
          value={data.comments || ""}
          onChange={(e) => onDataChange({ ...data, comments: e.target.value })}
        />
      </div>
    </>
  );
}

export default function EditPanel({ node, onSave, onClose }) {
  // Estado interno para guardar os dados do formulário enquanto o usuário edita
  const [formData, setFormData] = useState(node.data);

  // Efeito que atualiza o formulário sempre que um novo nó é selecionado
  useEffect(() => {
    setFormData(node.data);
  }, [node]);

  const handleSave = () => {
    onSave(node.id, formData);
  };

  // Função para renderizar o formulário correto baseado no tipo do nó
  const renderForm = () => {
    switch (node.type) {
      case "process":
        return <ProcessoForm data={formData} onDataChange={setFormData} />;
      case "techinicalInterview":
        return (
          <EntrevistaTecnicaForm data={formData} onDataChange={setFormData} />
        );
      default:
        // Para outros tipos de nós, por enquanto, só permitimos editar o rótulo
        return <ProcessoForm data={formData} onDataChange={setFormData} />;
    }
  };

  return (
    <div className={`edit-panel ${node ? "show" : ""}`}>
      <div className="edit-header">
        <h3>Editar Nó</h3>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
      </div>
      <div className="edit-content">
        {renderForm()}
        <button className="edit-save-btn" onClick={handleSave}>
          Salvar Alterações
        </button>
      </div>
    </div>
  );
}
