const express = require('express');
const router = express.Router();
const db = require('../serve/conexion');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM clientes');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error al consultar clientes', detalle: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const { nombre, correo, telefono, direccion } = req.body;
        const [result] = await db.query(
            'INSERT INTO clientes (nombre, correo, telefono, direccion) VALUES (?, ?, ?, ?)',
            [nombre, correo, telefono, direccion]
        );
        res.status(201).json({ mensaje: 'Cliente registrado', id_cliente: result.insertId });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar cliente', detalle: error.message });
    }
});

module.exports = router;