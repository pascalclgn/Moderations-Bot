import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });

    console.log("📦 MongoDB verbunden");
  } catch (err) {
    console.error("❌ MongoDB Fehler:", err.message);
  }
}
