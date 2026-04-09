import React, { createContext, useState } from "react";

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([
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
  ]);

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
    username: "John Doe",
    location: "Pune",
    bio: "Tech enthusiast and event lover",
  });

  const joinEvent = (eventId) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === eventId
          ? { ...event, going: true, goingCount: event.goingCount + 1 }
          : event
      )
    );

    // Add notification
    const event = events.find((e) => e.id === eventId);
    if (event) {
      setNotifications((prev) => [
        {
          id: Date.now(),
          message: `You joined ${event.title}`,
          icon: "👋",
          timestamp: Date.now(),
        },
        ...prev,
      ]);
    }
  };

  const leaveEvent = (eventId) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === eventId
          ? { ...event, going: false, goingCount: Math.max(0, event.goingCount - 1) }
          : event
      )
    );
  };

  const saveEvent = (eventId) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === eventId ? { ...event, saved: !event.saved } : event
      )
    );
  };

  const addEvent = (newEvent) => {
    setEvents((prev) => [
      ...prev,
      {
        ...newEvent,
        going: false,
        saved: false,
        goingCount: 0,
      },
    ]);
  };

  const updateProfile = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <EventContext.Provider
      value={{
        events,
        notifications,
        messages,
        user,
        joinEvent,
        leaveEvent,
        saveEvent,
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
