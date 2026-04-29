# DampBase

全栈应用脚手架，基于 Next.js 16 + Supabase，包含独立全栈应用和 Monorepo 多端项目两种模式。

## 项目概览

| 项目 | 说明 | 路径 |
|---|---|---|
| **fullstack-starter** | 独立 Next.js 全栈应用 | `fullstack-starter/` |
| **monorepo-project** | pnpm + Turborepo 多端 Monorepo（Web + Mobile + MiniApp） | `monorepo-project/` |

## 技术栈

- **前端**: Next.js 16 / React 19 / Tailwind CSS v4 / shadcn/ui
- **后端**: Supabase (Auth + PostgreSQL + RLS)
- **Mobile**: Expo SDK 53 / React Native / NativeWind v4
- **小程序**: Taro 4.x / React
- **Monorepo**: pnpm + Turborepo
- **共享包**: `@repo/shared`（类型、API、工具函数、Zod Schema）

## 快速开始

### 前置条件

- Node.js >= 18
- pnpm >= 8
- Supabase 账号（[supabase.com](https://supabase.com)）

### 1. 克隆项目

```bash
git clone https://github.com/dampzicky/dampbase.git
cd dampbase
```

### 2. 配置 Supabase

1. 在 Supabase Dashboard 创建项目（或使用已有项目）
2. 在 SQL Editor 中执行 `supabase/schema.sql` 初始化数据库
3. 在 Authentication > URL Configuration 中添加 Redirect URL：`http://localhost:3000/auth/confirm`

### 3. 配置环境变量

**fullstack-starter:**

```bash
cd fullstack-starter
cp .env.local.example .env.local
```

**monorepo-project:**

```bash
cd monorepo-project
cp .env.local.example .env.local
```

编辑 `.env.local`，填入 Supabase 凭据：

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. 安装依赖并启动

**fullstack-starter:**

```bash
cd fullstack-starter
pnpm install
pnpm dev
```

**monorepo-project:**

```bash
cd monorepo-project
pnpm install
pnpm dev          # 启动所有应用
pnpm dev:web      # 仅 Web
pnpm dev:mobile   # 仅 Mobile（需 Expo Go）
pnpm dev:miniapp  # 仅小程序
```

访问 http://localhost:3000 查看应用。

## 认证流程

- 注册 → 邮箱验证提示 → 点击邮件链接 → 自动登录跳转 Dashboard
- 未验证用户登录时提示重新发送验证邮件
- 路由保护：`(auth)` 路由组自动重定向已登录用户，`(dashboard)` 路由组验证认证

## 项目结构

```
dampbase/
├── fullstack-starter/          # 独立全栈应用
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/         # 公开路由（login, register）
│   │   │   ├── (dashboard)/    # 受保护路由
│   │   │   └── auth/           # 认证回调（confirm, logout）
│   │   ├── components/         # UI 组件 + 布局
│   │   ├── lib/supabase/       # Supabase 客户端
│   │   └── server/             # Server Actions
│   └── supabase/schema.sql     # 数据库 Schema
│
└── monorepo-project/           # 多端 Monorepo
    ├── apps/
    │   ├── web/                # Next.js Web
    │   ├── mobile/             # Expo App
    │   └── miniapp/            # Taro 小程序
    ├── packages/shared/        # 三端共享代码
    └── supabase/schema.sql     # 数据库 Schema
```

## 部署

- **Web**: Vercel（连接 GitHub 仓库，自动部署）
- **Mobile**: EAS Build（`eas build --platform all`）
- **小程序**: 微信开发者工具上传

## License

MIT
