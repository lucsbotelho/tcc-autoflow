import express from "express";
import auth from "../middleware/authMiddleware.js";
import Flowchart from "../models/Flowchart.js";
const router = express.Router();

// @route   POST /api/flowcharts
// @desc    Criar um novo fluxograma
// @access  Privado
router.post("/", auth, async (req, res) => {
  try {
    // 1. Pega os dados enviados pelo frontend
    const { name, nodes, edges, thumbnail } = req.body;

    // 2. Cria uma nova instância do fluxograma no banco de dados
    // O 'userId' vem do nosso middleware 'auth', que decodifica o token
    const newFlowchart = await Flowchart.create({
      name,
      nodes,
      edges,
      thumbnail,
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

// @route   GET /api/flowcharts/:id
// @desc    Buscar um único fluxograma pelo seu ID
// @access  Privado
router.get("/:id", auth, async (req, res) => {
  try {
    const flowchart = await Flowchart.findOne({
      where: {
        id: req.params.id, // Pega o ID da URL (ex: /2)
        userId: req.user.id, // Garante que o fluxograma pertence ao usuário logado
      },
    });

    // Se não encontrar o fluxograma (ou ele não for do usuário), retorna erro
    if (!flowchart) {
      return res.status(404).json({ msg: "Fluxograma não encontrado" });
    }

    res.json(flowchart);
  } catch (error) {
    console.error("Erro ao buscar fluxograma:", error);
    res.status(500).send("Erro no servidor");
  }
});

// @route   PUT /api/flowcharts/:id
// @desc    Atualizar um fluxograma existente
// @access  Privado
router.put("/:id", auth, async (req, res) => {
  try {
    const { name, nodes, edges, thumbnail } = req.body;

    // Primeiro, busca o fluxograma para garantir que ele existe e pertence ao usuário
    let flowchart = await Flowchart.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id,
      },
    });

    if (!flowchart) {
      return res.status(404).json({ msg: "Fluxograma não encontrado" });
    }

    // Atualiza os campos do fluxograma encontrado
    flowchart.name = name;
    flowchart.nodes = nodes;
    flowchart.edges = edges;
    flowchart.thumbnail = thumbnail;

    // Salva as alterações no banco de dados
    await flowchart.save();

    res.json(flowchart); // Retorna o fluxograma atualizado
  } catch (error) {
    console.error("Erro ao atualizar o fluxograma:", error);
    res.status(500).send("Erro no servidor");
  }
});

// @route   DELETE /api/flowcharts/:id
// @desc    Deletar um fluxograma
// @access  Privado
router.delete("/:id", auth, async (req, res) => {
  try {
    // Busca o fluxograma para garantir que ele existe e pertence ao usuário
    const flowchart = await Flowchart.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id, // A camada de segurança mais importante!
      },
    });

    if (!flowchart) {
      return res.status(404).json({ msg: "Fluxograma não encontrado" });
    }

    // Se encontrou, destrói o registro no banco de dados
    await flowchart.destroy();

    res.json({ msg: "Fluxograma removido com sucesso" });
  } catch (error) {
    console.error("Erro ao deletar o fluxograma:", error);
    res.status(500).send("Erro no servidor");
  }
});

export default router;
