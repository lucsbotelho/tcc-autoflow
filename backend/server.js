import express from "express";
import cors from "cors";
import "dotenv/config";
import process from "node:process";
import sequelize from "./config/database.js";

//Models
import User from "./models/User.js";
import Flowchart from "./models/Flowchart.js";

//Routes
import userRoutes from "./routes/users.js";
import flowchartRoutes from "./routes/flowcharts.js";
import actionsRoutes from "./routes/actions.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/flowcharts", flowchartRoutes);
app.use("/api/actions", actionsRoutes);

app.get("/", (req, res) => {
  res.send("Servidor backend funcionando!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexão com o PostgreSQL estabelecida com sucesso.");

    await sequelize.sync({ force: false }); // Sincroniza os modelos com o banco de dados
    console.log("Modelos sincronizados com o banco de dados.");

    app.listen(PORT, () => {
      console.log(`Servidor backend rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error("Não foi possível conectar ao banco de dados:", error);
  }
};

startServer();
