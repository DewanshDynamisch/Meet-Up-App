import React, { useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { EventContext } from "../context/EventContext";

const LoginScreen = ({ navigation }) => {
  const { login } = useContext(EventContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      return Alert.alert("Error", "Email and password are required");
    }
    const result = await login(email.trim(), password.trim());
    // if (result.success) {
    //   navigation.reset({ index: 0, routes: [{ name: "HomeTabs" }] });
    // } else {
    //   Alert.alert("Login failed", result.error);
    // }
    if(result.success){
     
    } else {
      Alert.alert("Login failed", result.error);    

    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>MeetUp</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.registerText}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
    backgroundColor: "#e7e1ac"
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center"
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15
  },

  loginButton: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10
  },

  loginText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },

  registerText: {
    marginTop: 20,
    textAlign: "center",
    color: "#007BFF"
  }

});

export default LoginScreen;