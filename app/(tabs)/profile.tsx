import { useEffect, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { logout, updateProfile } from "../../features/auth/authSlice";
import type { RootState } from "../../store/store";

export default function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");

  useEffect(() => {
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
  }, [user?.name, user?.email]);

  if (!user) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Belum login.</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "800" }}>Profile</Text>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 6 }}>
        <Text style={{ opacity: 0.7 }}>Role</Text>
        <Text style={{ fontWeight: "800" }}>{user.role}</Text>
      </View>

      <View style={{ gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>Nama</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          style={{ borderWidth: 1, borderRadius: 12, padding: 12 }}
        />
      </View>

      <View style={{ gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          style={{ borderWidth: 1, borderRadius: 12, padding: 12 }}
        />
      </View>

      <Pressable
        onPress={() => dispatch(updateProfile({ name, email }))}
        style={{
          padding: 14,
          borderRadius: 14,
          borderWidth: 1,
          alignItems: "center",
        }}
      >
        <Text style={{ fontWeight: "800" }}>Save</Text>
      </Pressable>

      <Pressable
        onPress={() => dispatch(logout())}
        style={{
          padding: 14,
          borderRadius: 14,
          borderWidth: 1,
          alignItems: "center",
          opacity: 0.85,
        }}
      >
        <Text style={{ fontWeight: "800" }}>Logout</Text>
      </Pressable>
    </View>
  );
}
