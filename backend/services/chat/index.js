//step 1 create a express server for the gateway
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/chat.routes.js";

dotenv.config();

const app=express();
app.use(express.json());
const PORT=process.env.PORT;
await connectDB();

app.use("/",router)
  
app.listen(PORT, () => {
    console.log(`chat server is running on port ${PORT}`);
});

