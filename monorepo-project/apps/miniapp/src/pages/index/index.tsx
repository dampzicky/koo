import { View, Text } from "@tarojs/components";
import { APP_CONFIG } from "@repo/shared/constants";
import "./index.scss";

export default function IndexPage() {
  return (
    <View className="container">
      {/* 欢迎区域 */}
      <View className="card">
        <Text className="title">欢迎回来</Text>
        <Text className="subtitle">
          基于 Taro + React + Supabase 的微信小程序
        </Text>
      </View>

      {/* 统计卡片 */}
      <View className="stats-grid">
        <View className="stat-card">
          <Text className="stat-title">总任务</Text>
          <Text className="stat-value">0</Text>
        </View>
        <View className="stat-card">
          <Text className="stat-title">待处理</Text>
          <Text className="stat-value">0</Text>
        </View>
        <View className="stat-card">
          <Text className="stat-title">已完成</Text>
          <Text className="stat-value">0</Text>
        </View>
        <View className="stat-card">
          <Text className="stat-title">框架就绪</Text>
          <Text className="stat-value">✓</Text>
        </View>
      </View>

      {/* 快速开始 */}
      <View className="card">
        <Text style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "24px" }}>
          快速开始
        </Text>
        <View className="step-item">
          <View className="step-number">
            <Text style={{ color: "#fafafa", fontSize: "24px" }}>1</Text>
          </View>
          <View>
            <Text className="step-title">配置 Supabase</Text>
            <Text className="step-desc">在环境变量中填入配置</Text>
          </View>
        </View>
        <View className="step-item">
          <View className="step-number">
            <Text style={{ color: "#fafafa", fontSize: "24px" }}>2</Text>
          </View>
          <View>
            <Text className="step-title">初始化数据库</Text>
            <Text className="step-desc">执行 supabase/schema.sql</Text>
          </View>
        </View>
        <View className="step-item">
          <View className="step-number">
            <Text style={{ color: "#fafafa", fontSize: "24px" }}>3</Text>
          </View>
          <View>
            <Text className="step-title">注册账号</Text>
            <Text className="step-desc">在登录页创建账号</Text>
          </View>
        </View>
      </View>

      {/* 技术栈 */}
      <View className="card">
        <Text style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "24px" }}>
          技术栈
        </Text>
        <View>
          {["Taro 4.x", "React", "TypeScript", "Supabase", "Zod", "pnpm"].map(
            (tech) => (
              <Text key={tech} className="tag">
                {tech}
              </Text>
            )
          )}
        </View>
      </View>
    </View>
  );
}
