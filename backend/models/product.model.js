const db = require('../config/db');

const Product = {

  // OBTENER TODOS LOS PRODUCTOS
  getAll: (callback) => {
    const sql = 'SELECT * FROM productos';
    db.query(sql, callback);
  },

  // OBTENER PRODUCTO POR ID
  getById: (id, callback) => {
    const sql = 'SELECT * FROM productos WHERE id_producto = ?';
    db.query(sql, [id], callback);
  },

  // CREAR PRODUCTO
  create: (data, callback) => {
    const { nombre, categoria, stock, precio } = data;
    const sql = `
      INSERT INTO productos (nombre, categoria, stock, precio)
      VALUES (?, ?, ?, ?)
    `;
    db.query(sql, [nombre, categoria, stock, precio], callback);
  },

  // ACTUALIZAR PRODUCTO
  update: (id, data, callback) => {
    const { nombre, categoria, stock, precio } = data;
    const sql = `
      UPDATE productos
      SET nombre = ?, categoria = ?, stock = ?, precio = ?
      WHERE id_producto = ?
    `;
    db.query(sql, [nombre, categoria, stock, precio, id], callback);
  },

  // ELIMINAR PRODUCTO
  delete: (id, callback) => {
    const sql = 'DELETE FROM productos WHERE id_producto = ?';
    db.query(sql, [id], callback);
  }
};

module.exports = Product;