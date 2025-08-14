import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["x-auth-token"] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const api = {
  login: (email, password, position) =>
    apiClient.post("/users/login", { email, password, position }),
  register: (name, email, password, position) =>
    apiClient.post("/users/register", { name, email, password, position }),
  getAllFlowcharts: () => apiClient.get("/flowcharts"),
  getFlowchartById: (id) => apiClient.get(`/flowcharts/${id}`),
  createFlowchart: (flowchartData) =>
    apiClient.post("/flowcharts", flowchartData),
  updateFlowchart: (id, flowchartData) =>
    apiClient.put(`/flowcharts/${id}`, flowchartData),
  deleteFlowchart: (id) => apiClient.delete(`/flowcharts/${id}`),
  sendEmail: (emailData) => apiClient.post("/actions/send-email", emailData),
  getMe: () => apiClient.get("/users/me"), // Busca o usuário logado
  getAllUsers: () => apiClient.get("/users"), // Busca todos os usuários (admin)
  updateUser: (id, userData) => apiClient.put(`/users/${id}`, userData), // Atualiza um usuário (admin/próprio)
  deleteUser: (id) => apiClient.delete(`/users/${id}`), // Deleta um usuário (admin)
};
