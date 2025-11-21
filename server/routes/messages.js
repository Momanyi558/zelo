import express from "express";
import Message from "../models/Message.js";

const router = express.Router();

// Get all messages for a room
router.get("/:room", async (req, res) => {
  try {
    const { room } = req.params;
    const messages = await Message.find({ room }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Save new message
router.post("/", async (req, res) => {
  try {
    const { room, user, message } = req.body;
    const msg = new Message({ room, user, message });
    await msg.save();
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;


