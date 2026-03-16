import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import http from 'http';
import authRoutes from './routes/authRoutes.js';
import { connectDB } from './utils/db.js';

const app = express();
const httpServer = http.createServer(app);

app.use(cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true,
}))
app.use(cookieParser());
app.use(express.json())
// Routes
app.use('/api/auth', authRoutes);

try {
    await connectDB();
    const PORT = process.env.PORT || 4000;
    httpServer.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
} catch (err) {
    console.error('Error starting server:', err);
    process.exit(1);
}


app.use(express.json());