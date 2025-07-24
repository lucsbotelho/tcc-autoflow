import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./LoginPage.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        "Erro no servidor. Verifique sua conexão ou credenciais.";
      setError(errorMessage);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="icon">
            <i className="fas fa-project-diagram"></i>
          </div>
          <h2>Acessar Fluxogramas</h2>
          <p>Faça login para continuar</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="error-message">{error && <p>{error}</p>}</div>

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
                placeholder="********"
                required
              />
              <i className="input-icon fas fa-lock"></i>
            </div>
          </div>

          <button type="submit" className="auth-button">
            <i className="fas fa-sign-in-alt"></i> Entrar
          </button>
        </form>

        <div className="switch-auth-link">
          Não tem uma conta? <Link to="/register">Registre-se</Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
