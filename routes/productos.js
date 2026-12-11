const express = require('express');
const router = express.Router();
const db = require('../serve/conexion');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM productos');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error al consultar mezcales', detalle: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { nombre, tipo_agave, grados_alcohol, volumen_ml, precio, stock } = req.body;
        const [result] = await db.query(
            'INSERT INTO productos (nombre, tipo_agave, grados_alcohol, volumen_ml, precio, stock) VALUES (?, ?, ?, ?, ?, ?)',
            [nombre, tipo_agave, grados_alcohol, volumen_ml || 750, precio, stock]
        );
        res.status(201).json({ mensaje: 'Mezcal registrado', id_producto: result.insertId });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar mezcal', detalle: error.message });
    }
});

module.exports = router;