import express from "express";
import {
    createConversation,
    getConversations,
    saveMessage,
    getMessages,
    updatConversation
} from "../controller/chat.controller.js";

const router = express.Router();

router.post("/create-conversations", createConversation);
router.get("/get-conversations", getConversations);
router.post("/save-messages", saveMessage);
router.get("/get-messages/:conversationId", getMessages);
router.put("/update-conversations", updatConversation);

export default router;