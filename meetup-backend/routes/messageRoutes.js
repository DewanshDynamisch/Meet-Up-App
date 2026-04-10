const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/:userId', async (req, res) => {
  try {
    const user = db.getUser(req.params.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user.messages || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:userId/send', async (req, res) => {
  const { name = 'Meetup Team', lastMessage } = req.body;
  if (!lastMessage) {
    return res.status(400).json({ error: 'lastMessage is required' });
  }

  try {
    const user = db.getUser(req.params.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    if (!user.messages) user.messages = [];

    const existingMessage = user.messages.find((msg) => msg.name === name);
    if (existingMessage) {
      existingMessage.lastMessage = lastMessage;
      existingMessage.timestamp = Date.now();
      existingMessage.unread = true;
    } else {
      user.messages.unshift({
        id: Date.now().toString(),
        name,
        lastMessage,
        timestamp: Date.now(),
        unread: true,
      });
    }

    db.updateUser(req.params.userId, user);
    res.json(user.messages || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;