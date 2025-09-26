// Import Libraries
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

// Creating an Express application
const app = express();
const port = 3000;

// Use cors
app.use(cors());

// Configure database connection
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'learning_project',
    password: process.env.DB_PASSWORD,
    port: 5432,
});

// Creating my API endpoint
app.get('/api/products', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM products');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Starting the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});