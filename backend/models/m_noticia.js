import { DataTypes } from "sequelize";
import database from "../config/db.js";

const Noticia = database.define(
  "Noticia",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    titulo: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    fecha: {
      type: DataTypes.DATE,
    },
    descripCard: {
      type: DataTypes.STRING(200),
    },
    descripCompleta: {
      type: DataTypes.TEXT,
    },
    imgNoticia: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "noticias",
    timestamps: false,
  }
);

export default Noticia;
