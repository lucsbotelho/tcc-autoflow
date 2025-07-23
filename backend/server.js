import express from "express";
import cors from "cors";
import "dotenv/config";
import process from "node:process";
import sequelize from "./config/database.js"; // 1. Importa nossa conexão

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Servidor backend funcionando!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Tentativa de autenticação de conexão com o banco de dados
    await sequelize.authenticate();
    console.log("Conexão com o PostgreSQL estabelecida com sucesso.");

    app.listen(PORT, () => {
      console.log(`Servidor backend rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error("Não foi possível conectar ao banco de dados:", error);
  }
};

startServer();
