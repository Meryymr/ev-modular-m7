import Product from "../models/Product.js";
import Category from "../models/Category.js";

//1. GET - Obtener todos los productos
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({ include: Category });
    res.json(products);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error al obtener los productos: " + error.message });
  }
};

//2. GET by ID 
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, { include: Category})
        if (!product){
            return res.status(404).json({ message: 'Producto no encontrado'})
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error al buscar el producto' + error.message})
    }
}; 

//3. POST - Registrar nuevo producto 
export const createProduct = async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({ error: 'Error al crear el producto' + error.message})
    }
}; 

//4. PUT - Actualizar 
export const updateProduct = async (req, res) => {
    try {
        const [updated] = await Product.update(req.body, {
            where: { id: req.params.id}
        }); 
        if (!updated){
            return res.status(404).json({ message: 'Producto no encontrado para actualizar'})
        }
        res.json({ message: 'Producto actualizado con éxito'})
    } catch (error) {
        res.status(400).json({ error: 'Error al actualizar' + error.message})
    }
}; 

//5. DELETE - Eliminar del inventario 
export const deleteProduct = async (req, res) => {
    try {
        const deleted = await Product.destroy({
            where: { id: req.params.id}
        });
        if (!deleted){
            return res.status(404).json({message: 'Producto no encontrado'})
        } 
        res.status(204).send();
    } catch (error) {
        res.status(500).json ({ error: 'Error al eliminar el producto' + error.message})
    }
}; 

