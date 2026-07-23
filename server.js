import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB } from './Config/db.js';
import productRouter from './Routes/product.js';

process.loadEnvFile();

const app = express();

// เชื่อมต่อ DB
connectDB();

// Middleware
app.use(helmet());
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api', productRouter);

// Central Error Middleware (ต้องวางไว้ล่างสุด ก่อน app.listen)
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message || 'Internal Server Error' });
});

// เปิด Server (เขียนไว้ตรงนี้ที่เดียวท้ายสุด)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});