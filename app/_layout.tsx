import { setupLocalNotifications } from "@/services/notificationService";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { LogBox } from "react-native";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "../store/store";

export default function RootLayout() {
  useEffect(() => {
    // Hide Expo Go SDK53+ push warning/error noise
    LogBox.ignoreLogs([
      "expo-notifications functionality is not fully supported in Expo Go",
      "expo-notifications: Android Push notifications (remote notifications) functionality provided by expo-notifications was removed from Expo Go",
    ]);

    setupLocalNotifications();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Stack screenOptions={{ headerShown: false }} />
      </PersistGate>
    </Provider>
  );
}
