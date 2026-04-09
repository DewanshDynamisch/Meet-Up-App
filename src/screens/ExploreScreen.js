import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";

import { EventContext } from "../context/EventContext";

const ExploreScreen = ({ navigation }) => {
  const { events, joinEvent } = useContext(EventContext);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Extract unique categories from events
  const categories = ["All", ...new Set(events.map((e) => e.category))];

  const getFilteredEvents = () => {
    if (selectedCategory === "All") {
      return events;
    }
    return events.filter((event) => event.category === selectedCategory);
  };

  const filteredEvents = getFilteredEvents();

  const renderCategoryTab = (category) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryTab,
        selectedCategory === category && styles.categoryTabActive,
      ]}
      onPress={() => setSelectedCategory(category)}
    >
      <Text
        style={[
          styles.categoryText,
          selectedCategory === category && styles.categoryTextActive,
        ]}
      >
        {category}
      </Text>
    </TouchableOpacity>
  );

  const renderEvent = ({ item }) => (
    <TouchableOpacity
      style={styles.eventCard}
      onPress={() => navigation.navigate("EventDetails", { event: item })}
    >
      <Image source={{ uri: item.image }} style={styles.eventImage} />

      <View style={styles.eventContent}>
        <Text style={styles.category}>{item.category}</Text>

        <Text style={styles.eventTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <Text style={styles.eventOrganizerRating}>
          {item.organizer} • {item.rating} ★
        </Text>

        <Text style={styles.eventMeta}>
          {item.location} • {item.price}
        </Text>

        <View style={styles.eventFooter}>
          <Text style={styles.goingCount}>{item.goingCount} going</Text>
          <TouchableOpacity
            style={[
              styles.joinBadge,
              item.going && styles.joinBadgeActive,
            ]}
            onPress={() => joinEvent(item.id)}
            disabled={item.going}
          >
            <Text style={styles.joinBadgeText}>
              {item.going ? "Joined" : "Join"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Explore Events</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScroll}
      >
        <View style={styles.categoriesContainer}>
          {categories.map((cat) => renderCategoryTab(cat))}
        </View>
      </ScrollView>

      {filteredEvents.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No events in {selectedCategory}</Text>
        </View>
      ) : (
        <FlatList
          data={filteredEvents}
          renderItem={renderEvent}
          keyExtractor={(item) => item.id}
          style={styles.eventsList}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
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

  categoriesScroll: {
    marginBottom: 12,
  },

  categoriesContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
  },

  categoryTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    flexShrink: 1,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },

  categoryTabActive: {
    backgroundColor: "#000",
    borderColor: "#000",
  },

  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
  },

  categoryTextActive: {
    color: "#fff",
  },

  eventsList: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },

  eventCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 2,
  },

  eventImage: {
    width: "100%",
    height: 140,
    backgroundColor: "#e0e0e0",
  },

  eventContent: {
    padding: 12,
  },

  category: {
    fontSize: 11,
    fontWeight: "600",
    color: "#007AFF",
    marginBottom: 6,
  },

  eventTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 6,
    color: "#000",
  },

  eventOrganizerRating: {
    fontSize: 11,
    color: "#666",
    marginBottom: 6,
  },

  eventMeta: {
    fontSize: 11,
    color: "#888",
    marginBottom: 10,
  },

  eventFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  goingCount: {
    fontSize: 11,
    fontWeight: "600",
    color: "#555",
  },

  joinBadge: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },

  joinBadgeActive: {
    backgroundColor: "#34C759",
  },

  joinBadgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#fff",
  },

  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyStateEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },

  emptyStateText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#999",
  },
});

export default ExploreScreen;