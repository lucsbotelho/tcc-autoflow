import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Flowchart = sequelize.define("Flowchart", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.STRING, allowNull: true },
  nodes: {
    type: DataTypes.JSONB, // Armazena a lista de nós como um JSON
    allowNull: false,
    defaultValue: [],
  },
  edges: {
    type: DataTypes.JSONB, // Armazena a lista de arestas como um JSON
    allowNull: false,
    defaultValue: [],
  },
  thumbnail: {
    type: DataTypes.TEXT, // TEXT para acomodar a string longa da imagem
    allowNull: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: "Users", // Nome da tabela referenciada
      key: "id", // Chave primária da tabela referenciada
    },
  },
});

export default Flowchart;

// Definindo o relacionamento entre Flowchart e User
// Um Flowchart pertence a um User, e um User pode ter muitos Flowcharts
import User from "./User.js";
User.hasMany(Flowchart, { foreignKey: "userId", as: "flowcharts" });
Flowchart.belongsTo(User, { foreignKey: "userId", as: "user" });
