import { useRouter } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

export default function Orders() {
  const router = useRouter();
  const { user } = useSelector((s: RootState) => s.auth);
  const orders = useSelector((s: RootState) =>
    s.orders.items.filter((o) => o.userId === user?.id),
  );

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Orders</Text>

      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={{ gap: 10, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({ pathname: "/order/[id]", params: { id: item.id } })
            }
            style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 }}
          >
            <Text style={{ fontWeight: "800" }}>{item.id}</Text>
            <Text>Status: {item.status}</Text>
            <Text>Total: Rp {item.total.toLocaleString("id-ID")}</Text>
            <Text style={{ opacity: 0.7 }}>
              {new Date(item.createdAt).toLocaleString("id-ID")}
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={{ opacity: 0.6 }}>Belum ada order 😄</Text>
        }
      />
    </View>
  );
}
