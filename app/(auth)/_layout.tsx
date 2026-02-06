import { Stack, Redirect } from "expo-router";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";

export default function AuthLayout() {
    const isLoggedIn = useSelector((s: RootState) => s.auth.isLoggedIn);
    if (isLoggedIn) return <Redirect href="/(tabs)" />;

    return <Stack />;
}
