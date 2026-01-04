const express = require('express');
const router = express.Router();
const db = require('../config/db');

// OBTENER TODOS LOS PRODUCTOS (READ)
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM productos';

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener productos' });
    }
    res.json(results);
  });
});

// CREAR PRODUCTO (CREATE)
router.post('/', (req, res) => {
  const { nombre, categoria, stock, precio } = req.body;

  if (!nombre || !categoria || stock == null || precio == null) {
    return res.status(400).json({ mensaje: 'Datos incompletos' });
  }

  const sql = `
    INSERT INTO productos (nombre, categoria, stock, precio)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [nombre, categoria, stock, precio], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Error al crear producto' });
    }
    res.json({ mensaje: 'Producto creado correctamente' });
  });
});

// ACTUALIZAR PRODUCTO (UPDATE)
router.put('/:id', (req, res) => {
  const { nombre, categoria, stock, precio } = req.body;
  const id = req.params.id;

  const sql = `
    UPDATE productos
    SET nombre = ?, categoria = ?, stock = ?, precio = ?
    WHERE id_producto = ?
  `;

  db.query(sql, [nombre, categoria, stock, precio, id], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Error al actualizar producto' });
    }
    res.json({ mensaje: 'Producto actualizado correctamente' });
  });
});

// ELIMINAR PRODUCTO (DELETE)
router.delete('/:id', (req, res) => {
  const id = req.params.id;

  const sql = 'DELETE FROM productos WHERE id_producto = ?';

  db.query(sql, [id], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Error al eliminar producto' });
    }
    res.json({ mensaje: 'Producto eliminado correctamente' });
  });
});

module.exports = router;
