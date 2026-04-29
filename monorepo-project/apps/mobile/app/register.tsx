import { View, Text, Pressable, TextInput, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Mail, Lock, UserPlus, Loader2 } from "lucide-react-native";
import { useAuthStore } from "@/stores/auth";
import { registerSchema } from "@repo/shared/validators";

export default function RegisterPage() {
  const router = useRouter();
  const { signUp } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const result = registerSchema.safeParse({ email, password, confirmPassword });
    if (!result.success) {
      Alert.alert("错误", result.error.issues[0].message);
      return;
    }

    setLoading(true);
    try {
      await signUp(result.data.email, result.data.password);
      router.replace("/(tabs)/home");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "注册失败";
      Alert.alert("注册失败", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <View className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
        <UserPlus size={28} color="#FAFAFA" />
      </View>
      <Text className="mb-1 text-2xl font-bold text-foreground">注册</Text>
      <Text className="mb-8 text-sm text-muted-foreground">创建一个新账号</Text>

      <View className="mb-4 w-full">
        <View className="flex-row items-center rounded-lg border border-input bg-background px-3">
          <Mail size={18} color="#A1A1AA" />
          <TextInput
            className="ml-2 flex-1 py-3 text-sm text-foreground"
            placeholder="your@email.com"
            placeholderTextColor="#A1A1AA"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
      </View>

      <View className="mb-4 w-full">
        <View className="flex-row items-center rounded-lg border border-input bg-background px-3">
          <Lock size={18} color="#A1A1AA" />
          <TextInput
            className="ml-2 flex-1 py-3 text-sm text-foreground"
            placeholder="至少 6 位"
            placeholderTextColor="#A1A1AA"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
      </View>

      <View className="mb-6 w-full">
        <View className="flex-row items-center rounded-lg border border-input bg-background px-3">
          <Lock size={18} color="#A1A1AA" />
          <TextInput
            className="ml-2 flex-1 py-3 text-sm text-foreground"
            placeholder="再次输入密码"
            placeholderTextColor="#A1A1AA"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </View>
      </View>

      <Pressable
        onPress={handleRegister}
        disabled={loading}
        className="mb-4 w-full items-center rounded-lg bg-primary py-3.5"
      >
        {loading ? (
          <Loader2 size={20} color="#FAFAFA" />
        ) : (
          <Text className="text-sm font-semibold text-primary-foreground">注册</Text>
        )}
      </Pressable>

      <Pressable onPress={() => router.push("/login")}>
        <Text className="text-sm text-muted-foreground">
          已有账号？<Text className="text-primary">立即登录</Text>
        </Text>
      </Pressable>
    </View>
  );
}
