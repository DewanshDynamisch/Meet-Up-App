import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Share,
} from "react-native";
import { EventContext } from "../context/EventContext";

const EventDetailsScreen = ({ route, navigation }) => {
  const { event } = route.params;
  const { joinEvent, leaveEvent } = useContext(EventContext);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${event.title} on MeetupApp! Location: ${event.location}`,
        title: event.title,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShare}>
          <Text style={styles.shareButton}>⤴</Text>
        </TouchableOpacity>
      </View>

      {/* Event Image */}
      <Image source={{ uri: event.image }} style={styles.eventImage} />

      {/* Event Info Card */}
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{event.title}</Text>

        <View style={styles.categoryRow}>
          <Text style={styles.category}>{event.category}</Text>
          <Text style={styles.price}>{event.price}</Text>
        </View>

        <View style={styles.ratingRow}>
          <Text style={styles.rating}>{event.rating} ★</Text>
          <Text style={styles.organizer}>by {event.organizer}</Text>
        </View>

        {/* Details Grid */}
        <View style={styles.detailsGrid}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Date</Text>
            <Text style={styles.detailValue}>{event.date}</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Location</Text>
            <Text style={styles.detailValue}>{event.location}</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Duration</Text>
            <Text style={styles.detailValue}>{event.duration}</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Capacity</Text>
            <Text style={styles.detailValue}>{event.capacity}</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>About This Event</Text>
          <Text style={styles.description}>
            {event.description || "This is a great opportunity to network and learn."}
          </Text>
        </View>

        {/* Attendees */}
        <View style={styles.attendeesSection}>
          <Text style={styles.sectionTitle}>Attendees</Text>
          <View style={styles.avatarRow}>
            <Image
              source={{ uri: "https://i.pravatar.cc/40?img=1" }}
              style={styles.attendeeAvatar}
            />
            <Image
              source={{ uri: "https://i.pravatar.cc/40?img=2" }}
              style={styles.attendeeAvatar}
            />
            <Image
              source={{ uri: "https://i.pravatar.cc/40?img=3" }}
              style={styles.attendeeAvatar}
            />
            {event.goingCount > 3 && (
              <View style={styles.moreCount}>
                <Text style={styles.moreCountText}>+{event.goingCount - 3}</Text>
              </View>
            )}
          </View>
          <Text style={styles.goingText}>{event.goingCount} people going</Text>
        </View>

        {/* Join/Leave Button */}
        {!event.going ? (
          <TouchableOpacity
            style={styles.joinButton}
            onPress={() => {
              joinEvent(event.id);
              navigation.goBack();
            }}
          >
            <Text style={styles.joinText}>Join Event</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.joinButton, styles.leaveButton]}
            onPress={() => {
              leaveEvent(event.id);
              navigation.goBack();
            }}
          >
            <Text style={styles.leaveText}>Leave Event</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: "#fff",
  },

  backButton: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
  },

  shareButton: {
    fontSize: 24,
    color: "#007AFF",
  },

  eventImage: {
    width: "100%",
    height: 250,
    backgroundColor: "#e0e0e0",
  },

  contentContainer: {
    backgroundColor: "#fff",
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
    marginBottom: 12,
  },

  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  category: {
    fontSize: 12,
    fontWeight: "600",
    color: "#007AFF",
  },

  price: {
    fontSize: 12,
    fontWeight: "600",
    color: "#555",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },

  rating: {
    fontSize: 14,
    fontWeight: "700",
    color: "#F59E0B",
    marginRight: 12,
  },

  organizer: {
    fontSize: 13,
    color: "#666",
  },

  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 24,
    gap: 12,
  },

  detailItem: {
    flex: 1,
    minWidth: "48%",
    backgroundColor: "#f8f8f8",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  detailIcon: {
    fontSize: 24,
    marginBottom: 6,
  },

  detailLabel: {
    fontSize: 11,
    color: "#999",
    marginBottom: 4,
  },

  detailValue: {
    fontSize: 12,
    fontWeight: "600",
    color: "#000",
    textAlign: "center",
  },

  descriptionSection: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
    marginBottom: 12,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: "#666",
  },

  attendeesSection: {
    marginBottom: 24,
  },

  avatarRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  attendeeAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: -12,
    borderWidth: 2,
    borderColor: "#fff",
  },

  moreCount: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 4,
  },

  moreCountText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  goingText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  joinButton: {
    backgroundColor: "#34C759",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    elevation: 2,
  },

  leaveButton: {
    backgroundColor: "#FF3B30",
  },

  joinText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  leaveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});

export default EventDetailsScreen;