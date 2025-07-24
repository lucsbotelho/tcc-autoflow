// src/pages/RegisterPage.jsx

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/api"; // Importamos nossa api
import "./LoginPage.css"; // Vamos reutilizar o mesmo CSS!

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Verificação simples de senha
    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    try {
      await api.register(name, email, password);
      alert("Usuário registrado com sucesso! Agora você pode fazer o login.");
      navigate("/login"); // Redireciona para o login após o sucesso
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Falha ao registrar. Tente novamente.";
      setError(errorMessage);
    }
  };

  return (
    <div className="login-page-container">
      <form className="login-form-card" onSubmit={handleSubmit}>
        <h2>Criar Conta</h2>

        <div className="form-group">
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome completo"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirmar Senha</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repita a senha"
            required
          />
        </div>

        <div className="error-message">{error && <p>{error}</p>}</div>

        <button type="submit" className="login-button">
          Registrar
        </button>

        <div className="switch-auth-link">
          Já tem uma conta? <Link to="/login">Faça o login</Link>
        </div>
      </form>
    </div>
  );
}

export default RegisterPage;
