import { Redirect, Tabs } from "expo-router";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

export default function TabsLayout() {
  const { isLoggedIn, user } = useSelector((s: RootState) => s.auth);
  if (!isLoggedIn) return <Redirect href="/(auth)/login" />;

  const isAdmin = user?.role === "admin";

  return (
    <Tabs>
      {/* === MAIN TABS === */}
      <Tabs.Screen name="index" options={{ title: "Shop" }} />
      <Tabs.Screen name="cart" options={{ title: "Cart" }} />
      <Tabs.Screen name="orders" options={{ title: "Orders" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />

      {/* === ADMIN TAB === */}
      {isAdmin ? (
        <Tabs.Screen name="admin" options={{ title: "Admin" }} />
      ) : null}

      {/* === HIDDEN ROUTES (NOT TABS) === */}
      <Tabs.Screen name="catalog" options={{ href: null }} />
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}
