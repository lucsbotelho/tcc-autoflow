import express from "express";
import process from "node:process";
import jwt from "jsonwebtoken";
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
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Procura o usuário pelo email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res
        .status(400)
        .json({ message: "Endereço de e-mail errado! Credenciais inválidas." });
    }
    // Verifica a senha
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Senha incorreta! Credenciais inválidas." });
    }

    // Se as senhas baterem, cria o "payload" do nosso token JWT
    const payload = {
      user: {
        id: user.id,
        name: user.name,
        position: user.position,
      },
    };

    // Gera o token de acesso
    jwt.sign(
      payload,
      process.env.JWT_SECRET, // Uma "senha secreta" para assinar o token
      { expiresIn: "7d" }, // O token expira em 7 dias
      (err, token) => {
        if (err) throw err;
        res.json({ token }); // Envia o token para o cliente
      }
    );
  } catch (error) {
    console.error("Erro no login:", error);
    res.status(500).json({ message: "Erro no servidor." });
  }
});

export default router;
