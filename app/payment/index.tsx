import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import {
  clearCart,
  selectCartSubtotal,
  selectCartTotal,
  selectDummyFee,
} from "../../features/cart/cartSlice";
import { createOrder } from "../../features/orders/orderSlice";
import type { RootState } from "../../store/store";
import { notifyOrderSuccess } from "@/services/notificationService";

const METHODS = ["VA BCA", "E-Wallet", "COD"] as const;

export default function Payment() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { user } = useSelector((s: RootState) => s.auth);
  const cartItems = useSelector((s: RootState) => s.cart.items);

  const subtotal = useSelector(selectCartSubtotal);
  const fee = useSelector(selectDummyFee);
  const total = useSelector(selectCartTotal);

  const [method, setMethod] = useState<(typeof METHODS)[number]>("VA BCA");
  const [forceResult, setForceResult] = useState<"success" | "fail">("success");

  const canPay = cartItems.length > 0 && !!user;

  // const result = useMemo(() => forceResult, [forceResult]);

  const result = forceResult;

  const onPayNow = async () => {
    if (!canPay || !user) return;

    const status = result === "success" ? "PAID" : "FAILED";
    const orderId = `ord-${Date.now()}`;

    dispatch(
      createOrder({
        id: orderId,
        userId: user.id ?? user.email ?? "user", // ✅ fallback biar gak undefined
        cartItems,
        subtotal,
        fee,
        total,
        status,
        paymentMethod: method,
      }),
    );

    if (status === "PAID") {
      dispatch(clearCart());
      try {
        await notifyOrderSuccess(orderId, total);
      } catch {}
    }

    router.replace(`/payment/result?status=${status}`);
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Payment</Text>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>Metode Pembayaran</Text>
        <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
          {METHODS.map((m) => (
            <Pressable
              key={m}
              onPress={() => setMethod(m)}
              style={{
                paddingVertical: 10,
                paddingHorizontal: 12,
                borderRadius: 999,
                borderWidth: 1,
                opacity: method === m ? 1 : 0.6,
              }}
            >
              <Text>{m}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>Simulasi Result</Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Pressable
            onPress={() => setForceResult("success")}
            style={{
              padding: 10,
              borderWidth: 1,
              borderRadius: 10,
              opacity: forceResult === "success" ? 1 : 0.6,
            }}
          >
            <Text>Success</Text>
          </Pressable>
          <Pressable
            onPress={() => setForceResult("fail")}
            style={{
              padding: 10,
              borderWidth: 1,
              borderRadius: 10,
              opacity: forceResult === "fail" ? 1 : 0.6,
            }}
          >
            <Text>Fail</Text>
          </Pressable>
        </View>
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 }}>
        <Text>Subtotal: Rp {subtotal.toLocaleString("id-ID")}</Text>
        <Text>Fee: Rp {fee.toLocaleString("id-ID")}</Text>
        <Text style={{ fontWeight: "800" }}>
          Total: Rp {total.toLocaleString("id-ID")}
        </Text>
      </View>

      <Pressable
        disabled={!canPay}
        onPress={onPayNow}
        style={{
          padding: 14,
          borderRadius: 14,
          borderWidth: 1,
          opacity: canPay ? 1 : 0.4,
          alignItems: "center",
        }}
      >
        <Text style={{ fontWeight: "800" }}>Pay Now</Text>
      </Pressable>

      {!canPay && (
        <Text style={{ opacity: 0.6 }}>Login & isi cart dulu ya 😄</Text>
      )}
    </View>
  );
}
