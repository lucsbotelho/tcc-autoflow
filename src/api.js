import axios from "axios";

// Cria uma instância do axios com a URL base do seu backend.
const apiClient = axios.create({
  baseURL: "http://localhost:5000/api", // A base de todas as nossas rotas da API
  headers: {
    "Content-Type": "application/json",
  },
});

// Este interceptador adiciona o token de autenticação a TODAS as requisições
// que saem da nossa aplicação, se o token existir.
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // Pega o token do localStorage
    if (token) {
      config.headers["x-auth-token"] = token; // Adiciona o cabeçalho 'x-auth-token'
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Agora definimos as funções que nosso app vai usar
export const api = {
  // Funções de Usuário (users.js)
  login: (email, password, position) =>
    apiClient.post("/users/login", { email, password, position }),
  register: (email, password, position) =>
    apiClient.post("/users/register", { email, password, position }),

  // Funções de Fluxograma (flowcharts.js)
  getAllFlowcharts: () => apiClient.get("/flowcharts"),
  getFlowchartById: (id) => apiClient.get(`/flowcharts/${id}`),
  createFlowchart: (flowchartData) =>
    apiClient.post("/flowcharts", flowchartData),
  updateFlowchart: (id, flowchartData) =>
    apiClient.put(`/flowcharts/${id}`, flowchartData),
  deleteFlowchart: (id) => apiClient.delete(`/flowcharts/${id}`),
};
