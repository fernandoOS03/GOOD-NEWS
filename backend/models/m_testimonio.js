import { DataTypes } from "sequelize";
import database from '../config/db.js';

const Testimonio = database.define('Testimonio', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    nombreMiembro: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    fraseClave: {
        type: DataTypes.STRING(200),
        allowNull: true
    },
    testimonio: {
        type: DataTypes.TEXT,
        allowNull: false
    }, 
    cargoId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    imgTestimonio: {
        type: DataTypes.STRING,
        allowNull: true
    },
    videoUrl: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'testimonios',
    timestamps: false
});

export default Testimonio;