const express = require('express');
const db = require('../lib/db');
const router = express.Router();

router.get('/', (req, res) => {
  const rows = db.all('posts').slice().reverse();
  res.json(rows);
});

router.post('/', (req, res) => {
  const { user_id = 1, title, body } = req.body;
  const post = db.insert('posts', { user_id, title, body });
  res.json(post);
});

module.exports = router;
