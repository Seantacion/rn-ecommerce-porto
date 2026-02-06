import { useRouter } from "expo-router";
import { Button, FlatList, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
    changeQty,
    removeFromCart,
    selectCartSubtotal,
    selectCartTotal,
} from "../../features/cart/cartSlice";
import { RootState } from "../../store/store";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s: RootState) => s.cart.items);
  const subtotal = useSelector(selectCartSubtotal);
  const total = useSelector(selectCartTotal);
  const router = useRouter();

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Cart</Text>

      <FlatList
        data={items}
        keyExtractor={(i) => i.productId}
        contentContainerStyle={{ gap: 10 }}
        renderItem={({ item }) => (
          <View
            style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}
          >
            <Text style={{ fontWeight: "700" }}>{item.name}</Text>
            <Text>
              Rp {item.price.toLocaleString("id-ID")} x {item.qty}
            </Text>

            <View style={{ flexDirection: "row", gap: 8 }}>
              <Button
                title="-"
                onPress={() =>
                  dispatch(
                    changeQty({ productId: item.productId, qty: item.qty - 1 }),
                  )
                }
              />
              <Button
                title="+"
                onPress={() =>
                  dispatch(
                    changeQty({ productId: item.productId, qty: item.qty + 1 }),
                  )
                }
              />
              <Button
                title="Remove"
                onPress={() =>
                  dispatch(removeFromCart({ productId: item.productId }))
                }
              />
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ opacity: 0.7 }}>Cart masih kosong 😄</Text>
        }
      />

      <View style={{ borderTopWidth: 1, paddingTop: 12, gap: 6 }}>
        <Text>Subtotal: Rp {subtotal.toLocaleString("id-ID")}</Text>
        <Text style={{ fontWeight: "800" }}>
          Total: Rp {total.toLocaleString("id-ID")}
        </Text>
      </View>
      <Button
        title="Checkout"
        onPress={() => router.push("../checkout")}
        disabled={items.length === 0}
      />
    </View>
  );
}
