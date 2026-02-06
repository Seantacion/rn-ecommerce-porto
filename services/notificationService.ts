import * as Notifications from "expo-notifications";

export async function setupLocalNotifications() {
  console.log("setupLocalNotifications called");
  // iOS butuh permission, Android mostly auto
  const { status } = await Notifications.getPermissionsAsync();
  if (status !== "granted") {
    await Notifications.requestPermissionsAsync();
  }

  Notifications.setNotificationHandler({
    handleNotification:
      async (): Promise<Notifications.NotificationBehavior> => ({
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
    trigger: null, // langsung
  });
}
