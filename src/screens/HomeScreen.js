import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
} from "react-native";

import { EventContext } from "../context/EventContext";

const HomeScreen = ({ navigation }) => {
  const { events, joinEvent, leaveEvent, saveEvent } = useContext(EventContext);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filterOptions = ["All", "Going", "Saved"];

  const getFilteredEvents = () => {
    let filtered = events;

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.organizer.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (selectedFilter === "Going") {
      filtered = filtered.filter((event) => event.going);
    } else if (selectedFilter === "Saved") {
      filtered = filtered.filter((event) => event.saved);
    }

    return filtered;
  };

  const filteredEvents = getFilteredEvents();

  const renderFilterTab = (item) => (
    <TouchableOpacity
      key={item}
      style={[
        styles.filterTab,
        selectedFilter === item && styles.filterTabActive,
      ]}
      onPress={() => setSelectedFilter(item)}
    >
      <Text
        style={[
          styles.filterTabText,
          selectedFilter === item && styles.filterTabTextActive,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  const renderEventCard = ({ item }) => (
    <TouchableOpacity
      style={styles.eventCard}
      onPress={() => navigation.navigate("EventDetails", { event: item })}
      activeOpacity={0.7}
    >
      <View style={styles.eventImageContainer}>
        <Image source={{ uri: item.image }} style={styles.eventImage} />
        <TouchableOpacity
          style={styles.saveButton}
          onPress={(e) => {
            e.stopPropagation();
            saveEvent(item.id);
          }}
        >
          <Text style={styles.saveIcon}>{item.saved ? "♥" : "♡"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.eventContent}>
        <Text style={styles.eventTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <View style={styles.categoryContainer}>
          <Text style={styles.category}>{item.category}</Text>
          <Text style={styles.price}>{item.price}</Text>
        </View>

        <Text style={styles.eventOrganizerRating}>
          {item.organizer} • {item.rating} ★
        </Text>

        <Text style={styles.eventMeta}>
          {item.location} • {item.duration}
        </Text>

        <Text style={styles.eventDateTime}>{item.date}</Text>

        <View style={styles.eventFooter}>
          <Text style={styles.goingCount}>{item.goingCount} going</Text>
          <TouchableOpacity
            style={[
              styles.joinBadge,
              item.going && styles.joinedBadge,
            ]}
            onPress={(e) => {
              e.stopPropagation();
              item.going ? leaveEvent(item.id) : joinEvent(item.id);
            }}
          >
            <Text style={[
              styles.joinBadgeText,
              item.going && styles.joinedBadgeText,
            ]}>
              {item.going ? "Joined" : "Join"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.headerSection}>
        <Text style={styles.header}>Discover Events</Text>
        <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate("CreateEvent")}>
          <Text style={styles.createButtonText}>Create</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search events, locations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Filters */}
      <View style={styles.filterContainer}>
        {filterOptions.map((filter) => renderFilterTab(filter))}
      </View>

      {/* Events List */}
      {filteredEvents.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No events found</Text>
          <Text style={styles.emptyStateSubtext}>
            Try adjusting your search or filters
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredEvents}
          renderItem={renderEventCard}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          style={styles.eventsList}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },

  headerSection: {
    paddingHorizontal: 16,
    paddingTop: 32,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
  },

  createIconButton: {
    fontSize: 28,
    opacity: 0.5,
  },

  createButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: "center",
    elevation: 1,
    marginTop: 10,
  },

  createButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },

  searchContainer: {
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },

  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 14,
    color: "#000",
  },

  searchIcon: {
    fontSize: 18,
    marginLeft: 8,
  },

  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginVertical: 12,
    gap: 8,
  },

  filterTab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    flexShrink: 1,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  filterTabActive: {
    backgroundColor: "#000",
    borderColor: "#000",
  },

  filterTabText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
  },

  filterTabTextActive: {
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

  eventImageContainer: {
    position: "relative",
    width: "100%",
    height: 140,
  },

  eventImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#e0e0e0",
  },

  saveButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 36,
    height: 36,
    backgroundColor: "transparent",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  saveIcon: {
    fontSize: 18,
  },

  eventContent: {
    padding: 12,
  },

  eventTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
    color: "#000",
  },

  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  category: {
    fontSize: 11,
    fontWeight: "600",
    color: "#007AFF",
  },

  price: {
    fontSize: 11,
    fontWeight: "600",
    color: "#555",
  },

  eventOrganizerRating: {
    fontSize: 11,
    color: "#666",
    marginBottom: 6,
  },

  eventMeta: {
    fontSize: 11,
    color: "#888",
    marginBottom: 4,
  },

  eventDateTime: {
    fontSize: 11,
    color: "#888",
    marginBottom: 8,
  },

  eventFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  goingCount: {
    fontSize: 12,
    fontWeight: "600",
    color: "#555",
  },

  joinBadge: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },

  joinedBadge: {
    backgroundColor: "#34C759",
  },

  joinBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },

  joinedBadgeText: {
    color: "#fff",
  },

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },

  emptyStateEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },

  emptyStateText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginBottom: 4,
  },

  emptyStateSubtext: {
    fontSize: 12,
    color: "#999",
  },
});

export default HomeScreen;