import { View, Text, FlatList, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

export default function OrderDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useSelector((s: RootState) =>
    s.orders.items.find((o) => o.id === id),
  );

  if (!order) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Order tidak ditemukan.</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Order Detail</Text>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 }}>
        <Text style={{ fontWeight: "800" }}>{order.id}</Text>
        <Text>Status: {order.status}</Text>
        <Text>Metode: {order.paymentMethod ?? "-"}</Text>
        <Text>
          Tanggal: {new Date(order.createdAt).toLocaleString("id-ID")}
        </Text>
      </View>

      <Text style={{ fontWeight: "800" }}>Items</Text>

      <FlatList
        data={order.items}
        keyExtractor={(i) => i.productId}
        contentContainerStyle={{ gap: 10 }}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              borderRadius: 12,
              padding: 12,
              flexDirection: "row",
              gap: 12,
              alignItems: "center",
            }}
          >
            {/* ✅ image snapshot */}
            <Image
              source={{ uri: item.image }}
              style={{
                width: 64,
                height: 64,
                borderRadius: 8,
                backgroundColor: "#eee",
              }}
            />

            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "700" }}>{item.name}</Text>
              <Text>
                Rp {item.price.toLocaleString("id-ID")} x {item.qty}
              </Text>
            </View>
          </View>
        )}
      />

      <View style={{ borderTopWidth: 1, paddingTop: 12, gap: 6 }}>
        <Text>Subtotal: Rp {order.subtotal.toLocaleString("id-ID")}</Text>
        <Text>Fee: Rp {order.fee.toLocaleString("id-ID")}</Text>
        <Text style={{ fontWeight: "900" }}>
          Total: Rp {order.total.toLocaleString("id-ID")}
        </Text>
      </View>
    </View>
  );
}
