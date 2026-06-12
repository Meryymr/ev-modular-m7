import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import sequelize from './src/config/db.js';
import productRoutes from './src/routes/productRoutes.js'

const app = express(); 

const PORT = process.env.PORT || 3000; 
const NODE_ENV = process.env.NODE_ENV || 'development';

//Middleware globales: 
app.use(express.json());
app.use(cors()); 

if (NODE_ENV === 'development'){
    app.use(morgan('dev'));
}

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('Tienda de ropa funcionando 👕')
})

//Base de datos y servidor
async function startServer() {
    try {
        await sequelize.sync({ alter: true });
        console.log('[DB] Conexión y sincronización con PostgreSQL exitosa.');
        
        app.listen(PORT, () => {
            console.log(`[SERVER] Corriendo en el entorno [${NODE_ENV}] en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('[ERROR] No se pudo conectar a la base de datos o iniciar el servidor:', error);
    }
}

startServer();