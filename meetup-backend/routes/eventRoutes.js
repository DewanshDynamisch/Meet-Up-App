const express = require("express");
const router = express.Router();
const db = require("../db");

const formatEvent = (event) => {
  const obj = { ...event };
  obj.id = obj._id || obj.id;
  return obj;
};

// Get all events
router.get("/", async (req, res) => {
  try {
    const events = db.getEvents();
    res.json(events.map(formatEvent));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get event count
router.get("/count", async (req, res) => {
  try {
    const count = db.getEvents().length;
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create event
router.post("/", async (req, res) => {
  try {
    const event = db.createEvent(req.body);
    res.json(formatEvent(event));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;