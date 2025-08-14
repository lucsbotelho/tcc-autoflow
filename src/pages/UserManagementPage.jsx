import React, { useState, useEffect } from "react";
import { api } from "../api/api";
import "./UserManagementPage.css"; // Vamos criar este CSS

export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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

  const handleEdit = (userId) => {
    // Lógica para abrir um modal de edição (futuro)
    alert(`Editar usuário com ID: ${userId}`);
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
        alert("Falha ao deletar usuário.");
      }
    }
  };

  if (isLoading) {
    return <p>Carregando usuários...</p>;
  }

  return (
    <div className="user-management-container">
      <h1>Gerenciamento de Usuários</h1>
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
              <td>
                <button
                  className="btn-edit"
                  onClick={() => handleEdit(user.id)}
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
    </div>
  );
}
