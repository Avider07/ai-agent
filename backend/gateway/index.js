//step 1 create a express server for the gateway
import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
import cors from "cors";
import protect from "./middleware/auth.middleware.js";
import { getCurrentUser } from "./controller/user.controller.js";
dotenv.config();


//we had to use cors here to allow cross-origin requests from the frontend

const app=express();
const PORT=process.env.PORT;
app.use(cors(
    {
        origin: process.env.FRONTEND_URL,
        credentials: true,
    }
));
app.use("/api/me", protect,getCurrentUser)
app.use("/auth",proxy(process.env.AUTH_SERVICE_URL))
app.get("/", (req, res) => {
    res.send("Gateway server is running");
});
app.listen(PORT, () => {
    console.log(`Gateway server is running on port ${PORT}`);
});

