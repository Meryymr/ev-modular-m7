import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Category = sequelize.define('Category', {
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    description: DataTypes.TEXT
});

export default Category;