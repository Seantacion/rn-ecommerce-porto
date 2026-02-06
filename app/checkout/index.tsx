import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, Button, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import {
  clearCart,
  selectCartSubtotal,
  selectCartTotal,
  selectDummyFee,
} from "../../features/cart/cartSlice";
import { createOrder } from "../../features/orders/orderSlice";
import { notifyOrderSuccess } from "../../services/notificationService";
import type { RootState } from "../../store/store"; // ⚠️ sesuaikan kalau payment di folder beda

function genOrderId() {
  return `ord-${Date.now()}`;
}

export default function Payment() {
  const router = useRouter();
  const dispatch = useDispatch();

  const user = useSelector((s: RootState) => s.auth.user);
  const cartItems = useSelector((s: RootState) => s.cart.items);

  const subtotal = useSelector(selectCartSubtotal);
  const fee = useSelector(selectDummyFee);
  const total = useSelector(selectCartTotal);

  const [method, setMethod] = useState<"VA" | "QRIS" | "CARD">("VA");
  const [force, setForce] = useState<"success" | "fail">("success");

  const canPay = cartItems.length > 0;

  const orderId = useMemo(() => genOrderId(), []);

  const pay = async () => {
    if (!user) {
      Alert.alert("Auth", "User belum login.");
      router.replace("/(auth)/login");
      return;
    }
    if (!canPay) {
      Alert.alert("Cart kosong", "Tambahkan produk dulu.");
      return;
    }

    if (force === "fail") {
      dispatch(
        createOrder({
          id: orderId,
          userId: user.id ?? user.email ?? "user", // ✅ fallback
          cartItems,
          subtotal,
          fee,
          total,
          status: "FAILED",
          paymentMethod: method,
        }),
      );

      Alert.alert("Payment Failed ❌", "Simulasi: pembayaran gagal.");
      router.replace("/(tabs)/orders");
      return;
    }

    // ✅ SUCCESS
    dispatch(
      createOrder({
        id: orderId,
        userId: user.id ?? user.email ?? "user",
        cartItems,
        subtotal,
        fee,
        total,
        status: "PAID",
        paymentMethod: method,
      }),
    );

    dispatch(clearCart());

    // notif local (best effort)
    try {
      await notifyOrderSuccess(orderId, total);
    } catch {}

    Alert.alert("Payment Success ✅", "Order berhasil dibuat!");
    router.replace("/(tabs)/orders");
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>
        Payment (Simulasi)
      </Text>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 }}>
        <Text style={{ fontWeight: "800" }}>Metode Pembayaran</Text>

        <View style={{ flexDirection: "row", gap: 8 }}>
          <Button title="VA" onPress={() => setMethod("VA")} />
          <Button title="QRIS" onPress={() => setMethod("QRIS")} />
          <Button title="CARD" onPress={() => setMethod("CARD")} />
        </View>

        <Text style={{ opacity: 0.8 }}>Selected: {method}</Text>
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 }}>
        <Text style={{ fontWeight: "800" }}>Force Result</Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Button title="Success" onPress={() => setForce("success")} />
          <Button title="Fail" onPress={() => setForce("fail")} />
        </View>
        <Text style={{ opacity: 0.8 }}>Selected: {force}</Text>
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 }}>
        <Text>Items: {cartItems.length}</Text>
        <Text>Subtotal: Rp {subtotal.toLocaleString("id-ID")}</Text>
        <Text>Fee: Rp {fee.toLocaleString("id-ID")}</Text>
        <Text style={{ fontWeight: "800" }}>
          Total: Rp {total.toLocaleString("id-ID")}
        </Text>
      </View>

      <Button title="Pay Now" onPress={pay} disabled={!canPay} />

      {!canPay && (
        <Text style={{ opacity: 0.6 }}>Cart masih kosong bro 😄</Text>
      )}
    </View>
  );
}
