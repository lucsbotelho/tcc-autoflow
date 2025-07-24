import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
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
    <div className="login-page-container">
      <form className="login-form-card" onSubmit={handleSubmit}>
        <h2>Login</h2>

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
            placeholder="********"
            required
          />
        </div>

        <div className="error-message">{error && <p>{error}</p>}</div>

        <button type="submit" className="login-button">
          Entrar
        </button>

        <div className="switch-auth-link">
          Não tem uma conta? <Link to="/register">Registre-se</Link>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
