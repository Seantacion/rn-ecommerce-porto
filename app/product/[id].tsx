import { RootState } from "@/store/store";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, Image, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useDispatch();

  // ✅ ambil dari Redux catalog
  const product = useSelector((s: RootState) =>
    s.catalog.items.find((p) => p.id === id),
  );

  if (!product) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Produk tidak ditemukan.</Text>
      </View>
    );
  }

  const onAdd = () => {
    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      }),
    );

    router.push("/(tabs)/cart");
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      {!!product.image && (
        <Image
          source={{ uri: product.image }}
          style={{ width: "100%", height: 260, borderRadius: 16 }}
        />
      )}

      <Text style={{ fontSize: 22, fontWeight: "800" }}>{product.name}</Text>
      <Text style={{ fontSize: 16, opacity: 0.8 }}>
        Rp {product.price.toLocaleString("id-ID")}
      </Text>

      {!!product.description && (
        <Text style={{ lineHeight: 20 }}>{product.description}</Text>
      )}

      <Button title="Add to Cart" onPress={onAdd} />
    </View>
  );
}
