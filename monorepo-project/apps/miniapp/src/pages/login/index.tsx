import { View, Text, Input } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useState } from "react";
import { loginSchema } from "@repo/shared/validators";
import "./index.scss";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      Taro.showToast({ title: result.error.issues[0].message, icon: "none" });
      return;
    }

    Taro.showToast({ title: "登录功能需配置 Supabase", icon: "none" });
  };

  return (
    <View className="container">
      <View style={{ alignItems: "center", marginTop: "120px" }}>
        <View
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "24px",
            backgroundColor: "#18181b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "32px",
          }}
        >
          <Text style={{ color: "#fafafa", fontSize: "48px" }}>F</Text>
        </View>
        <Text className="title">登录</Text>
        <Text className="subtitle">输入你的账号信息登录系统</Text>
      </View>

      <View style={{ marginTop: "64px" }}>
        <View className="input-wrapper">
          <Text style={{ color: "#a1a1aa", fontSize: "28px" }}>邮箱</Text>
          <Input
            className="input"
            placeholder="your@email.com"
            value={email}
            onInput={(e) => setEmail(e.detail.value)}
          />
        </View>

        <View className="input-wrapper">
          <Text style={{ color: "#a1a1aa", fontSize: "28px" }}>密码</Text>
          <Input
            className="input"
            placeholder="输入密码"
            password
            value={password}
            onInput={(e) => setPassword(e.detail.value)}
          />
        </View>

        <View className="btn-primary" onClick={handleLogin}>
          <Text style={{ color: "#fafafa", fontSize: "30px", fontWeight: "600" }}>
            登录
          </Text>
        </View>
      </View>
    </View>
  );
}
