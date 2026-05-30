import express from "express";

const app = express();


app.get("/",(req,res)=>{
    res.status(200).json("Server is running")
})

import authRouter from './modules/auth/auth.routes'
app.use('api/auth',authRouter)

export default app;