import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { ReactFlowProvider } from "@xyflow/react";

// Importando as páginas
import LoginPage from "./pages/LoginForm.jsx";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage.jsx";
import EditorPage from "./pages/EditorPage.jsx";
import UserManagementPage from "./pages/UserManagementPage";

// Importando os estilos globais
import "@xyflow/react/dist/style.css";
import "./index.css";
import "./theme.css";

export default function App() {
  const { token, user } = useAuth();

  return (
    <Routes>
      {/* Rotas Públicas */}
      <Route
        path="/login"
        element={!token ? <LoginPage /> : <Navigate to="/" />}
      />
      <Route
        path="/register"
        element={!token ? <RegisterPage /> : <Navigate to="/" />}
      />

      {/* Rotas Protegidas */}
      {token ? (
        <>
          <Route path="/" element={<DashboardPage />} />
          <Route
            path="/editor"
            element={
              <ReactFlowProvider>
                <EditorPage />
              </ReactFlowProvider>
            }
          />
          <Route
            path="/editor/:flowchartId"
            element={
              <ReactFlowProvider>
                <EditorPage />
              </ReactFlowProvider>
            }
          />
          {user?.position === "admin" && (
            <Route path="/admin/users" element={<UserManagementPage />} />
          )}
        </>
      ) : (
        // Redireciona para o login se não houver token
        <Route path="*" element={<Navigate to="/login" />} />
      )}
    </Routes>
  );
}
