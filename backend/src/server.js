import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import authRoutes from './router/authRoutes.js'
import connectDB from "./config/db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',authRoutes)

connectDB().then(() => {
    app.listen(process.env.PORT, () => {
    console.log(`Server connected to port no ${process.env.PORT}`);
});
})

