import express from 'express';

process.loadEnvFile(); // อ่านค่าจาก .env อัตโนมัติ

const app = express();
const PORT = process.env.PORT || 5000; // ดึงพอร์ตมาจาก .env

app.listen(PORT, () => {
  console.log(`Server running on port 5000 ${PORT}`);
});