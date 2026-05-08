const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

const LOGIN = 'your_login';

// текущая дата DDMMYY
function getCurrentDate() {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear()).slice(-2);

    return `${day}${month}${year}`;
}

// маршрут с текущей датой
app.get(`/${getCurrentDate()}`, (req, res) => {
    res.type('text/plain');
    res.send(LOGIN);
});

// сложение
app.get('/add/:x1/:x2', (req, res) => {
    const x1 = Number(req.params.x1);
    const x2 = Number(req.params.x2);

    res.type('text/plain');
    res.send(String(x1 + x2));
});

// умножение
app.get('/mpy/:y1/:y2', (req, res) => {
    const y1 = Number(req.params.y1);
    const y2 = Number(req.params.y2);

    res.type('text/plain');
    res.send(String(y1 * y2));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});