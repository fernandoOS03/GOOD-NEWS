import { DataTypes } from "sequelize";
import database from '../config/db.js';

const Evento = database.define('Evento', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true, 
        autoIncrement: true,
        allowNull: false
    },
    titulo: {
        type: DataTypes.STRING(200), 
        allowNull: false
    },
    fechaInicio: {
        type: DataTypes.DATE, 
        allowNull: false
    },
    fechaFin: {
        type: DataTypes.DATE,
        allowNull: false
    },
    lugar: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    descripCard: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    descripCompleta: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    imgEvento: {
        type: DataTypes.STRING
    },
    tipoEventosId:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
}, {
    tableName: 'eventos',
    timestamps: false
});

export default Evento;