import express from "express";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// ROTA: POST /api/flowcharts (vale ressaltar que essa rota deve ser protegida e passa pelo auth do middleware)
router.post("/", auth, async (req, res) => {
  /* Aqui você pode acessar o usuário que está fazendo a requisição através de req.user. Isso é possível porque o middleware auth já decodificou o token JWT e adicionou o usuário ao objeto da requisição.*/
  console.log("Usuário que está tentando criar o fluxograma:", req.user);

  const userId = req.user.id; // Pegamos o ID do usuário diretamente do token!

  res.send(`O usuário com ID ${userId} está autorizado a criar um fluxograma!`);
});

export default router;
