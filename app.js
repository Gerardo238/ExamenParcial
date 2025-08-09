// app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // por si usas forms
app.use(express.static(path.join(__dirname, 'public')));

// GET /api/retos (listado + filtros)
app.get('/api/retos', async (req, res) => {
  try {
    const { categoria, dificultad, estado, q } = req.query;
    const where = [];
    const params = [];

    if (categoria) { params.push(categoria); where.push(`categoria = $${params.length}`); }
    if (dificultad) { params.push(dificultad); where.push(`dificultad = $${params.length}`); }
    if (estado) { params.push(estado); where.push(`estado = $${params.length}`); }
    if (q) {
      params.push(`%${q}%`);
      where.push(`(titulo ILIKE $${params.length} OR descripcion ILIKE $${params.length})`);
    }

    const sql = `
      SELECT id, titulo, descripcion, categoria, dificultad, estado, creado_en
      FROM retos
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
      ORDER BY creado_en DESC
    `;
    const { rows } = await db.query(sql, params);
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al listar retos' });
  }
});

// POST /api/retos (crear)
app.post('/api/retos', async (req, res) => {
  try {
    const { titulo, descripcion, categoria, dificultad, estado } = req.body;
    if (!titulo || !categoria || !dificultad) {
      return res.status(400).json({ error: 'titulo, categoria y dificultad son obligatorios' });
    }
    const { rows } = await db.query(
      `INSERT INTO retos (titulo, descripcion, categoria, dificultad, estado)
       VALUES ($1,$2,$3,$4, COALESCE($5,'pendiente'))
       RETURNING *`,
      [titulo, descripcion || null, categoria, dificultad, estado || null]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al crear reto' });
  }
});

// PATCH /api/retos/:id (actualizar parcial)
app.patch('/api/retos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const campos = ['titulo', 'descripcion', 'categoria', 'dificultad', 'estado'];
    const sets = [];
    const params = [];
    campos.forEach((c) => {
      if (req.body[c] !== undefined) {
        params.push(req.body[c]);
        sets.push(`${c} = $${params.length}`);
      }
    });
    if (!sets.length) return res.status(400).json({ error: 'Nada para actualizar' });
    params.push(id);
    const sql = `UPDATE retos SET ${sets.join(', ')} WHERE id = $${params.length} RETURNING *`;
    const { rows } = await db.query(sql, params);
    if (!rows.length) return res.status(404).json({ error: 'Reto no encontrado' });
    res.json(rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al actualizar reto' });
  }
});

// DELETE /api/retos/:id
app.delete('/api/retos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rowCount } = await db.query('DELETE FROM retos WHERE id = $1', [id]);
    if (!rowCount) return res.status(404).json({ error: 'Reto no encontrado' });
    res.status(204).send();
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error al eliminar reto' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});