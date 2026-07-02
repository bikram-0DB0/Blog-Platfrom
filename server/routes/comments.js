const express = require('express');
const db = require('../lib/db');
const router = express.Router();

router.get('/post/:postId', (req, res) => {
  const postId = Number(req.params.postId);
  const rows = db.all('comments').filter(c => c.post_id === postId);
  res.json(rows);
});

router.post('/', (req, res) => {
  const { post_id, user = 'Anonymous', body } = req.body;
  const comment = db.insert('comments', { post_id, user, body });
  res.json(comment);
});

module.exports = router;
