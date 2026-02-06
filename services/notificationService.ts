import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

export async function setupLocalNotifications() {
  if (Platform.OS === "ios") {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== "granted") await Notifications.requestPermissionsAsync();
  } else {
    // Android 13+ butuh permission juga, tapi requestPermissionsAsync aman kok.
    await Notifications.requestPermissionsAsync();
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

export async function notifyOrderSuccess(orderId: string, total: number) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Order berhasil ✅",
      body: `Order ${orderId} sukses. Total Rp ${total.toLocaleString("id-ID")}`,
    },
    trigger: null,
  });
}
