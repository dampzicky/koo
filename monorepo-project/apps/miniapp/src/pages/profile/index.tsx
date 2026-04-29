import { View, Text } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { getInitial } from "@repo/shared/utils";
import "./index.scss";

export default function ProfilePage() {
  const handleLogout = () => {
    Taro.showModal({
      title: "退出登录",
      content: "确定要退出登录吗？",
      success: (res) => {
        if (res.confirm) {
          Taro.redirectTo({ url: "/pages/login/index" });
        }
      },
    });
  };

  return (
    <View className="container">
      {/* 用户信息 */}
      <View className="card">
        <View style={{ flexDirection: "row", alignItems: "center", gap: "24px" }}>
          <View className="user-avatar">
            <Text>U</Text>
          </View>
          <View>
            <Text style={{ fontSize: "36px", fontWeight: "bold", color: "#18181b" }}>
              用户
            </Text>
            <Text style={{ fontSize: "26px", color: "#a1a1aa", marginTop: "8px" }}>
              user@example.com
            </Text>
          </View>
        </View>
      </View>

      {/* 菜单 */}
      <View className="card" style={{ padding: 0 }}>
        <View className="menu-item">
          <Text className="menu-text">编辑资料</Text>
          <Text style={{ color: "#a1a1aa", fontSize: "28px" }}>›</Text>
        </View>
        <View className="menu-item" onClick={handleLogout}>
          <Text className="menu-text-danger">退出登录</Text>
          <Text style={{ color: "#a1a1aa", fontSize: "28px" }}>›</Text>
        </View>
      </View>
    </View>
  );
}
