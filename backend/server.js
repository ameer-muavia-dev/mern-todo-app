import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import todoRoutes from "./routes/todo.route.js";

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/tododb")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

app.use("/api/todos", todoRoutes);

app.listen(5000, ()=> console.log("Server running on port 5000"));
