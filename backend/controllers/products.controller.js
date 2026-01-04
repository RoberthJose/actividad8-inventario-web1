const db = require('../config/db');

// OBTENER PRODUCTOS
exports.getProducts = (req, res) => {
  const sql = 'SELECT * FROM productos';

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        mensaje: 'Error al obtener los productos'
      });
    }
    res.json(results);
  });
};

// CREAR PRODUCTO
exports.createProduct = (req, res) => {
  const { nombre, categoria, stock, precio } = req.body;

  if (!nombre || !categoria || stock == null || precio == null) {
    return res.status(400).json({
      mensaje: 'Todos los campos son obligatorios'
    });
  }

  const sql = `
    INSERT INTO productos (nombre, categoria, stock, precio)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [nombre, categoria, stock, precio], (err) => {
    if (err) {
      return res.status(500).json({
        mensaje: 'Error al crear el producto'
      });
    }
    res.json({
      mensaje: 'Producto creado correctamente'
    });
  });
};

// ACTUALIZAR PRODUCTO
exports.updateProduct = (req, res) => {
  const { nombre, categoria, stock, precio } = req.body;
  const id = req.params.id;

  const sql = `
    UPDATE productos
    SET nombre = ?, categoria = ?, stock = ?, precio = ?
    WHERE id_producto = ?
  `;

  db.query(sql, [nombre, categoria, stock, precio, id], (err) => {
    if (err) {
      return res.status(500).json({
        mensaje: 'Error al actualizar el producto'
      });
    }
    res.json({
      mensaje: 'Producto actualizado correctamente'
    });
  });
};

// ELIMINAR PRODUCTO
exports.deleteProduct = (req, res) => {
  const id = req.params.id;

  const sql = 'DELETE FROM productos WHERE id_producto = ?';

  db.query(sql, [id], (err) => {
    if (err) {
      return res.status(500).json({
        mensaje: 'Error al eliminar el producto'
      });
    }
    res.json({
      mensaje: 'Producto eliminado correctamente'
    });
  });
};