import { View, Text, ActivityIndicator } from "react-native";
import { useAuthStore } from "@/stores/auth";
import { useEffect } from "react";
import { Slot } from "expo-router";

export default function AuthLayout() {
  const { initialized, isLoading, initialize } = useAuthStore();

  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  if (!initialized || isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#18181B" />
        <Text className="mt-4 text-sm text-muted-foreground">加载中...</Text>
      </View>
    );
  }

  return <Slot />;
}
