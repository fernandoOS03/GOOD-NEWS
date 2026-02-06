import { DataTypes } from "sequelize";
import database from "../config/db.js";

const Cargo = database.define('Cargo', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    nombre: { 
        type: DataTypes.STRING(50),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.STRING(255),
        allowNull: true 
    }
}, {
    tableName: 'cargos', 
    timestamps: false 
});

export default Cargo;