export default defineAppConfig({
  pages: [
    "pages/index/index",
    "pages/login/index",
    "pages/profile/index",
  ],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#fff",
    navigationBarTitleText: "FullStack Starter",
    navigationBarTextStyle: "black",
  },
  tabBar: {
    color: "#A1A1AA",
    selectedColor: "#18181B",
    backgroundColor: "#ffffff",
    borderStyle: "white",
    list: [
      {
        pagePath: "pages/index/index",
        text: "首页",
        iconPath: "assets/tab/home.png",
        selectedIconPath: "assets/tab/home-active.png",
      },
      {
        pagePath: "pages/profile/index",
        text: "我的",
        iconPath: "assets/tab/profile.png",
        selectedIconPath: "assets/tab/profile-active.png",
      },
    ],
  },
});
