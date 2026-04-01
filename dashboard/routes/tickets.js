import express from "express";
import Ticket from "../../database/models/Ticket.js";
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

// Alle Tickets abrufen
router.get("/", auth, async (req, res) => {
  const tickets = await Ticket.find().sort({ createdAt: -1 });
  res.json(tickets);
});

// Ticket schließen
router.post("/close/:id", auth, async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ error: "Ticket nicht gefunden" });

  ticket.status = "closed";
  await ticket.save();

  res.json({ success: true });
});

export default router;
