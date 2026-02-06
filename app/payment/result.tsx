import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function PaymentResult() {
  const { status } = useLocalSearchParams<{ status: string }>();
  const router = useRouter();

  const isPaid = status === "PAID";

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "900" }}>
        {isPaid ? "Pembayaran Berhasil ✅" : "Pembayaran Gagal ❌"}
      </Text>

      <Text style={{ opacity: 0.8 }}>Status: {status}</Text>

      <Button
        title="Lihat Orders"
        onPress={() => router.replace("/(tabs)/orders")}
      />
      <Button
        title="Kembali Belanja"
        onPress={() => router.replace("/(tabs)")}
      />
    </View>
  );
}
