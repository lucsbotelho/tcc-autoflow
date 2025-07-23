import express from "express";
import cors from "cors";
import "dotenv";
const app = express();

// Configurações de Middleware
app.use(cors()); // Permite requisições de outras origens (seu frontend)
app.use(express.json()); // Permite que o servidor entenda JSON no corpo das requisições

app.get("/", (req, res) => {
  res.send("funcionando!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor backend rodando na porta ${PORT}`);
});
