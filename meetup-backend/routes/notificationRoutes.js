const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/:userId', async (req, res) => {
  try {
    const user = db.getUser(req.params.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user.notifications || []);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;