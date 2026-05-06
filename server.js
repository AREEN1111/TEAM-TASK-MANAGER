const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 1. Get all tasks
app.get('/tasks', (req, res) => {
    db.query('SELECT * FROM tasks', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// 2. Add a new task
app.post('/tasks', (req, res) => {
    const { title, description, assigned_to, due_date } = req.body;
    const sql = 'INSERT INTO tasks (title, description, assigned_to, due_date) VALUES (?, ?, ?, ?)';
    db.query(sql, [title, description, assigned_to, due_date], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Task added!', id: result.insertId });
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
// User Signup
app.post('/signup', (req, res) => {
    const { name, email, password, role } = req.body;
    const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, email, password, role || 'Member'], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'User registered!' });
    });
});

// User Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
    db.query(sql, [email, password], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length > 0) {
            res.json({ message: 'Login successful', user: results[0] });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    });
});