import React, { createContext, useState, useContext, useEffect } from "react";
import { api } from "../api/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null); // <-- NOVO: Estado para guardar o usuário
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        try {
          // Se temos um token, buscamos os dados do usuário
          const response = await api.getMe();
          setUser(response.data);
        } catch (error) {
          // Se o token for inválido, removemos e limpamos o usuário
          console.error("Token inválido, fazendo logout.", error);
          localStorage.removeItem("token");
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [token]); // <-- Roda sempre que o token mudar

  const login = async (email, password) => {
    const response = await api.login(email, password);
    const newToken = response.data.token;
    localStorage.setItem("token", newToken);
    setToken(newToken); // <-- Ao setar o token, o useEffect acima será disparado
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  if (loading) {
    return <div>Carregando aplicação...</div>;
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
