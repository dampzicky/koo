import { View, Text, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useAuthStore } from "@/stores/auth";
import { LogOut, User, Mail } from "lucide-react-native";
import { getInitial } from "@repo/shared/utils";

export default function ProfilePage() {
  const router = useRouter();
  const { user, signOut } = useAuthStore();

  const handleLogout = async () => {
    Alert.alert("退出登录", "确定要退出登录吗？", [
      { text: "取消", style: "cancel" },
      {
        text: "确定",
        style: "destructive",
        onPress: async () => {
          await signOut();
          router.replace("/login");
        },
      },
    ]);
  };

  const userEmail = user?.email || "";
  const userName = userEmail.split("@")[0] || "用户";

  return (
    <View className="flex-1 bg-gray-50">
      {/* 用户信息卡片 */}
      <View className="bg-white px-5 pb-6 pt-12">
        <View className="flex-row items-center gap-4">
          <View className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Text className="text-2xl font-bold text-primary">
              {getInitial(userName)}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-lg font-semibold text-foreground">{userName}</Text>
            <View className="mt-1 flex-row items-center gap-1">
              <Mail size={14} color="#A1A1AA" />
              <Text className="text-sm text-muted-foreground">{userEmail}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 菜单项 */}
      <View className="mt-4 px-5">
        <View className="overflow-hidden rounded-xl bg-white shadow-sm">
          <Pressable className="flex-row items-center gap-3 border-b border-gray-100 px-4 py-4">
            <User size={20} color="#18181B" />
            <Text className="flex-1 text-sm text-foreground">编辑资料</Text>
          </Pressable>
          <Pressable
            onPress={handleLogout}
            className="flex-row items-center gap-3 px-4 py-4"
          >
            <LogOut size={20} color="#EF4444" />
            <Text className="flex-1 text-sm text-red-500">退出登录</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
