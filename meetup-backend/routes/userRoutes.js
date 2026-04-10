const express = require('express');
const router = express.Router();
const db = require('../db');

const formatUser = (user) => {
  const obj = { ...user };
  obj.id = obj._id || obj.id;
  if (obj.password) delete obj.password;
  return obj;
};

router.get('/:id', async (req, res) => {
  try {
    const user = db.getUser(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(formatUser(user));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  const { name, location, bio } = req.body;
  try {
    const user = db.getUser(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    user.name = name ?? user.name;
    user.location = location ?? user.location;
    user.bio = bio ?? user.bio;
    
    db.updateUser(req.params.id, user);
    res.json(formatUser(user));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:id/save-event', async (req, res) => {
  const { eventId } = req.body;
  if (!eventId) {
    return res.status(400).json({ error: 'eventId is required' });
  }

  try {
    const user = db.getUser(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.savedEvents = Array.from(new Set([...(user.savedEvents || []), eventId]));
    db.updateUser(req.params.id, user);
    res.json(formatUser(user));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:id/unsave-event', async (req, res) => {
  const { eventId } = req.body;
  if (!eventId) {
    return res.status(400).json({ error: 'eventId is required' });
  }

  try {
    const user = db.getUser(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.savedEvents = (user.savedEvents || []).filter((id) => id !== eventId);
    db.updateUser(req.params.id, user);
    res.json(formatUser(user));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;