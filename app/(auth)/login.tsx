import { Button, Text, TextInput, View } from "react-native";
import { useDispatch } from "react-redux";
import { loginDummy, registerDummy } from "../../features/auth/authSlice";

export default function Login() {
  const dispatch = useDispatch();
  console.log("HELLO FROM RN");

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Login</Text>
      <TextInput placeholder="Email" style={{ borderWidth: 1, padding: 12 }} />
      <TextInput
        placeholder="Password"
        secureTextEntry
        style={{ borderWidth: 1, padding: 12 }}
      />
      <Button
        title="Login Dummy"
        onPress={() =>
          dispatch(loginDummy({ email: "user@mail.com", password: "123" }))
        }
      />
      <Button
        title="Register Dummy"
        onPress={() =>
          dispatch(
            registerDummy({
              email: "admin@mail.com",
              password: "123",
              name: "admin",
            }),
          )
        }
      />
    </View>
  );
}
