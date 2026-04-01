import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  userId: String,
  channelId: String,
  status: { type: String, default: "open" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Ticket", ticketSchema);
