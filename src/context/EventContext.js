import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const EventContext = createContext();

// Use localhost with adb port forwarding for physical devices
// For emulator, use 10.0.2.2:5000
const API_BASE = "http://localhost:5000";

// Configure axios with timeout and error handling
axios.defaults.timeout = 5000;
axios.defaults.headers.common['Content-Type'] = 'application/json';

axios.interceptors.response.use(
  response => response,
  error => {
    console.log('🔴 Axios Error Details:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data,
    });
    return Promise.reject(error);
  }
);

const fallbackEvents = [
  {
    id: "1",
    title: "React Native Meetup",
    location: "Pune",
    date: "Tomorrow, 6:00 PM",
    image: "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?w=800",
    organizer: "Pune React Community",
    rating: 4.5,
    goingCount: 141,
    description: "Join us for an exciting React Native meetup where we discuss the latest in mobile app development.",
    category: "Technology",
    price: "Free",
    capacity: 200,
    duration: "2 hours",
    going: false,
    saved: false,
  },
  {
    id: "2",
    title: "Startup Networking Night",
    location: "Mumbai",
    date: "Friday, 5:30 PM",
    image: "https://images.unsplash.com/photo-1515169067865-5387ec356754?w=800",
    organizer: "Mumbai Startup Hub",
    rating: 4.3,
    goingCount: 198,
    description: "Connect with founders and investors. Great networking opportunity.",
    category: "Networking",
    price: "₹500",
    capacity: 150,
    duration: "3 hours",
    going: false,
    saved: false,
  },
  {
    id: "3",
    title: "AI & Machine Learning Bootcamp",
    location: "Bangalore",
    date: "Next Saturday, 10:00 AM",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
    organizer: "Bangalore AI Lab",
    rating: 4.8,
    goingCount: 256,
    description: "Learn cutting-edge AI and ML technologies from industry experts.",
    category: "Education",
    price: "₹1000",
    capacity: 100,
    duration: "4 hours",
    going: false,
    saved: false,
  },
];

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([]);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      message: "You joined React Native Meetup",
      icon: "👋",
      timestamp: Date.now() - 7200000,
    },
    {
      id: 2,
      message: "Startup Networking Night is coming up",
      icon: "⏰",
      timestamp: Date.now() - 86400000,
    },
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "Pune React Community",
      lastMessage: "Great event yesterday!",
      timestamp: Date.now() - 120000,
      unread: true,
    },
    {
      id: 2,
      name: "Startup Hub",
      lastMessage: "See you at the event",
      timestamp: Date.now() - 3600000,
      unread: false,
    },
  ]);

  const [user, setUser] = useState({
    id: "demo-user-1",
    name: "John Doe",
    username: "John Doe",
    email: "demo@meetupapp.com",
    location: "Pune",
    bio: "Tech enthusiast and event lover",
  });

  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  const normalizeEvent = (event) => ({
    ...event,
    id: event._id?.toString() || event.id,
    image: event.image || event.Image || "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?w=800",
    goingCount: event.goingCount ?? event.goingcount ?? 0,
    going:
      event.going ||
      event.joinedUsers?.includes(user.id) ||
      user.joinedEvents?.includes(event._id?.toString() || event.id) ||
      false,
    saved:
      event.saved ||
      user.savedEvents?.includes(event._id?.toString() || event.id) ||
      false,
  });

  const syncEventsWithUser = (userData) => {
    setEvents((prev) =>
      prev.map((event) => ({
        ...event,
        going:
          event.going ||
          event.joinedUsers?.includes(userData.id) ||
          userData.joinedEvents?.includes(event.id) ||
          false,
        saved:
          event.saved ||
          userData.savedEvents?.includes(event.id) ||
          false,
      }))
    );
  };

  const fetchEvents = async () => {
    try {
      console.log("📡 Fetching events from:", API_BASE);
      const res = await axios.get(`${API_BASE}/events`, {
        timeout: 5000,
        validateStatus: () => true, // Don't throw on any status
      });
      console.log("✅ Events fetched:", res.data?.length || 0, "Status:", res.status);
      if (Array.isArray(res.data)) {
        setEvents(res.data.map(normalizeEvent));
      } else {
        setEvents(fallbackEvents);
      }
    } catch (error) {
      console.log("❌ Fetch events error:", {
        message: error.message,
        code: error.code,
        errno: error.errno,
      });
      setEvents(fallbackEvents);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (userId) => {
    if (!userId) return;
    try {
      const res = await axios.get(`${API_BASE}/messages/${userId}`);
      if (Array.isArray(res.data)) {
        setMessages(res.data);
      }
    } catch (error) {
      console.log("Fetch messages failed:", error.message || error);
    }
  };

  const fetchNotifications = async (userId) => {
    if (!userId) return;
    try {
      const res = await axios.get(`${API_BASE}/notifications/${userId}`);
      if (Array.isArray(res.data)) {
        setNotifications(res.data);
      }
    } catch (error) {
      console.log("Fetch notifications failed:", error.message || error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (loggedIn && user?.id) {
      fetchMessages(user.id);
      fetchNotifications(user.id);
    }
  }, [loggedIn, user.id]);

  const login = async (email, password) => {
    try {
      console.log("🔐 Attempting login with:", { email, API_BASE });
      const res = await axios.post(`${API_BASE}/auth/login`, { email, password }, {
        timeout: 5000,
        validateStatus: () => true,
      });
      console.log("✅ Login response:", { status: res.status, data: res.data });
      if (res.status === 200 && res.data) {
        const loggedInUser = {
          ...res.data,
          username: res.data.name || res.data.username,
          joinedEvents: res.data.joinedEvents || [],
          savedEvents: res.data.savedEvents || [],
        };
        setUser(loggedInUser);
        setLoggedIn(true);
        syncEventsWithUser(loggedInUser);
        fetchMessages(res.data.id);
        fetchNotifications(res.data.id);
        return { success: true };
      }
      return { success: false, error: "Login failed" };
    } catch (error) {
      console.log("❌ Login error:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      return {
        success: false,
        error: error.response?.data?.error || error.message || "Login failed",
      };
    }
  };

  const register = async (name, email, password, location, bio) => {
    try {
      console.log("📝 Attempting registration with:", { name, email, API_BASE });
      const res = await axios.post(`${API_BASE}/auth/register`,
        { name, email, password, location, bio },
        { timeout: 5000, validateStatus: () => true }
      );
      console.log("✅ Registration response:", { status: res.status, data: res.data });
      if (res.status === 200 && res.data) {
        const registeredUser = {
          ...res.data,
          username: res.data.name,
          joinedEvents: res.data.joinedEvents || [],
          savedEvents: res.data.savedEvents || [],
        };
        setUser(registeredUser);
        setLoggedIn(true);
        syncEventsWithUser(registeredUser);
        fetchMessages(res.data.id);
        fetchNotifications(res.data.id);
        return { success: true };
      }
      return { success: false, error: "Register failed" };
    } catch (error) {
      console.log("❌ Registration error:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
      return {
        success: false,
        error: error.response?.data?.error || error.message || "Register failed",
      };
    }
  };

  const logout = () => {
    setLoggedIn(false);
    setUser({
      id: "demo-user-1",
      name: "John Doe",
      username: "John Doe",
      email: "demo@meetupapp.com",
      location: "Pune",
      bio: "Tech enthusiast and event lover",
      joinedEvents: [],
      savedEvents: [],
    });
    setMessages([
      {
        id: 1,
        name: "Pune React Community",
        lastMessage: "Great event yesterday!",
        timestamp: Date.now() - 120000,
        unread: true,
      },
      {
        id: 2,
        name: "Startup Hub",
        lastMessage: "See you at the event",
        timestamp: Date.now() - 3600000,
        unread: false,
      },
    ]);
    setNotifications([
      {
        id: 1,
        message: "You joined React Native Meetup",
        icon: "👋",
        timestamp: Date.now() - 7200000,
      },
      {
        id: 2,
        message: "Startup Networking Night is coming up",
        icon: "⏰",
        timestamp: Date.now() - 86400000,
      },
    ]);
  };

  const joinEvent = async (eventId) => {
    try {
      await axios.post(`${API_BASE}/join`, { userId: user.id, eventId });
      const updatedUser = {
        ...user,
        joinedEvents: Array.from(new Set([...(user.joinedEvents || []), eventId])),
      };
      setUser(updatedUser);
      syncEventsWithUser(updatedUser);
    } catch (error) {
      console.log("Join request failed:", error.message || error);
    }
  };

  const leaveEvent = async (eventId) => {
    try {
      await axios.post(`${API_BASE}/leave`, { userId: user.id, eventId });
    } catch (error) {
      console.log("Leave request failed:", error.message || error);
    }

    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === eventId
          ? { ...event, going: false, goingCount: Math.max(0, (event.goingCount || 0) - 1) }
          : event
      )
    );
  };

  const saveEvent = async (eventId) => {
    if (!user?.id) return;

    const isSaved = (user.savedEvents || []).includes(eventId);
    const route = isSaved ? "unsave-event" : "save-event";

    try {
      const res = await axios.post(`${API_BASE}/users/${user.id}/${route}`, { eventId });
      const updatedUser = {
        ...res.data,
        username: res.data.name || res.data.username,
        joinedEvents: res.data.joinedEvents || [],
        savedEvents: res.data.savedEvents || [],
      };
      setUser(updatedUser);
      syncEventsWithUser(updatedUser);
    } catch (error) {
      console.log("Save event failed:", error.response?.data?.error || error.message || error);
    }
  };

  const sendMessage = async (messageText, name = "Meetup Team") => {
    if (!messageText?.trim()) {
      return { success: false, error: "Message cannot be empty" };
    }

    try {
      const res = await axios.post(`${API_BASE}/messages/${user.id}/send`, {
        name,
        lastMessage: messageText.trim(),
      });
      if (Array.isArray(res.data)) {
        setMessages(res.data);
      }
      return { success: true };
    } catch (error) {
      console.log("Send message failed:", error.response?.data?.error || error.message || error);
      return { success: false, error: error.response?.data?.error || "Message send failed" };
    }
  };

  const addEvent = async (newEvent) => {
    const eventToSave = {
      title: newEvent.title,
      location: newEvent.location,
      date: newEvent.date,
      description: newEvent.description,
      organizer: newEvent.organizer,
      category: newEvent.category,
      price: newEvent.price,
      duration: newEvent.duration,
      capacity: newEvent.capacity,
      image: newEvent.image,
      rating: newEvent.rating,
      goingCount: 0,
      joinedUsers: [],
    };

    try {
      const res = await axios.post(`${API_BASE}/events`, eventToSave);
      const savedEvent = normalizeEvent(res.data);
      setEvents((prev) => [...prev, { ...savedEvent, going: false, saved: false }]);
      return savedEvent;
    } catch (error) {
      console.log("Create event failed:", error.message || error);
      const fallback = {
        ...newEvent,
        going: false,
        saved: false,
        goingCount: 0,
      };
      setEvents((prev) => [...prev, fallback]);
      return fallback;
    }
  };

  const updateProfile = async (updatedUser) => {
    try {
      const res = await axios.put(`${API_BASE}/users/${updatedUser.id}`, {
        name: updatedUser.username,
        location: updatedUser.location,
        bio: updatedUser.bio,
      });
      const profile = res.data;
      setUser({
        ...profile,
        username: profile.name || profile.username,
      });
      return { success: true };
    } catch (error) {
      console.log("Update profile failed:", error.response?.data?.error || error.message || error);
      return { success: false, error: error.response?.data?.error || "Profile update failed" };
    }
  };

  return (
    <EventContext.Provider
      value={{
        events,
        notifications,
        messages,
        user,
        loggedIn,
        login,
        register,
        logout,
        joinEvent,
        leaveEvent,
        saveEvent,
        sendMessage,
        addEvent,
        updateProfile,
        setNotifications,
        setMessages,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};
