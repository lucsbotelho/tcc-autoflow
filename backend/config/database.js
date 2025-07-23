import { Sequelize } from "sequelize";
import process from "node:process";
import "dotenv/config";

// Cria uma nova instância do Sequelize para conectar ao banco de dados
// Ele vai procurar a variável DATABASE_URL no seu arquivo .env
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  protocol: "postgres",
  // Se você for usar em produção com SSL (ex: Render, Vercel), pode precisar de opções adicionais aqui
  // dialectOptions: {
  //   ssl: {
  //     require: true,
  //     rejectUnauthorized: false
  //   }
  // }
});

// Exporta a instância para ser usada em outras partes do projeto
export default sequelize;
