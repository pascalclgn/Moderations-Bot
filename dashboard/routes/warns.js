import express from "express";
import Warn from "../../database/models/Warn.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// Auth Middleware
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

// Alle Warns abrufen
router.get("/", auth, async (req, res) => {
  const warns = await Warn.find().sort({ date: -1 });
  res.json(warns);
});

// Warn löschen
router.delete("/:id", auth, async (req, res) => {
  await Warn.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
