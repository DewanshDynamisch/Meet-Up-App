const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, default: "" },
  image: { type: String, default: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?w=800" },
  organizer: { type: String, default: "Unknown Organizer" },
  rating: { type: Number, default: 4.5 },
  goingCount: { type: Number, default: 0 },
  category: { type: String, default: "General" },
  price: { type: String, default: "Free" },
  duration: { type: String, default: "2 hours" },
  capacity: { type: Number, default: 100 },
  joinedUsers: { type: [String], default: [] },
});

module.exports = mongoose.model('Event', eventSchema);