import mongoose from "mongoose";

const warnSchema = new mongoose.Schema({
  userId: String,
  moderatorId: String,
  reason: String,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Warn", warnSchema);
