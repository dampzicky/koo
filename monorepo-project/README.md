# FullStack Monorepo

全栈 Monorepo 项目：Web + Mobile + MiniApp，共享 Supabase 后端。

## 技术栈

| 端 | 框架 | 样式 | 状态 |
|---|---|---|---|
| **Web** | Next.js 16 + React 19 | Tailwind CSS v4 + shadcn/ui | ✅ 已搭建 |
| **Mobile** | Expo SDK 53 + React Native | NativeWind v4 | ✅ 已搭建 |
| **MiniApp** | Taro 4.x + React | SCSS | ✅ 已搭建 |
| **Shared** | TypeScript | - | ✅ 已搭建 |
| **Backend** | Supabase (PostgreSQL + Auth) | - | ✅ 共享 |

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 配置环境变量

```bash
cp .env.local.example .env.local
# 编辑 .env.local，填入 Supabase URL 和 Anon Key
```

### 3. 初始化数据库

在 Supabase Dashboard > SQL Editor 中执行 `supabase/schema.sql`

### 4. 启动开发

```bash
# Web 端
pnpm dev:web

# App 端（需要 Expo Go）
pnpm dev:mobile

# 小程序端
pnpm dev:miniapp
```

## 项目结构

```
monorepo-project/
├── apps/
│   ├── web/              # Next.js Web 端
│   ├── mobile/           # Expo App 端
│   └── miniapp/          # Taro 小程序端
├── packages/
│   └── shared/           # 三端共享代码
│       ├── src/types/    # 共享类型
│       ├── src/api/      # Supabase API 封装
│       ├── src/utils/    # 工具函数
│       ├── src/constants/# 常量
│       └── src/validators/# Zod Schema
├── supabase/
│   └── schema.sql        # 数据库 Schema
├── turbo.json            # Turborepo 配置
└── pnpm-workspace.yaml   # pnpm 工作空间
```

## 部署

- **Web**: Vercel（Git push 即部署）
- **Mobile**: EAS Build（`eas build --platform all`）
- **MiniApp**: 微信开发者工具上传
