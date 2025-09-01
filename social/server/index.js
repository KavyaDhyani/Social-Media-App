import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';


dotenv.config();

const app = express();
const PORT = 5000;

connectDB();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello from server');
})

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));