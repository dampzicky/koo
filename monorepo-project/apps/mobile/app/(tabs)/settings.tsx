import { View, Text, Switch } from "react-native";
import { useState } from "react";
import { Bell, Moon, Globe, Shield, Info } from "lucide-react-native";
import { APP_CONFIG } from "@repo/shared/constants";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View className="flex-1 bg-gray-50">
      <View className="bg-white px-5 pb-4 pt-12">
        <Text className="text-xl font-bold text-foreground">设置</Text>
        <Text className="mt-1 text-sm text-muted-foreground">
          {APP_CONFIG.name} v{APP_CONFIG.version}
        </Text>
      </View>

      <View className="mt-4 px-5">
        <View className="overflow-hidden rounded-xl bg-white shadow-sm">
          {/* 通知 */}
          <View className="flex-row items-center justify-between border-b border-gray-100 px-4 py-4">
            <View className="flex-row items-center gap-3">
              <Bell size={20} color="#18181B" />
              <Text className="text-sm text-foreground">推送通知</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: "#E4E4E7", true: "#18181B" }}
            />
          </View>

          {/* 深色模式 */}
          <View className="flex-row items-center justify-between border-b border-gray-100 px-4 py-4">
            <View className="flex-row items-center gap-3">
              <Moon size={20} color="#18181B" />
              <Text className="text-sm text-foreground">深色模式</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: "#E4E4E7", true: "#18181B" }}
            />
          </View>

          {/* 语言 */}
          <View className="flex-row items-center justify-between border-b border-gray-100 px-4 py-4">
            <View className="flex-row items-center gap-3">
              <Globe size={20} color="#18181B" />
              <Text className="text-sm text-foreground">语言</Text>
            </View>
            <Text className="text-sm text-muted-foreground">简体中文</Text>
          </View>

          {/* 隐私 */}
          <View className="flex-row items-center justify-between border-b border-gray-100 px-4 py-4">
            <View className="flex-row items-center gap-3">
              <Shield size={20} color="#18181B" />
              <Text className="text-sm text-foreground">隐私政策</Text>
            </View>
          </View>

          {/* 关于 */}
          <View className="flex-row items-center justify-between px-4 py-4">
            <View className="flex-row items-center gap-3">
              <Info size={20} color="#18181B" />
              <Text className="text-sm text-foreground">关于</Text>
            </View>
            <Text className="text-sm text-muted-foreground">v{APP_CONFIG.version}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
