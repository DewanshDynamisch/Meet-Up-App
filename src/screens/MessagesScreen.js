import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { EventContext } from "../context/EventContext";

const MessagesScreen = () => {
  const { messages, sendMessage, user } = useContext(EventContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [newMessage, setNewMessage] = useState("");

  const formatTime = (timestamp) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "now";
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  const filteredMessages = messages.filter((msg) =>
    msg.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderConversation = ({ item }) => (
    <TouchableOpacity style={styles.conversationItem}>
      <View style={styles.avatar} />
      <View style={styles.conversationContent}>
        <Text style={[styles.conversationName, item.unread && styles.unreadText]}>
          {item.name}
        </Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      <View style={styles.timeContainer}>
        <Text style={styles.time}>{formatTime(item.timestamp)}</Text>
        {item.unread && <View style={styles.unreadDot} />}
      </View>
    </TouchableOpacity>
  );

  const handleSend = async () => {
    if (!newMessage.trim()) return;
    await sendMessage(newMessage.trim(), user.name || user.username || "You");
    setNewMessage("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <Text style={styles.header}>Messages</Text>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Conversations List */}
      {filteredMessages.length > 0 ? (
        <FlatList
          data={filteredMessages}
          renderItem={renderConversation}
          keyExtractor={(item) => item.id.toString()}
          style={styles.conversationsList}
          contentContainerStyle={styles.conversationsContent}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No Messages</Text>
          <Text style={styles.emptyText}>Start a conversation</Text>
        </View>
      )}

      {/* Floating Compose Container */}
      <View style={styles.floatingComposeContainer}>
        <View style={styles.composeContainer}>
          <TextInput
            style={styles.composeInput}
            placeholder="Type a message..."
            placeholderTextColor="#999"
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },

  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
    paddingHorizontal: 16,
    paddingTop: 16,
    marginBottom: 12,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    elevation: 1,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 14,
    color: "#000",
  },

  conversationsList: {
    flex: 1,
  },

  conversationsContent: {
    paddingBottom: 100, // Space for floating compose container
  },

  conversationItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#ddd",
    marginRight: 12,
  },

  conversationContent: {
    flex: 1,
  },

  conversationName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
    marginBottom: 3,
  },

  unreadText: {
    fontWeight: "700",
  },

  lastMessage: {
    fontSize: 12,
    color: "#999",
  },

  timeContainer: {
    alignItems: "flex-end",
    marginLeft: 10,
  },

  time: {
    fontSize: 12,
    color: "#999",
    marginBottom: 3,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#7c5cff",
  },

  floatingComposeContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#f8f8f8",
    paddingBottom: Platform.OS === "ios" ? 20 : 0, // Safe area for iOS
  },

  composeContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  composeInput: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#000",
  },

  sendButton: {
    backgroundColor: "#4B7DFF",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    margin: 8,
  },

  sendButtonText: {
    color: "#fff",
    fontWeight: "700",
  },

  emptyState: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 120,
    flex: 1,
  },

  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    color: "#999",
  },
});

export default MessagesScreen;
