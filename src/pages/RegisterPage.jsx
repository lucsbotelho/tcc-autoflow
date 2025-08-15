import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/api";
import "./LoginPage.css";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [position, setPosition] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }
    try {
      await api.register(name, email, password, position);
      alert(
        "Usuário registrado com sucesso! Você será redirecionado para a página de login."
      );
      navigate("/login");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Falha ao registrar. Tente novamente.";
      setError(errorMessage);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="icon">
            <i className="fas fa-user-plus"></i>
          </div>
          <h2>Criar Conta</h2>
          <p>Junte-se a nós e crie fluxogramas incríveis</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="error-message">{error && <p>{error}</p>}</div>

          <div className="form-group">
            <label htmlFor="name">Nome</label>
            <div className="input-wrapper">
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome completo"
                required
              />
              <i className="input-icon fas fa-user"></i>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <div className="input-wrapper">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
              />
              <i className="input-icon fas fa-envelope"></i>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <div className="input-wrapper">
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                required
              />
              <i className="input-icon fas fa-lock"></i>
            </div>
          </div>
          <div class="form-group">
            <label htmlFor="position">Permissões</label>

            <div className="input-wrapper">
              <select
                id="position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                required
              >
                <option value="" disabled>
                  Selecione uma opção
                </option>

                <option value="admin">Administrador</option>

                <option value="user">Usuário</option>
              </select>

              <i className="input-icon fas fa-user-tag"></i>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Senha</label>
            <div className="input-wrapper">
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repita a senha"
                required
              />
              <i className="input-icon fas fa-check-circle"></i>
            </div>
          </div>

          <button type="submit" className="auth-button">
            <i className="fas fa-check"></i> Registrar
          </button>
        </form>

        <div className="switch-auth-link">
          Já tem uma conta? <Link to="/login">Faça Login</Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
