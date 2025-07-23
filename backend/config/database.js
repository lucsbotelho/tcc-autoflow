import { Sequelize } from "sequelize";
import "dotenv/config";
import process from "node:process";

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  protocol: "postgres",
});

export default sequelize;
