//step 1 create a express server for the gateway
import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
import cors from "cors";
import protect from "./middleware/auth.middleware.js";
import { getCurrentUser } from "./controller/user.controller.js";
dotenv.config();
import proxyWithHeader from "./utils/proxyWithHeader.js";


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

//in chat servie we will pass cookies pared value in headers as in chat service we dont have cookie parser packahe deliberately as in gateway only we parse cookies and one reason is taht to avoud cors we set path of gateway only in coookies path and so after that we pass the cookies content in headers to the below services
app.use("/chat",protect,proxyWithHeader(process.env.CHAT_SERVICE_URL))
app.use("/auth",proxy(process.env.AUTH_SERVICE_URL))
app.get("/", (req, res) => {
    res.send("Gateway server is running");
});
app.listen(PORT, () => {
    console.log(`Gateway server is running on port ${PORT}`);
});

