import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './db/config.js';

// Load environment variables
dotenv.config();

// Connect to the database
connectDB();

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Allows the server to accept JSON data

// Basic test route (we will replace this with actual routes later)
app.get('/', (req, res) => {
    res.send('Nutrition Assistant API is running...');
});

// Define the port
const PORT = process.env.PORT || 8000;

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});