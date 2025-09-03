import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import cookieParser from 'cookie-parser';


dotenv.config();

const app = express();
const PORT = 5000;

//middleware
app.use(express.json());
app.use(cookieParser())

//routes
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter)

connectDB();



app.get('/', (req, res) => {
    res.send('Hello from server');
})

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));