const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(__dirname));
app.use(express.json());

app.get('/api/login', (req, res) => require('./api/login')(req, res));
app.post('/api/login', (req, res) => require('./api/login')(req, res));
app.get('/api/admin/flag', (req, res) => require('./api/admin-flag')(req, res));
app.post('/api/admin/flag', (req, res) => require('./api/admin-flag')(req, res));
app.get('/api/challenge-1/login', (req, res) => require('./api/login')(req, res));
app.post('/api/challenge-1/login', (req, res) => require('./api/login')(req, res));
app.get('/api/challenge-1/admin-flag', (req, res) => require('./api/admin-flag')(req, res));
app.post('/api/challenge-1/admin-flag', (req, res) => require('./api/admin-flag')(req, res));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

if (require.main === module) {
    app.listen(3000, () => console.log('Challenge 1 running on http://localhost:3000'));
}

module.exports = app;
