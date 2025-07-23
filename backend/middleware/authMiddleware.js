import jwt from "jsonwebtoken";
import process from "node:process";

export default function (req, res, next) {
  // 1. Pega o token do cabeçalho da requisição.
  // O frontend enviará o token no cabeçalho 'x-auth-token'.
  const token = req.header("x-auth-token");

  if (!token) {
    return res
      .status(401)
      .json({ message: "Acesso negado. Nenhum token fornecido." });
  }
  //tentativa de validar.
  try {
    // jwt.verify vai decodificar o token usando nosso segredo.
    // Se o token for inválido ou o segredo não bater, ele vai gerar um erro.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Se o token for válido, adicionamos o payload (que contém o id, nome e cargo)
    // ao objeto da requisição (req). Assim, a próxima rota saberá quem é o usuário.
    req.user = decoded.user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Token inválido." });
  }
}
