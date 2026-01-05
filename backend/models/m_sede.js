import { DataTypes } from "sequelize";
import database from '../config/db.js';

const Sedes = database.define('Sede', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true, 
        autoIncrement:true, 
        allowNull: false
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    ubicacion: {
        type: DataTypes.STRING,
        allowNull: false
    }, 
}, {
    tableName: 'sedes',
    timestamps: false
});

export default Sedes;