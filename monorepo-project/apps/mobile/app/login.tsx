import { View, Text, Pressable, TextInput, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Mail, Lock, LogIn, Loader2 } from "lucide-react-native";
import { useAuthStore } from "@/stores/auth";
import { loginSchema } from "@repo/shared/validators";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    // 使用共享的 Zod Schema 校验
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      Alert.alert("错误", result.error.issues[0].message);
      return;
    }

    setLoading(true);
    try {
      await signIn(result.data.email, result.data.password);
      router.replace("/(tabs)/home");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "登录失败";
      Alert.alert("登录失败", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      {/* Logo */}
      <View className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
        <LogIn size={28} color="#FAFAFA" />
      </View>
      <Text className="mb-1 text-2xl font-bold text-foreground">登录</Text>
      <Text className="mb-8 text-sm text-muted-foreground">
        输入你的账号信息登录系统
      </Text>

      {/* 邮箱输入 */}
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

      {/* 密码输入 */}
      <View className="mb-6 w-full">
        <View className="flex-row items-center rounded-lg border border-input bg-background px-3">
          <Lock size={18} color="#A1A1AA" />
          <TextInput
            className="ml-2 flex-1 py-3 text-sm text-foreground"
            placeholder="输入密码"
            placeholderTextColor="#A1A1AA"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
      </View>

      {/* 登录按钮 */}
      <Pressable
        onPress={handleLogin}
        disabled={loading}
        className="mb-4 w-full items-center rounded-lg bg-primary py-3.5"
      >
        {loading ? (
          <Loader2 size={20} color="#FAFAFA" />
        ) : (
          <Text className="text-sm font-semibold text-primary-foreground">登录</Text>
        )}
      </Pressable>

      {/* 注册链接 */}
      <Pressable onPress={() => router.push("/register")}>
        <Text className="text-sm text-muted-foreground">
          还没有账号？<Text className="text-primary">立即注册</Text>
        </Text>
      </Pressable>
    </View>
  );
}
