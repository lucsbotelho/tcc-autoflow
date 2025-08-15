import React, { useState, useEffect } from "react";
import "./EditUserForm.css"; // Vamos criar este CSS

export default function EditUserForm({ user, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
  });

  // Efeito para popular o formulário quando o usuário a ser editado muda
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        position: user.position || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(user.id, formData);
  };

  return (
    <form onSubmit={handleSubmit} className="edit-user-form">
      <div className="form-group">
        <label>Nome</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-group">
        <label>Cargo (deixe em branco para 'padrão')</label>
        <input
          type="text"
          name="position"
          value={formData.position}
          onChange={handleChange}
          className="form-input"
          placeholder="Ex: admin"
        />
      </div>
      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn-primary">
          Salvar Alterações
        </button>
      </div>
    </form>
  );
}
