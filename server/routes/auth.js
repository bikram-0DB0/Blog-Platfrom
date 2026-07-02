const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../lib/db');
const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const existing = db.find('users', u => u.username === username);
  if(existing) return res.status(400).json({ error: 'User exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = db.insert('users', { username, password: hash });
  res.json({ id: user.id, username: user.username });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = db.find('users', u => u.username === username);
  if(!user) return res.status(400).json({ error: 'Invalid' });
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(400).json({ error: 'Invalid' });
  res.json({ id: user.id, username: user.username });
});

module.exports = router;
