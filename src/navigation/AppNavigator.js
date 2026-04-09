import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import TabNavigator from "./TabNavigator";
import EventDetailsScreen from "../screens/EventDetailsScreen";
import CreateEventScreen from "../screens/CreateEventScreen";

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
        />

        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
        />

        <Stack.Screen 
          name="HomeTabs" 
          component={TabNavigator} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="EventDetails" 
          component={EventDetailsScreen} 
        />

        <Stack.Screen 
          name="CreateEvent" 
          component={CreateEventScreen} 
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;