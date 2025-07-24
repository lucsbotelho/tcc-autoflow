import express from "express";
import auth from "../middleware/authMiddleware.js";
import Flowchart from "../models/Flowchart.js"; // Importe o modelo

const router = express.Router();

// @route   POST /api/flowcharts
// @desc    Criar um novo fluxograma
// @access  Privado
router.post("/", auth, async (req, res) => {
  try {
    // 1. Pega os dados enviados pelo frontend
    const { name, nodes, edges } = req.body;

    // 2. Cria uma nova instância do fluxograma no banco de dados
    // O 'userId' vem do nosso middleware 'auth', que decodifica o token
    const newFlowchart = await Flowchart.create({
      name,
      nodes,
      edges,
      userId: req.user.id,
    });

    // 3. Envia o fluxograma recém-criado como resposta
    res.status(201).json(newFlowchart);
  } catch (error) {
    console.error("Erro ao salvar o fluxograma:", error);
    res.status(500).send("Erro no servidor");
  }
});

// @route   GET /api/flowcharts
// @desc    Buscar todos os fluxogramas do usuário logado
// @access  Privado
router.get("/", auth, async (req, res) => {
  try {
    // Busca todos os fluxogramas onde o userId bate com o do usuário no token
    const flowcharts = await Flowchart.findAll({
      where: { userId: req.user.id },
      order: [["updatedAt", "DESC"]], // Ordena pelos mais recentes
    });
    res.json(flowcharts);
  } catch (error) {
    console.error("Erro ao buscar fluxogramas:", error);
    res.status(500).send("Erro no servidor");
  }
});

export default router;
