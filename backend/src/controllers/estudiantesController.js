const pool = require('../db');

async function listarEstudiantes(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM estudiantes');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener estudiantes:', error);
    res.status(500).json({ error: 'Error al obtener estudiantes' });
  }
}

module.exports = { listarEstudiantes };
