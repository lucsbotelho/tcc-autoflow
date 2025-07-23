import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const router = express.Router();

//POST /api/users/register
router.post("/register", async (req, res) => {
  try {
    // Pega os dados enviados no corpo da requisição
    const { email, password, position, name } = req.body;

    // Verifica se o usuário já existe
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Este email já está em uso." });
    }

    // Criptografa a senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Cria o novo usuário no banco de dados
    const newUser = await User.create({
      email,
      password: hashedPassword,
      position,
      name,
    });

    // Envia uma resposta de sucesso
    res
      .status(201)
      .json({ message: "Usuário registrado com sucesso!", userId: newUser.id });
  } catch (error) {
    console.error("Erro no registro:", error);
    res.status(500).json({ message: "Erro no servidor." });
  }
});

export default router;
