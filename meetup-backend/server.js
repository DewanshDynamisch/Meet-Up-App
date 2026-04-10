const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const eventRoutes = require('./routes/eventRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const messageRoutes = require('./routes/messageRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path}`, { body: req.body });
  next();
});

// Health check endpoint to verify connectivity
app.get('/health', (req, res) => {
  console.log('✅ Health check requested');
  res.json({ status: 'ok', message: 'Backend is running!' });
});

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/messages', messageRoutes);
app.use('/notifications', notificationRoutes);
app.use('/events', eventRoutes);
app.use('/api/events', eventRoutes);

app.post('/join', async (req, res) => {
  const { userId, eventId } = req.body;
  if (!userId || !eventId) {
    return res.status(400).json({ error: 'userId and eventId are required' });
  }

  try {
    const event = db.getEvent(eventId);
    const user = db.getUser(userId);

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    event.goingCount = (event.goingCount || 0) + 1;
    event.joinedUsers = Array.from(new Set([...(event.joinedUsers || []), userId]));
    db.updateEvent(eventId, event);

    user.joinedEvents = Array.from(new Set([...(user.joinedEvents || []), eventId]));
    db.updateUser(userId, user);

    res.json({ success: true, event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/leave', async (req, res) => {
  const { userId, eventId } = req.body;
  if (!userId || !eventId) {
    return res.status(400).json({ error: 'userId and eventId are required' });
  }

  try {
    const event = db.getEvent(eventId);
    const user = db.getUser(userId);

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    event.goingCount = Math.max(0, (event.goingCount || 0) - 1);
    event.joinedUsers = (event.joinedUsers || []).filter((id) => id !== userId);
    db.updateEvent(eventId, event);

    user.joinedEvents = (user.joinedEvents || []).filter((id) => id !== eventId);
    db.updateUser(userId, user);

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Listen on 0.0.0.0 to accept connections from emulator
app.listen(5000, '0.0.0.0', () => {
  console.log('✅ Server running on http://0.0.0.0:5000 (File-based DB)');
  console.log('📌 Connect from emulator at: http://10.0.2.2:5000');
});