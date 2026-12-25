import mongoose from "mongoose";
const messageSchema = new mongoose.Schema(
{
conversationId: { type: mongoose.Schema.Types.ObjectId, ref: "Conversation", required: true, index: true },
userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
role: { type: String, enum: ["user", "assistant", "system", "tool"], required: true },
content: { type: String, required: true },
agentName: { type: String },
metadata: { type: mongoose.Schema.Types.Mixed }
},
{ timestamps: true }
);

export default mongoose.model("Message", messageSchema);