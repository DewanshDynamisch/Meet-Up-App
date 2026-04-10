import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
  Alert,
} from "react-native";
import { EventContext } from "../context/EventContext";

const ProfileScreen = ({ navigation }) => {
  const { events, user, updateProfile, logout } = useContext(EventContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState({ ...user });

  const userEvents = events.filter((e) => e.going);

  useEffect(() => {
    setEditedUser({ ...user });
  }, [user]);

  const handleSaveProfile = async () => {
    if (!editedUser.username.trim() || !editedUser.location.trim()) {
      Alert.alert("Error", "All fields are required");
      return;
    }
    const result = await updateProfile(editedUser);
    if (result.success) {
      setIsEditing(false);
      Alert.alert("Success", "Profile updated successfully");
    } else {
      Alert.alert("Error", result.error);
    }
  };

  const renderEventItem = ({ item }) => (
    <TouchableOpacity
      style={styles.eventItem}
      onPress={() => navigation.navigate("EventDetails", { event: item })}
    >
      <Image source={{ uri: item.image }} style={styles.eventThumbnail} />
      <View style={styles.eventItemContent}>
        <Text style={styles.eventItemTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.eventItemDate}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      {!isEditing ? (
        <View style={styles.profileHeader}>
          <Image
            source={{ uri: "https://i.pravatar.cc/100?img=5" }}
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>{user.username}</Text>
          <Text style={styles.profileLocation}>{user.location}</Text>
          {user.bio && <Text style={styles.profileBio}>{user.bio}</Text>}
        </View>
      ) : (
        <View style={styles.editProfileContainer}>
          <Image
            source={{ uri: "https://i.pravatar.cc/100?img=5" }}
            style={styles.profileImage}
          />
          <Text style={styles.editLabel}>Username</Text>
          <TextInput
            style={styles.editInput}
            value={editedUser.username}
            onChangeText={(text) =>
              setEditedUser({ ...editedUser, username: text })
            }
            placeholder="Enter username"
          />

          <Text style={styles.editLabel}>Location</Text>
          <TextInput
            style={styles.editInput}
            value={editedUser.location}
            onChangeText={(text) =>
              setEditedUser({ ...editedUser, location: text })
            }
            placeholder="Enter location"
          />

          <Text style={styles.editLabel}>Bio</Text>
          <TextInput
            style={[styles.editInput, styles.bioInput]}
            value={editedUser.bio}
            onChangeText={(text) =>
              setEditedUser({ ...editedUser, bio: text })
            }
            placeholder="Enter bio"
            multiline
            numberOfLines={3}
          />
        </View>
      )}

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{events.length}</Text>
          <Text style={styles.statLabel}>Events</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{userEvents.length}</Text>
          <Text style={styles.statLabel}>Going</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>4.8</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      {/* Edit/Save Button */}
      {!isEditing ? (
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setIsEditing(true)}
        >
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.editActionButtons}>
          <TouchableOpacity
            style={[styles.editButton, styles.saveButton, styles.actionButton]}
            onPress={handleSaveProfile}
          >
            <Text style={styles.editButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.editButton, styles.cancelButton, styles.actionButton]}
            onPress={() => {
              setIsEditing(false);
              setEditedUser({ ...user });
            }}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* My Events */}
      {userEvents.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Your Attended Events ({userEvents.length})
          </Text>
          <FlatList
            data={userEvents}
            renderItem={renderEventItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>
      )}

      {/* All Events */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>All Events ({events.length})</Text>
        <FlatList
          data={events}
          renderItem={renderEventItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={() => {
        logout();
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
      }}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

      <View style={styles.spacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },

  profileHeader: {
    backgroundColor: "#fff",
    paddingTop: 80,
    paddingBottom: 20,
    alignItems: "center",
    elevation: 1,
  },

  editProfileContainer: {
    backgroundColor: "#fff",
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
    elevation: 1,
  },

  profileImage: {
    
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: "#007AFF",
  },

  profileName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },

  profileLocation: {
    fontSize: 13,
    color: "#888",
    marginTop: 4,
  },

  profileBio: {
    fontSize: 12,
    color: "#666",
    marginTop: 8,
    fontStyle: "italic",
    textAlign: "center",
  },

  editLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
    marginTop: 12,
    alignSelf: "flex-start",
  },

  editInput: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 6,
    fontSize: 14,
    color: "#000",
  },

  bioInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    marginVertical: 12,
    marginHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    elevation: 1,
  },

  statItem: {
    alignItems: "center",
  },

  statNumber: {
    fontSize: 18,
    fontWeight: "700",
    color: "#007AFF",
  },

  statLabel: {
    fontSize: 11,
    color: "#999",
    marginTop: 3,
  },

  editButton: {
    backgroundColor: "#007AFF",
    marginHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
    elevation: 1,
  },

  editActionButtons: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    elevation: 1,
  },

  saveButton: {
    backgroundColor: "#34C759",
  },

  cancelButton: {
    backgroundColor: "#e0e0e0",
  },

  actionButton: {
    flex: 1,
  },

  editButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },

  cancelButtonText: {
    color: "#333",
    fontSize: 14,
    fontWeight: "700",
  },

  section: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 1,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
  },

  eventItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },

  eventThumbnail: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: "#e0e0e0",
  },

  eventItemContent: {
    flex: 1,
  },

  eventItemTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#000",
  },

  eventItemDate: {
    fontSize: 11,
    color: "#999",
    marginTop: 2,
  },

  logoutButton: {
    backgroundColor: "#FF3B30",
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: "center",
    elevation: 1,
  },

  logoutButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },

  spacer: {
    height: 20,
  },
});

export default ProfileScreen;