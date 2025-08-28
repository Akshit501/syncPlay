import express from "express";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// Temporary in-memory "database"
let rooms = {};

// Create a new room
router.post("/create", (req, res) => {
  const roomId = uuidv4();
  rooms[roomId] = { users: [] };

  res.json({
    message: "Room created successfully",
    roomId,
  });
});

// Join a room
router.post("/join", (req, res) => {
   console.log("🔥 Incoming body:", req.body);
  const { roomId, username } = req.body;

  if (!rooms[roomId]) {
    return res.status(404).json({ error: "Room not found" });
  }

  rooms[roomId].users.push(username);

  res.json({
    message: `${username} joined the room`,
    users: rooms[roomId].users,
  });
});

// Get room details
router.get("/:roomId", (req, res) => {
  const { roomId } = req.params;
  if (!rooms[roomId]) {
    return res.status(404).json({ error: "Room not found" });
  }
  res.json(rooms[roomId]);
});

export default router;
