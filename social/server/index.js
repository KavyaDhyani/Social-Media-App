import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';


dotenv.config();

const app = express();
const PORT = 5000;

//middleware
app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:5173', // your client URL
    credentials: true // to allow cookies to be sent,
}))

//routes
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);


connectDB();



app.get('/', (req, res) => {
    res.send('Hello from server');
})

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));