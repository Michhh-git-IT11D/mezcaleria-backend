const express = require('express');
const cors = require('cors');

const productosRouter = require('./routes/productos');
const clientesRouter = require('./routes/clientes');
const pedidosRouter = require('./routes/pedidos');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ mensaje: 'API de Venta de Mezcal funcionando correctamente' });
});

app.use('/productos', productosRouter);
app.use('/clientes', clientesRouter);
app.use('/pedidos', pedidosRouter);

app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost:' + PORT);
});