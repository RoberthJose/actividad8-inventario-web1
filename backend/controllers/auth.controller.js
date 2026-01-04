const bcrypt = require('bcryptjs');
const db = require('../config/db');

// REGISTRAR USUARIO
exports.register = async (req, res) => {
  const { nombre, email, password, rol } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({
      mensaje: 'Todos los campos son obligatorios'
    });
  }

  try {
    const passwordEncriptado = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO usuarios (nombre, email, password, rol)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      sql,
      [nombre, email, passwordEncriptado, rol || 'usuario'],
      (err) => {
        if (err) {
          return res.status(500).json({
            mensaje: 'Error al registrar el usuario'
          });
        }

        res.json({
          mensaje: 'Usuario registrado correctamente'
        });
      }
    );
  } catch (error) {
    res.status(500).json({ mensaje: 'Error interno del servidor' });
  }
};

// LOGIN DE USUARIO
exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM usuarios WHERE email = ?';

  db.query(sql, [email], async (err, result) => {
    if (err || result.length === 0) {
      return res.status(401).json({
        mensaje: 'Correo o contraseña incorrectos'
      });
    }

    const usuario = result[0];
    const passwordValido = await bcrypt.compare(
      password,
      usuario.password
    );

    if (!passwordValido) {
      return res.status(401).json({
        mensaje: 'Correo o contraseña incorrectos'
      });
    }

    res.json({
      mensaje: 'Inicio de sesión exitoso',
      usuario: {
        id: usuario.id_usuario,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  });
};