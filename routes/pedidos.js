const express = require('express');
const router = express.Router();
const db = require('../serve/conexion');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.id_pedido, c.nombre AS cliente, pr.nombre AS mezcal,
                   p.cantidad, p.total, p.estado, p.fecha_pedido
            FROM pedidos p
            INNER JOIN clientes c ON p.id_cliente = c.id_cliente
            INNER JOIN productos pr ON p.id_producto = pr.id_producto
            ORDER BY p.fecha_pedido DESC
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error al consultar pedidos', detalle: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { id_cliente, id_producto, cantidad } = req.body;
        const [prod] = await db.query('SELECT precio FROM productos WHERE id_producto = ?', [id_producto]);
        if (prod.length === 0) return res.status(404).json({ error: 'Mezcal no encontrado' });

        const total = prod[0].precio * cantidad;
        const [result] = await db.query(
            'INSERT INTO pedidos (id_cliente, id_producto, cantidad, total) VALUES (?, ?, ?, ?)',
            [id_cliente, id_producto, cantidad, total]
        );
        res.status(201).json({ mensaje: 'Pedido creado', id_pedido: result.insertId, total });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar pedido', detalle: error.message });
    }
});

module.exports = router;