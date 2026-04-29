import express, { json } from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import userRoute from "./routes/user.route.js"
import postRoute from "./routes/post.route.js"

dotenv.config();
const app = express();



app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))


app.use(userRoute);
app.use(postRoute)

let start = async () => {
    try{
        const connectDB = await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected")

    }catch(err){
        console.log(err);
    }
    app.listen(3000,() =>{
        console.log("server is running port 3000")
    })
};
start();