const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'database.json');

const defaultDb = {
  users: [],
  events: [],
};

const loadDb = () => {
  try {
    if (fs.existsSync(dbPath)) {
      const data = fs.readFileSync(dbPath, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.log('Error loading database, using defaults');
  }
  return defaultDb;
};

const saveDb = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error saving database:', err.message);
  }
};

const db = {
  getUsers: () => loadDb().users,
  getUser: (id) => loadDb().users.find((u) => u.id === id || u._id === id),
  getUserByEmail: (email) => loadDb().users.find((u) => u.email === email),
  createUser: (user) => {
    const data = loadDb();
    const newUser = {
      ...user,
      _id: user._id || Date.now().toString(),
      id: user.id || Date.now().toString(),
    };
    data.users.push(newUser);
    saveDb(data);
    return newUser;
  },
  updateUser: (id, updates) => {
    const data = loadDb();
    const idx = data.users.findIndex((u) => u.id === id || u._id === id);
    if (idx >= 0) {
      data.users[idx] = { ...data.users[idx], ...updates };
      saveDb(data);
      return data.users[idx];
    }
    return null;
  },

  getEvents: () => loadDb().events,
  getEvent: (id) => loadDb().events.find((e) => e.id === id || e._id === id),
  createEvent: (event) => {
    const data = loadDb();
    const newEvent = {
      ...event,
      _id: event._id || Date.now().toString(),
      id: event.id || Date.now().toString(),
      joinedUsers: event.joinedUsers || [],
      goingCount: event.goingCount || 0,
    };
    data.events.push(newEvent);
    saveDb(data);
    return newEvent;
  },
  updateEvent: (id, updates) => {
    const data = loadDb();
    const idx = data.events.findIndex((e) => e.id === id || e._id === id);
    if (idx >= 0) {
      data.events[idx] = { ...data.events[idx], ...updates };
      saveDb(data);
      return data.events[idx];
    }
    return null;
  },
};

module.exports = db;
