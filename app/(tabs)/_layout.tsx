import { Redirect, Tabs } from "expo-router";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

export default function TabsLayout() {
  const { isLoggedIn, user } = useSelector((s: RootState) => s.auth);
  if (!isLoggedIn) return <Redirect href="/(auth)/login" />;

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Shop" }} />
      <Tabs.Screen name="cart" options={{ title: "Cart" }} />
      <Tabs.Screen name="orders" options={{ title: "Orders" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />

      {/* ✅ conditional tetap boleh, asal hasilnya Tabs.Screen */}
      {user?.role === "admin" ? (
        <Tabs.Screen name="admin" options={{ title: "Admin" }} />
      ) : null}
    </Tabs>
  );
}
