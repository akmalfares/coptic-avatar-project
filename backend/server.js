require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// static public (avatars)
app.use('/public', express.static(path.join(__dirname, 'public')));

// routes
app.use('/api/upload', require('./routes/upload'));
app.use('/api/chat', require('./routes/chat'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Backend listening on ${PORT}`));
