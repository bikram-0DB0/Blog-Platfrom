const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const db = require('./lib/db');

const app = express();
app.use(bodyParser.json());

// Serve frontend
app.use('/', express.static(path.join(__dirname, '..', 'public')));

// Health
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Posts
const posts = require('./routes/posts');
const comments = require('./routes/comments');
const auth = require('./routes/auth');
app.use('/api/posts', posts);
app.use('/api/comments', comments);
app.use('/api/auth', auth);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
