
const express = require('express');
const { sequelize } = require('./app/models');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Система управления курсами обучения работает!');
});

sequelize.authenticate()
    .then(() => {
        console.log('Подключение к PostgreSQL успешно!');

        return sequelize.sync();
    })
    .then(() => {
        console.log('Все таблицы успешно созданы!');

        app.listen(PORT, () => {
            console.log(`Сервер запущен на порту ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Ошибка:', error);
    });