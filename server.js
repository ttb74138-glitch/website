const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Ma'lumotlar bazasi simulyatsiyasi (Memory database)
let users = [
    { id: 1, name: 'Ali Valiyev', email: 'ali@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Zarina Rustamova', email: 'zarina@example.com', role: 'Editor', status: 'Inactive' },
    { id: 3, name: 'Sardor Qodirov', email: 'sardor@example.com', role: 'User', status: 'Active' },
    { id: 4, name: 'Malika Azizova', email: 'malika@example.com', role: 'User', status: 'Active' },
    { id: 5, name: 'Tohir Tohirov', email: 'tohir@example.com', role: 'Editor', status: 'Active' }
];

let stats = {
    totalUsers: 1250,
    dailyVisitors: 320,
    revenue: 15400,
    activeSessions: 45
};

// API: Statistika qismi
app.get('/api/stats', (req, res) => {
    res.json(stats);
});

// API: Foydalanuvchilar qismi
app.get('/api/users', (req, res) => {
    res.json(users);
});

// API: Yangi foydalanuvchi qoshish
app.post('/api/users', (req, res) => {
    const { name, email, role, status } = req.body;
    if(!name || !email) {
        return res.status(400).json({ error: "Ism va Email majburiy!" });
    }
    
    const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name,
        email,
        role: role || 'User',
        status: status || 'Active'
    };
    
    users.push(newUser);
    stats.totalUsers++;
    res.status(201).json(newUser);
});

// Asosiy sahifa (Frontend)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serverni ishga tushirish
app.listen(PORT, () => {
    console.log(`\n================================`);
    console.log(`🚀 Server ishga tushdi: http://localhost:${PORT}`);
    console.log(`================================\n`);
});
