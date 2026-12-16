import express from 'express';
import mongoose from 'mongoose';
import authenticateUser from './middlewares/authentication.js';

import { setServers } from 'node:dns';
import userRouter from './routers/userRouter.js';
import productRouter from './routers/productRouter.js';
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()
// Use public DNS servers for Node.js DNS queries
setServers(['8.8.8.8', '1.1.1.1']);

const app = express();

const mongodbUri = process.env.MONGO_URL


mongoose.connect(mongodbUri).then(
    ()=>{
        console.log("connected to mongodb");
    }
)
app.use(cors())

//
app.use(express.json());

app.use(authenticateUser);

app.use('/api/users',userRouter);

app.use('/api/products',productRouter);




app.listen(3000, ()=>{console.log("server is running on port 3000")});