import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import route from "./routes/userRoutes.js";

dotenv.config();
const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;
const MONGOURL = process.env.MONGO_URL

mongoose.connect(MONGOURL)
.then(()=>{
    console.log("connected to database")
    app.listen(PORT, ()=>{
        console.log(`connected to potr, ${PORT}`)
    })
}).catch((err)=>{
    console.log("coud'nt connect to DB", err.message)
})
app.use("/api/user", route)
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

