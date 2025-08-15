import express from "express";
import process from "node:process";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// ROTA: POST /api/users/register
// DESC: Registra um novo usuário (público)
// ACESSO: Público
router.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body; // <-- Removemos 'position' de propósito

    if (!email || !password || !name) {
      return res
        .status(400)
        .json({ message: "Por favor, preencha todos os campos." });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Este email já está em uso." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // --- A LÓGICA DE SEGURANÇA ---
    // Ignoramos qualquer 'position' que venha do formulário público
    // e definimos o cargo como 'user' (ou deixamos nulo se preferir).
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      position: "user", // <-- Força o novo usuário a ser um 'user'
    });

    res
      .status(201)
      .json({ message: "Usuário registrado com sucesso!", userId: newUser.id });
  } catch (error) {
    console.error("Erro no registro:", error);
    res.status(500).json({ message: "Erro no servidor." });
  }
});
// ROTA: POST /api/users/login
// DESC: Faz o login do usuário e retorna um token JWT
// ACESSO: Público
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

// ROTA: GET /api/users/me
// DESC: Pega os dados do usuário logado
// ACESSO: Privado (Requer autenticação)
router.get("/me", auth, async (req, res) => {
  try {
    // req.user.id é adicionado pelo middleware 'auth'
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password"] }, // Exclui a senha da resposta
    });
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado." });
    }
    res.json(user);
  } catch (error) {
    console.error("Erro ao buscar dados do usuário:", error);
    res.status(500).json({ message: "Erro no servidor." });
  }
});

// ROTA: GET /api/users
// DESC: Pega a lista de TODOS os usuários
// ACESSO: Privado (Apenas Admins)
router.get("/", auth, async (req, res) => {
  try {
    // 1. Verifica se o usuário logado é um admin
    if (req.user.position !== "admin") {
      return res.status(403).json({
        message: "Acesso negado. Requer privilégios de administrador.",
      });
    }

    // 2. Se for admin, busca todos os usuários
    const users = await User.findAll({
      attributes: { exclude: ["password"] },
    });
    res.json(users);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    res.status(500).json({ message: "Erro no servidor." });
  }
});

// ROTA: GET /api/users/:id
// DESC: Pega os dados de um usuário específico
// ACESSO: Privado (Apenas Admins ou o próprio usuário)
router.put("/:id", auth, async (req, res) => {
  const { name, email, position } = req.body;
  const userIdToUpdate = req.params.id;
  const loggedInUser = req.user;

  try {
    // 1. Verifica a permissão: O usuário é admin OU está tentando editar seu próprio perfil?
    if (
      loggedInUser.position !== "admin" &&
      loggedInUser.id !== parseInt(userIdToUpdate)
    ) {
      return res.status(403).json({
        message:
          "Acesso negado. Você não tem permissão para editar este usuário.",
      });
    }

    // 2. Apenas admins podem alterar o 'position' de um usuário.
    if (position && loggedInUser.position !== "admin") {
      return res.status(403).json({
        message: "Acesso negado. Você não pode alterar seu próprio cargo.",
      });
    }

    const user = await User.findByPk(userIdToUpdate);
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado." });
    }

    // 3. Atualiza os campos
    user.name = name || user.name;
    user.email = email || user.email;
    // Se a 'position' foi enviada E o usuário logado é admin, atualiza.
    if (position && loggedInUser.position === "admin") {
      user.position = position;
    }

    await user.save();

    // 1. Converte o usuário para um objeto JSON simples
    const userResponse = user.toJSON();

    // 2. Deleta a propriedade 'password' desse objeto
    delete userResponse.password;

    // 3. Envia o objeto limpo como resposta
    res.json(userResponse);
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);
    res.status(500).json({ message: "Erro no servidor." });
  }
});

// ROTA: DELETE /api/users/:id
// DESC: Deleta um usuário
// ACESSO: Privado (Apenas Admins)
router.delete("/:id", auth, async (req, res) => {
  const userIdToDelete = req.params.id;
  const loggedInUser = req.user;

  try {
    // 1. Apenas admins podem deletar
    if (loggedInUser.position !== "admin") {
      return res.status(403).json({
        message:
          "Acesso negado. Apenas administradores podem deletar usuários.",
      });
    }

    // 2. Um admin não pode se auto-deletar
    if (loggedInUser.id === parseInt(userIdToDelete)) {
      return res
        .status(400)
        .json({ message: "Não é possível se auto-deletar." });
    }

    const user = await User.findByPk(userIdToDelete);
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado." });
    }

    await user.destroy();
    res.json({ message: "Usuário deletado com sucesso." });
  } catch (error) {
    console.error("Erro ao deletar usuário:", error);
    res.status(500).json({ message: "Erro no servidor." });
  }
});

export default router;
