import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/api";
import "./DashboardPage.css";
import FlowchartCard from "../components/FlowchartCard"; // Importe o Card
import EmptyState from "../components/EmptyState"; // Importe o EmptyState

function DashboardPage() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const [flowcharts, setFlowcharts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFlowcharts = async () => {
      try {
        const response = await api.getAllFlowcharts();
        setFlowcharts(response.data);
      } catch (error) {
        console.error("Erro ao buscar fluxogramas:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFlowcharts();
  }, []);

  const handleNewFlowchart = () => navigate("/editor");
  const handleEditFlowchart = (id) => navigate(`/editor/${id}`); // Prepara para o futuro
  const handleDeleteFlowchart = async (id) => {
    if (
      window.confirm(
        "Tem certeza que deseja excluir este fluxograma? A ação não pode ser desfeita."
      )
    ) {
      try {
        await api.deleteFlowchart(id);
        setFlowcharts(flowcharts.filter((flow) => flow.id !== id));

        alert("Fluxograma excluído com sucesso!");
      } catch (error) {
        console.error("Erro ao excluir o fluxograma:", error);
        alert("Houve um erro ao excluir o fluxograma.");
      }
    }
  };
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-title">
          <i className="fas fa-sitemap"></i>
          <h1>Meus Fluxogramas</h1>
        </div>
        <div className="header-actions">
          {user?.position === "admin" && (
            <Link
              to="/admin/users"
              className="btn btn-icon-only"
              title="Gerenciar Usuários"
            >
              <i class="fa-solid fa-gear"></i>{" "}
            </Link>
          )}
          <button onClick={handleNewFlowchart} className="btn btn-secondary">
            <i className="fas fa-plus"></i> Novo Fluxograma
          </button>
          <button onClick={logout} className="btn btn-secondary">
            <i className="fas fa-sign-out-alt"></i> Sair
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        {isLoading ? (
          <p className="loading-text">Carregando seus fluxogramas...</p>
        ) : flowcharts.length > 0 ? (
          <div className="flowchart-grid">
            {" "}
            {/* <-- ADICIONE ESTA DIV */}
            {flowcharts.map((flow) => (
              <FlowchartCard
                key={flow.id}
                flowchart={flow}
                onEdit={() => handleEditFlowchart(flow.id)}
                onDelete={() => handleDeleteFlowchart(flow.id)}
              />
            ))}
          </div>
        ) : (
          <EmptyState onCreateNew={handleNewFlowchart} />
        )}
      </main>
    </div>
  );
}

export default DashboardPage;
