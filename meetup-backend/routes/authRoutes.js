const express = require('express');
const router = express.Router();
const db = require('../db');

const formatUser = (user) => {
  const obj = { ...user };
  obj.id = obj._id || obj.id || obj.id;
  if (obj.password) delete obj.password;
  return obj;
};

router.post('/register', async (req, res) => {
  const { name, email, password, location, bio } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  try {
    const existing = db.getUserByEmail(email);
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const user = db.createUser({
      name,
      email,
      password,
      location: location || '',
      bio: bio || '',
      notifications: [
        {
          id: Date.now().toString(),
          message: 'Welcome to MeetupApp!',
          icon: '🎉',
          timestamp: Date.now(),
        },
      ],
      messages: [
        {
          id: Date.now().toString(),
          name: 'Meetup Team',
          lastMessage: 'Thanks for registering! Start exploring events.',
          timestamp: Date.now(),
          unread: true,
        },
      ],
      joinedEvents: [],
      savedEvents: [],
    });

    res.json(formatUser(user));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const user = db.getUserByEmail(email);
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    res.json(formatUser(user));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;