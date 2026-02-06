import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
    Alert,
    FlatList,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import {
    addProduct,
    deleteProduct,
    Product,
    updateProduct,
} from "@/features/catalog/catalogSlice";
import type { AppDispatch, RootState } from "@/store/store";

function genId() {
  return Math.random().toString(36).slice(2, 10);
}

export default function AdminScreen() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector((s: RootState) => s.auth.user);
  const products = useSelector((s: RootState) => s.catalog.items);

  const isLoggedIn = !!user;
  const isAdmin = (user?.email ?? "").toLowerCase().includes("admin");

  // prevent UI render when we're about to redirect
  const [blocking, setBlocking] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      setBlocking(true);
      router.replace("/(tabs)/profile");
      return;
    }
    if (!isAdmin) {
      setBlocking(true);
      router.replace("/(tabs)");
      return;
    }
    setBlocking(false);
  }, [isLoggedIn, isAdmin, router]);

  // --- form state
  const [mode, setMode] = useState<"add" | "edit" | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const editingProduct = useMemo(() => {
    if (!editingId) return null;
    return products.find((p) => p.id === editingId) ?? null;
  }, [editingId, products]);

  const openAdd = () => {
    setMode("add");
    setEditingId(null);
    setName("");
    setPrice("");
    setImage("");
    setCategory("");
    setDescription("");
  };

  const openEdit = (p: Product) => {
    setMode("edit");
    setEditingId(p.id);
    setName(p.name ?? "");
    setPrice(String(p.price ?? ""));
    setImage(p.image ?? "");
    setCategory(p.category ?? "");
    setDescription(p.description ?? "");
  };

  const closeForm = () => {
    setMode(null);
    setEditingId(null);
    setName("");
    setPrice("");
    setImage("");
    setCategory("");
    setDescription("");
  };

  const validate = () => {
    const cleanName = name.trim();
    const cleanPrice = Number(price);

    if (!cleanName) {
      Alert.alert("Validasi", "Nama produk wajib diisi.");
      return null;
    }
    if (!Number.isFinite(cleanPrice) || cleanPrice <= 0) {
      Alert.alert("Validasi", "Harga harus angka dan > 0.");
      return null;
    }

    return { cleanName, cleanPrice };
  };

  const onSave = () => {
    const res = validate();
    if (!res) return;

    const { cleanName, cleanPrice } = res;

    if (mode === "add") {
      dispatch(
        addProduct({
          id: genId(),
          name: cleanName,
          price: cleanPrice,
          image: image.trim() || undefined, // ✅ boleh kosong, slice yang normalize
          category: category.trim() || undefined,
          description: description.trim() || undefined,
        }),
      );
      closeForm();
      return;
    }

    if (mode === "edit" && editingProduct) {
      dispatch(
        updateProduct({
          id: editingProduct.id,
          name: cleanName,
          price: cleanPrice,
          image: image.trim(), // ✅ string (boleh kosong), slice yang handle fallback
          category: category.trim(),
          description: description.trim(),
        }),
      );
      closeForm();
    }
  };

  const onDelete = (id: string) => {
    Alert.alert("Hapus produk?", "Produk akan dihapus dari catalog.", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () => dispatch(deleteProduct(id)),
      },
    ]);
  };

  if (blocking) return null;

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Admin - Produk</Text>

      <TouchableOpacity
        onPress={openAdd}
        style={{
          paddingVertical: 10,
          paddingHorizontal: 12,
          borderRadius: 12,
          borderWidth: 1,
          alignSelf: "flex-start",
        }}
      >
        <Text style={{ fontWeight: "800" }}>+ Add Product</Text>
      </TouchableOpacity>

      {mode && (
        <View
          style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 10 }}
        >
          <Text style={{ fontWeight: "800" }}>
            {mode === "add" ? "Tambah Produk" : "Edit Produk"}
          </Text>

          <TextInput
            placeholder="Nama"
            value={name}
            onChangeText={setName}
            style={{ borderWidth: 1, padding: 10, borderRadius: 10 }}
          />

          <TextInput
            placeholder="Harga (angka)"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
            style={{ borderWidth: 1, padding: 10, borderRadius: 10 }}
          />

          <TextInput
            placeholder="Image URL (opsional)"
            value={image}
            onChangeText={setImage}
            style={{ borderWidth: 1, padding: 10, borderRadius: 10 }}
          />

          <TextInput
            placeholder="Category (opsional)"
            value={category}
            onChangeText={setCategory}
            style={{ borderWidth: 1, padding: 10, borderRadius: 10 }}
          />

          <TextInput
            placeholder="Description (opsional)"
            value={description}
            onChangeText={setDescription}
            style={{ borderWidth: 1, padding: 10, borderRadius: 10 }}
          />

          <View style={{ flexDirection: "row", gap: 10 }}>
            <TouchableOpacity
              onPress={onSave}
              style={{ padding: 12, borderRadius: 12, borderWidth: 1 }}
            >
              <Text style={{ fontWeight: "800" }}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={closeForm}
              style={{ padding: 12, borderRadius: 12, borderWidth: 1 }}
            >
              <Text>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 10, paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View
            style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 }}
          >
            <Text style={{ fontWeight: "800" }}>{item.name}</Text>
            <Text>Rp {Number(item.price).toLocaleString("id-ID")}</Text>

            <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
              <TouchableOpacity
                onPress={() => openEdit(item)}
                style={{ padding: 10, borderRadius: 10, borderWidth: 1 }}
              >
                <Text>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => onDelete(item.id)}
                style={{ padding: 10, borderRadius: 10, borderWidth: 1 }}
              >
                <Text>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
