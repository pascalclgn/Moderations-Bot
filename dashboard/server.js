import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static("dashboard/public"));

app.post("/login", (req, res) => {
  const { password } = req.body;

  if (password !== process.env.DASHBOARD_PASS) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET);
  res.json({ token });
});

app.get("/settings", (req, res) => {
  res.json({
    badwords: ["fuck", "shit"],
    antiSpam: true,
    antiRaid: true,
    logging: true
  });
});

app.listen(process.env.PORT, () =>
  console.log(`🖥 Dashboard läuft auf Port ${process.env.PORT}`)
);
import warnRoutes from "./routes/warns.js";
app.use("/api/warns", warnRoutes);
import ticketRoutes from "./routes/tickets.js";
app.use("/api/tickets", ticketRoutes);
