import express from 'express';
import mongoose from 'mongoose';
import userRouter from './Routes/user.js';
import dotenv from 'dotenv';

dotenv.config(); // load .env

const app = express();
app.use(express.json());

// home testing route
app.get('/', (req, res) => res.json({ message: 'This is home route' }));

// user Router
app.use('/api/user', userRouter);

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)

  .then(() => console.log("MongoDB Connected Successfully....!"))
  .catch((err) => console.log("err", err));


const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});