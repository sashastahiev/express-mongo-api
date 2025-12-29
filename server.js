// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const usersRouter = require('./routes/users');
const booksRouter = require('./routes/books');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Подключение к MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Подключено к MongoDB'))
  .catch(err => console.error('Ошибка подключения к MongoDB:', err));

// Маршрутизация
app.use('/api/users', usersRouter);
app.use('/api/books', booksRouter);

// Обработка 404 для несуществующих роутов
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Маршрут не найден' });
});

// Порт
const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
    console.log(`Ссылка на сервер: ${process.env.MONGODB_URI}:${PORT}`);
});