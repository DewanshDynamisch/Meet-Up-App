const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  id: { type: String, required: true },
  message: { type: String, required: true },
  icon: { type: String, default: "🔔" },
  timestamp: { type: Number, default: Date.now },
});

const messageSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  lastMessage: { type: String, required: true },
  timestamp: { type: Number, default: Date.now },
  unread: { type: Boolean, default: false },
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  location: { type: String, default: "" },
  bio: { type: String, default: "" },
  notifications: { type: [notificationSchema], default: [] },
  messages: { type: [messageSchema], default: [] },
  joinedEvents: { type: [String], default: [] },
  savedEvents: { type: [String], default: [] },
});

module.exports = mongoose.model('User', userSchema);