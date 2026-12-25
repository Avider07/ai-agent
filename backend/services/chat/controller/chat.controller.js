

import Conversation from "../models/conversations.js";
import Message from "../models/messages.js";

export const createConversation = async (req, res) => {
    try {
        const userId = req.headers["x-user"];
        console.log(`userId: ${userId}`);
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const conversation = await Conversation.create({ userId });
        console.log(conversation);
        return res.status(201).json(conversation);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
       

        }

export const getConversations = async (req, res) => {
 
    try {
        const userId = req.headers["x-user"];
    console.log(`userId: ${userId}`)
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const conversations = await Conversation.find({ userId }).sort({ lastMessageAt: -1 });
        return res.status(200).json(conversations);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const saveMessage = async (req, res) => {
    const{ conversationId,role, content } = req.body;
    try {
        const userId = req.headers["x-user"];
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const conversation = await Conversation.findOne({ _id: conversationId, userId });
        if (!conversation) {
            return res.status(404).json({ message: "Conversation not found" });
        }

        const message = await Message.create({ conversationId, role, content });
        conversation.lastMessageAt = new Date();
        return res.status(201).json(message);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }

}

export const getMessages = async (req, res) => {
    try {
        const userId = req.headers["x-user"];
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { conversationId } = req.params.conversationId;
        const conversation = await Conversation.findOne({ _id: conversationId, userId });
        if (!conversation) {
            return res.status(404).json({ message: "Conversation not found" });
        }

        const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });
        return res.status(200).json(messages);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const updatConversation=async (req, res) => {
    try {
        const userId = req.headers["x-user"];
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const { conversationId, title } = req.body;
        const conversation = await Conversation.findOneAndUpdate(
            { _id: conversationId, userId },
            { title },
            { new: true }
        );     
        if (!conversation) {
            return res.status(404).json({ message: "Conversation not found" });
        }

        return res.status(200).json(conversation);
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
}