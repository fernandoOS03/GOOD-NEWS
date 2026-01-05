import { DataTypes } from "sequelize";
import database from '../config/db.js';

const Ministro = database.define('Ministro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    nombres: {
        type: DataTypes.STRING(50),
        allowNull: false 
    },
    apellidos: {
        type: DataTypes.STRING(80),
        allowNull: false,
    },
    fotoUrl: {
        type: DataTypes.STRING(500),
        allowNull: false 
    },
    nroTelefono: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    cargoId: { 
        type: DataTypes.INTEGER,
        allowNull: false 
    },
    sedeId: { 
        type: DataTypes.INTEGER,
        unique: false,
        allowNull: false 
    }
}, {
    tableName: 'ministros',
    timestamps: true
});

export default Ministro;