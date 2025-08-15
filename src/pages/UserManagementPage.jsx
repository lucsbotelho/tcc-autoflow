import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/api";
import Modal from "../components/Modal"; // Importa o Modal
import EditUserForm from "../components/EditUserForm"; // Importa o Formulário de Edição
import "./UserManagementPage.css";

// --- Componente Principal da Página ---
export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Estados para controlar o modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.getAllUsers();
        setUsers(response.data);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
        alert(
          "Você não tem permissão para ver esta página ou ocorreu um erro."
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // --- Funções para o CRUD ---

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  // Função para salvar as alterações
  const handleSaveUser = async (userId, updatedData) => {
    try {
      const response = await api.updateUser(userId, updatedData);
      // Atualiza a lista de usuários na tela com os novos dados
      setUsers(
        users.map((user) => (user.id === userId ? response.data : user))
      );
      alert("Usuário atualizado com sucesso!");
      setIsModalOpen(false); // Fecha o modal
      setEditingUser(null);
    } catch (error) {
      console.error("Erro ao atualizar usuário:", error);
      alert(error.response?.data?.message || "Falha ao atualizar usuário.");
    }
  };

  const handleDelete = async (userId, userName) => {
    if (
      window.confirm(`Tem certeza que deseja deletar o usuário "${userName}"?`)
    ) {
      try {
        await api.deleteUser(userId);
        setUsers(users.filter((user) => user.id !== userId));
        alert("Usuário deletado com sucesso!");
      } catch (error) {
        console.error("Erro ao deletar usuário:", error);
        alert(error.response?.data?.message || "Falha ao deletar usuário.");
      }
    }
  };

  if (isLoading) {
    return <p>Carregando usuários...</p>;
  }

  return (
    <div className="user-management-container">
      <div className="page-header">
        {" "}
        <h1>Gerenciamento de Usuários</h1>
        <Link to="/" className="btn btn-secondary">
          {" "}
          <i className="fas fa-arrow-left"></i> Voltar ao Dashboard
        </Link>
      </div>

      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Cargo</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.position || "Padrão"}</td>
              <td className="actions-cell">
                <button
                  className="btn-edit"
                  onClick={() => handleEdit(user)} // Passa o objeto 'user' inteiro
                >
                  Editar
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(user.id, user.name)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Renderiza o Modal de Edição */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Editando Usuário: ${editingUser?.name}`}
      >
        {editingUser && (
          <EditUserForm
            user={editingUser}
            onSave={handleSaveUser}
            onCancel={() => setIsModalOpen(false)}
          />
        )}
      </Modal>
    </div>
  );
}
