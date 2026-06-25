import express from "express";
import cors from "cors";


const app = express();
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.status(200).json("Server is running")
})

import authRouter from './modules/auth/auth.routes'
import { errorHandler } from "./common/middleware/errorHandler.middleware";

app.use('/api/auth/',authRouter)

app.use(errorHandler);

export default app;