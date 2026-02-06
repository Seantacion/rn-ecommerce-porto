import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";
import { useSelector } from "react-redux";
import {
    selectCartSubtotal,
    selectCartTotal,
    selectDummyFee,
} from "../../features/cart/cartSlice";
import type { RootState } from "../../store/store";

export default function Checkout() {
  const router = useRouter();
  const items = useSelector((s: RootState) => s.cart.items);
  const subtotal = useSelector(selectCartSubtotal);
  const fee = useSelector(selectDummyFee);
  const total = useSelector(selectCartTotal);

  const canCheckout = items.length > 0;

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Checkout</Text>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>Order Summary</Text>
        <Text>Items: {items.length}</Text>
        <Text>Subtotal: Rp {subtotal.toLocaleString("id-ID")}</Text>
        <Text>Fee (dummy): Rp {fee.toLocaleString("id-ID")}</Text>
        <Text style={{ fontWeight: "800" }}>
          Total: Rp {total.toLocaleString("id-ID")}
        </Text>
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>Alamat (dummy)</Text>
        <Text>Maulana, Jl. Contoh No. 123</Text>
        <Text>Surabaya, Indonesia</Text>
      </View>

      <Button
        title="Lanjut ke Pembayaran"
        disabled={!canCheckout}
        onPress={() => router.push("../payment")}
      />

      {!canCheckout && (
        <Text style={{ opacity: 0.6 }}>Cart masih kosong bro 😄</Text>
      )}
    </View>
  );
}
