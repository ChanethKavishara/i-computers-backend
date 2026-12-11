import express from 'express';
import mongoose from 'mongoose';
import studentRouter from './routers/studentRouter.js';
import authenticateUser from './middlewares/authentication.js';

import { setServers } from 'node:dns';
import userRouter from './routers/userRouter.js';
import productRouter from './routers/productRouter.js';

// Use public DNS servers for Node.js DNS queries
setServers(['8.8.8.8', '1.1.1.1']);

const app = express();

const mongodbUri = "mongodb+srv://admin:20021029@cluster0.j0vkgfw.mongodb.net/icomputers?appName=Cluster0";


mongoose.connect(mongodbUri).then(
    ()=>{
        console.log("connected to mongodb");
    }
)

//
app.use(express.json());

app.use(authenticateUser);

app.use('/students',studentRouter);

app.use('/users',userRouter);

app.use('/products',productRouter);




app.listen(3000, ()=>{console.log("server is running on port 3000")});