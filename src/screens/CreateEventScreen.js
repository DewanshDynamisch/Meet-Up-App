import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from "react-native";
import { useContext } from "react";
import { EventContext } from "../context/EventContext";

const CreateEventScreen = ({ navigation }) => {
  const { addEvent } = useContext(EventContext);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [category, setCategory] = useState("Technology");
  const [price, setPrice] = useState("Free");
  const [duration, setDuration] = useState("2 hours");
  const [capacity, setCapacity] = useState("100");

  const categories = ["Technology", "Networking", "Education", "Sports", "Arts", "Other"];

  const handleCreateEvent = () => {
    if (!title || !location || !date || !description || !organizer) {
      Alert.alert("Error", "Please fill all required fields (marked with *)");
      return;
    }

    const newEvent = {
      id: Date.now().toString(),
      title: title,
      location: location,
      date: date,
      description: description,
      organizer: organizer,
      category: category,
      price: price,
      duration: duration,
      capacity: parseInt(capacity) || 100,
      rating: 4.5,
      goingCount: 0,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
      going: false,
      saved: false,
    };

    addEvent(newEvent);

    Alert.alert("Success", "Event Created Successfully!");

    // Reset form
    setTitle("");
    setLocation("");
    setDate("");
    setDescription("");
    setOrganizer("");
    setCategory("Technology");
    setPrice("Free");
    setDuration("2 hours");
    setCapacity("100");

    navigation.navigate("Home");
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create New Event</Text>
        <View style={{ width: 30 }} />
      </View>

      <View style={styles.formContainer}>
        <View style={styles.section}>
          <Text style={styles.label}>Event Name *</Text>
          <TextInput
            placeholder="e.g., React Native Workshop"
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Organizer *</Text>
          <TextInput
            placeholder="e.g., Pune Tech Community"
            style={styles.input}
            value={organizer}
            onChangeText={setOrganizer}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Location *</Text>
          <TextInput
            placeholder="e.g., Pune, India"
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Date/Time *</Text>
          <TextInput
            placeholder="e.g., Saturday, 10:00 AM"
            style={styles.input}
            value={date}
            onChangeText={setDate}
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Description *</Text>
          <TextInput
            placeholder="Tell people about your event..."
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={5}
            placeholderTextColor="#999"
            textAlignVertical="top"
          />
        </View>

        <View style={styles.rowContainer}>
          <View style={styles.halfSection}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.pickerContainer}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryOption,
                    category === cat && styles.categoryOptionActive,
                  ]}
                  onPress={() => setCategory(cat)}
                >
                  <Text
                    style={[
                      styles.categoryOptionText,
                      category === cat && styles.categoryOptionTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.halfSection}>
            <Text style={styles.label}>Price</Text>
            <TextInput
              placeholder="e.g., Free or ₹500"
              style={styles.input}
              value={price}
              onChangeText={setPrice}
              placeholderTextColor="#999"
            />
          </View>
        </View>

        <View style={styles.rowContainer}>
          <View style={styles.halfSection}>
            <Text style={styles.label}>Duration</Text>
            <TextInput
              placeholder="e.g., 2 hours"
              style={styles.input}
              value={duration}
              onChangeText={setDuration}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.halfSection}>
            <Text style={styles.label}>Capacity</Text>
            <TextInput
              placeholder="e.g., 100"
              style={styles.input}
              value={capacity}
              onChangeText={setCapacity}
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Tip: Fill all required fields (*) and write compelling details to attract participants!
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleCreateEvent}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Create Event</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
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
    elevation: 1,
  },

  backButton: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    width: 30,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
  },

  formContainer: {
    padding: 16,
  },

  section: {
    marginBottom: 20,
  },

  rowContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },

  halfSection: {
    flex: 1,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8,
  },

  pickerContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  categoryOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    elevation: 1,
    flexShrink: 1,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  categoryOptionActive: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF",
  },

  categoryOptionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
  },

  categoryOptionTextActive: {
    color: "#fff",
  },

  input: {
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    fontSize: 14,
    color: "#000",
    elevation: 1,
  },

  textArea: {
    height: 120,
    textAlignVertical: "top",
  },

  infoBox: {
    backgroundColor: "#f0e6ff",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 24,
  },

  infoText: {
    fontSize: 13,
    color: "#007AFF",
    fontWeight: "500",
  },

  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
    elevation: 2,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  cancelButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 24,
  },

  cancelButtonText: {
    color: "#666",
    fontSize: 16,
    fontWeight: "700",
  },
});

export default CreateEventScreen;