import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Image,
  Platform,
} from "react-native";
import { useContext } from "react";
import { EventContext } from "../context/EventContext";
import {launchImageLibrary} from 'react-native-image-picker';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';

const CreateEventScreen = ({ navigation }) => {
  const { addEvent } = useContext(EventContext);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [description, setDescription] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [category, setCategory] = useState("Technology");
  const [price, setPrice] = useState("Free");
  const [duration, setDuration] = useState("2 hours");
  const [capacity, setCapacity] = useState("100");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ["Technology", "Networking", "Education", "Sports", "Arts", "Other"];

  const selectImage = () => {
    const options = {
      mediaType: 'photo',
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorMessage) {
        console.log('ImagePicker Error: ', response.errorMessage);
        Alert.alert('Error', 'Failed to select image');
      } else if (response.assets && response.assets[0]) {
        const source = { uri: response.assets[0].uri };
        setSelectedImage(source);
      }
    });
  };

  const removeImage = () => {
    setSelectedImage(null);
  };
  
  const onDateChange = (event, selectedDate) => {
  if (Platform.OS === 'android') {
    if (event.type === 'dismissed') {
      setShowDatePicker(false);
      return;
    }

    if (event.type === 'set') {
      const currentDate = selectedDate || date;
      setDate(currentDate);
      setShowDatePicker(false);
    }
  } else {
    const currentDate = selectedDate || date;
    setDate(currentDate);
  }
};

  const showDatepicker = () => {
  if (Platform.OS === 'android') {
    DateTimePickerAndroid.open({
      value: date,
      mode: 'datetime',
      is24Hour: true,
      minimumDate: new Date(),
      onChange: onDateChange,
    });
  } else {
    setShowDatePicker(true);
  }
};
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const handleCreateEvent = () => {
    if (!title || !location || !description || !organizer) {
      Alert.alert("Error", "Please fill all required fields (marked with *)");
      return;
    }

    const newEvent = {
      id: Date.now().toString(),
      title: title,
      location: location,
      date: formatDate(date),
      description: description,
      organizer: organizer,
      category: category,
      price: price,
      duration: duration,
      capacity: parseInt(capacity) || 100,
      rating: 4.5,
      goingCount: 0,
      image: selectedImage ? selectedImage.uri : "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
      going: false,
      saved: false,
    };

    addEvent(newEvent);

    Alert.alert("Success", "Event Created Successfully!");

    // Reset form
    setTitle("");
    setLocation("");
    setDate(new Date());
    setDescription("");
    setOrganizer("");
    setCategory("Technology");
    setPrice("Free");
    setDuration("2 hours");
    setCapacity("100");

    navigation.navigate("HomeTabs");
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
          <TouchableOpacity style={styles.dateInput} onPress={showDatepicker}>
            <Text style={styles.dateText}>
              {formatDate(date)}
            </Text>
            <Text style={styles.dateIcon}>📅</Text>
          </TouchableOpacity>
          {/* {Platform.OS === 'ios' && showDatePicker && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode="datetime"
              display="spinner"
              onChange={onDateChange}
              minimumDate={new Date()}
            />
          )} */}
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

        <View style={styles.section}>
          <Text style={styles.label}>Event Image</Text>
          <TouchableOpacity style={styles.imageUploadContainer} onPress={selectImage}>
            {selectedImage ? (
              <View style={styles.imagePreviewContainer}>
                <Image source={selectedImage} style={styles.imagePreview} />
                <TouchableOpacity style={styles.removeImageButton} onPress={removeImage}>
                  <Text style={styles.removeImageText}>✕</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.uploadPlaceholder}>
                {/* <Text style={styles.uploadIcon}>📷</Text> */}
                <Text style={styles.uploadText}>Tap to add event image</Text>
                <Text style={styles.uploadSubtext}>JPG, PNG up to 10MB</Text>
              </View>
            )}
          </TouchableOpacity>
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

  imageUploadContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#e0e0e0",
    borderStyle: "dashed",
    minHeight: 120,
    justifyContent: "center",
    alignItems: "center",
    elevation: 1,
  },

  uploadPlaceholder: {
    alignItems: "center",
    paddingVertical: 20,
  },

  uploadIcon: {
    fontSize: 40,
    marginBottom: 8,
  },

  uploadText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#007AFF",
    marginBottom: 4,
  },

  uploadSubtext: {
    fontSize: 12,
    color: "#999",
  },

  imagePreviewContainer: {
    width: "100%",
    height: 200,
    position: "relative",
  },

  imagePreview: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },

  removeImageButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  removeImageText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  dateInput: {
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    elevation: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  dateText: {
    fontSize: 14,
    color: "#000",
    flex: 1,
  },

  dateIcon: {
    fontSize: 16,
    color: "#007AFF",
  },
});

export default CreateEventScreen;