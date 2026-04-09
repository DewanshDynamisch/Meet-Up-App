import React from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { EventProvider } from "./src/context/EventContext";

const App = () => {
  return (
    <EventProvider>
      <AppNavigator />
    </EventProvider>
  );
};

export default App;