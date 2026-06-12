import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Category from "./Category.js";

const Product = sequelize.define('Product', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.INTEGER,
        allowNull: false
    }, 
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
});

Category.belongsToMany(Product, { through: 'Product_Categories' });
Product.belongsToMany(Category, { through: 'Product_Categories' });

export default Product;