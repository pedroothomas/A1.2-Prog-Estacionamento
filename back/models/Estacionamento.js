import banco from "../Banco.js";
import { DataTypes } from "sequelize";

const Estacionamento = banco.define(
    'estacionamento',
    {
        idestacionamento: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },
        placa: {
            type: DataTypes.STRING,
            allowNull: false
        },
        condutor: {
            type: DataTypes.STRING,
            allowNull: false
        },
        entrada: {
            type: DataTypes.DATE,
            allowNull: false
        },
        saida: {
            type: DataTypes.DATE,
            allowNull: true
        },
        tempohoras: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        valortotal: {
            type: DataTypes.FLOAT,
            allowNull: true
        },
        idcategoria: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {
        timestamps: false,
        freezeTableName: true
    }
);

export default Estacionamento;
