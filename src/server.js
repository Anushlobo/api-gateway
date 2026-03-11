import express from 'express';
import cors from 'cors';
import { limiter } from './middlewares/limit.middleware.js';
import { httpLogger } from './middlewares/httpLogger.middleware.js';
import userProxy from './routes/userProxy.js';

import dotenv from 'dotenv';
import productProxy from './routes/productsProxy.js';
dotenv.config()
const app=express();

app.use(cors());
app.use(httpLogger);
app.use(limiter);

app.get("/",(req,res)=>res.json({"status":"API gateway is running"}));
app.use("/api/v1/user",userProxy);
app.use("/api/v1/products",productProxy);

const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`API Gateway is running in the ${PORT}`);
});



