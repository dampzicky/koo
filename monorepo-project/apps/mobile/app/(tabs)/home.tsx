import { View, Text, ScrollView, RefreshControl } from "react-native";
import { useState, useCallback } from "react";
import { useAuthStore } from "@/stores/auth";
import { APP_CONFIG, TASK_STATUS } from "@repo/shared/constants";
import { getInitial } from "@repo/shared/utils";
import { ListTodo, Clock, CheckCircle2, Zap } from "lucide-react-native";

export default function HomePage() {
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const stats = [
    { title: "总任务", value: "0", icon: ListTodo, color: "#3B82F6" },
    { title: "待处理", value: "0", icon: Clock, color: "#EAB308" },
    { title: "已完成", value: "0", icon: CheckCircle2, color: "#22C55E" },
    { title: "框架就绪", value: "✓", icon: Zap, color: "#A855F7" },
  ];

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* 欢迎区域 */}
      <View className="bg-white px-5 pb-5 pt-12">
        <Text className="text-2xl font-bold text-foreground">
          欢迎回来，{user?.email?.split("@")[0] || "用户"}
        </Text>
        <Text className="mt-1 text-sm text-muted-foreground">
          这是你的仪表盘，基于 Expo + Supabase 搭建。
        </Text>
      </View>

      {/* 统计卡片 */}
      <View className="mt-4 px-5">
        <View className="flex-row flex-wrap justify-between">
          {stats.map((stat) => (
            <View
              key={stat.title}
              className="mb-3 w-[48%] rounded-xl bg-white p-4 shadow-sm"
            >
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-muted-foreground">{stat.title}</Text>
                <stat.icon size={16} color={stat.color} />
              </View>
              <Text className="mt-2 text-2xl font-bold text-foreground">
                {stat.value}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* 快速开始 */}
      <View className="mt-4 px-5">
        <View className="rounded-xl bg-white p-5 shadow-sm">
          <View className="mb-3 flex-row items-center gap-2">
            <Zap size={18} color="#EAB308" />
            <Text className="text-base font-semibold text-foreground">快速开始</Text>
          </View>
          {[
            { step: 1, title: "配置 Supabase", desc: "在 .env.local 中填入配置" },
            { step: 2, title: "初始化数据库", desc: "执行 supabase/schema.sql" },
            { step: 3, title: "注册账号", desc: "访问注册页面创建账号" },
            { step: 4, title: "开始开发", desc: "在 shared 包中添加业务逻辑" },
          ].map((item) => (
            <View
              key={item.step}
              className="mb-3 flex-row items-start gap-3 rounded-lg border border-gray-100 p-3"
            >
              <View className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                <Text className="text-xs font-bold text-primary-foreground">
                  {item.step}
                </Text>
              </View>
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground">
                  {item.title}
                </Text>
                <Text className="text-xs text-muted-foreground">{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 技术栈 */}
      <View className="mb-8 mt-4 px-5">
        <View className="rounded-xl bg-white p-5 shadow-sm">
          <Text className="mb-3 text-base font-semibold text-foreground">技术栈</Text>
          <View className="flex-row flex-wrap gap-2">
            {[
              "Expo SDK 53",
              "React Native",
              "TypeScript",
              "NativeWind",
              "Lucide",
              "Supabase",
              "Expo Router",
              "Zustand",
              "Zod",
            ].map((tech) => (
              <View
                key={tech}
                className="rounded-full bg-gray-100 px-3 py-1"
              >
                <Text className="text-xs text-muted-foreground">{tech}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
