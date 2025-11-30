const express = require('express');
const cors = require('cors');
const pool = require('./db');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// GET /api/projects
app.get('/api/projects', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM projects ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

// GET /api/blog
app.get('/api/blog', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM blog ORDER BY published_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

// GET /api/resume
app.get('/api/resume', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM resume LIMIT 1');
    res.json(rows[0] || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

// POST /api/contact
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ error: 'missing fields' });
    await pool.query('INSERT INTO contacts (name, email, message, created_at) VALUES (?, ?, ?, NOW())', [name, email, message]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

app.listen(PORT, () => {
  console.log(`ARCTYPE backend listening on port ${PORT}`);
});