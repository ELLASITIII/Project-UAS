import { View, ActivityIndicator } from "react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const checkLogin = async () => {
      const isLogin = await AsyncStorage.getItem("isLogin");

      if (isLogin === "true") {
        router.replace("/dashboard");
      } else {
        router.replace("/login");
      }
    };

    checkLogin();
  }, []);

  // loading screen (WAJAR & BENAR)
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#AD1457" />
    </View>
  );
}
