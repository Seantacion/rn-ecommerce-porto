import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Text, TextInput, View } from "react-native";
import { useSelector } from "react-redux";

import { RootState } from "@/store/store";
import ProductCard from "../../components/productCard";

export default function Shop() {
  const router = useRouter();
  const [q, setQ] = useState("");

  // ✅ ambil dari Redux (single source of truth)
  const products = useSelector((s: RootState) => s.catalog.items);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return products;
    return products.filter((p) => p.name.toLowerCase().includes(query));
  }, [q, products]);

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Catalog</Text>

      <TextInput
        placeholder="Search produk..."
        value={q}
        onChangeText={setQ}
        style={{
          borderWidth: 1,
          padding: 12,
          borderRadius: 12,
        }}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <ProductCard
            title={item.name}
            price={item.price}
            image={item.image}
            onPress={() => router.push(`/product/${item.id}`)}
          />
        )}
      />
    </View>
  );
}
