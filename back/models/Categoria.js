import banco from "../Banco.js";
import { DataTypes } from "sequelize";

const Categoria = banco.define(
    'categoria',
    {
        idcategoria: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },
        nome: {
            type: DataTypes.STRING,
            allowNull: false
        },
        valorhora: {
            type: DataTypes.FLOAT,
            allowNull: false
        }
    },
    {
        timestamps: false,
        freezeTableName: true
    }
);

export default Categoria;
