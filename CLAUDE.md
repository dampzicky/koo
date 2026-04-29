# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workspace Overview

本工作区包含两个独立的全栈项目，共享 Supabase 后端和相似的技术选型：

| 项目 | 说明 | 路径 |
|---|---|---|
| `fullstack-starter` | 独立 Next.js 16 全栈应用 | `fullstack-starter/` |
| `monorepo-project` | pnpm + Turborepo 多端 Monorepo | `monorepo-project/` |

## Next.js 16 重要提示

本项目使用 Next.js 16，存在 breaking changes。写代码前务必先阅读 `node_modules/next/dist/docs/` 下的相关文档，注意 deprecation 警告。

---

## fullstack-starter

### 常用命令

```bash
cd fullstack-starter
pnpm dev          # 启动开发服务器
pnpm build        # 生产构建
pnpm lint         # ESLint 检查
```

### 架构

- **框架**: Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + shadcn/ui
- **后端**: Supabase (Auth + PostgreSQL + RLS)
- **路径别名**: `@/*` → `./src/*`

### 核心目录结构

```
src/
├── app/
│   ├── (auth)/          # 公开路由：login、register（已登录用户自动跳转 dashboard）
│   ├── (dashboard)/     # 受保护路由：需要认证才能访问
│   └── auth/logout/     # 登出 API Route
├── components/
│   ├── layout/          # 布局组件（dashboard-shell 响应式侧边栏）
│   └── ui/              # shadcn/ui 组件库
├── lib/
│   ├── supabase/        # 三个 Supabase 客户端
│   │   ├── client.ts    # 浏览器端（Client Components）
│   │   ├── server.ts    # 服务端（Server Components / Server Actions）
│   │   └── middleware.ts # Middleware 专用（session 刷新）
│   └── utils.ts         # cn() Tailwind class 合并工具
├── middleware.ts        # 全局中间件：session 刷新 + cookie 传播
└── server/
    └── actions.ts       # Server Actions（数据库操作）
```

### Supabase 认证模式

- 路由保护通过 layout 层实现：`(auth)/layout.tsx` 重定向已登录用户，`(dashboard)/layout.tsx` 验证认证
- 中间件负责刷新 session，不做路由拦截
- Server Actions 处理数据库写操作，避免暴露 API 端点

### 环境变量

参考 `.env.local.example`，需要 `NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`、`NEXT_PUBLIC_SITE_URL`。

---

## monorepo-project

### 常用命令

```bash
cd monorepo-project
pnpm install            # 安装所有依赖
pnpm dev                # 启动所有应用
pnpm dev:web            # 仅启动 Web
pnpm dev:mobile         # 仅启动 Mobile（需 Expo Go）
pnpm dev:miniapp        # 仅启动小程序
pnpm build              # 构建所有
pnpm build:web          # 仅构建 Web
pnpm build:shared       # 仅检查 shared 包类型
pnpm lint               # 全量 lint
pnpm clean              # 清理所有构建产物
```

### 三端应用

| 端 | 框架 | 样式方案 | 状态管理 | 路径 |
|---|---|---|---|---|
| Web | Next.js 16 + React 19 | Tailwind CSS v4 + shadcn/ui | Server Actions | `apps/web/` |
| Mobile | Expo SDK 53 + React Native | NativeWind v4 | Zustand | `apps/mobile/` |
| MiniApp | Taro 4.x + React 18 | SCSS | Taro 内置 | `apps/miniapp/` |

### 共享包 `@repo/shared`

三端共用，直接引用 TypeScript 源码（无构建步骤，`main` 指向 `./src/index.ts`）：

| 导出路径 | 内容 |
|---|---|
| `@repo/shared/types` | 共享类型定义（User, Profile, Task 等） |
| `@repo/shared/api` | Supabase API 封装 |
| `@repo/shared/utils` | 工具函数（格式化、验证等） |
| `@repo/shared/constants` | 常量（路由、表名、配置） |
| `@repo/shared/validators` | Zod Schema（登录、注册、任务表单） |

### Web 端架构

与 `fullstack-starter` 结构一致，区别在于引用 `@repo/shared` 替代本地定义。路径别名同样为 `@/*` → `./src/*`。

### Mobile 端架构

```
apps/mobile/
├── app/                 # Expo Router（文件路由）
│   ├── (auth)/          # 认证页面
│   ├── (tabs)/          # Tab 导航主界面
│   └── _layout.tsx      # 根布局
├── src/
│   ├── lib/supabase.ts  # Supabase 客户端（使用 expo-secure-store 存储 token）
│   └── stores/auth.ts   # Zustand auth 状态管理
└── tailwind.config.js   # NativeWind 配置
```

### MiniApp 端架构

```
apps/miniapp/
├── src/
│   ├── pages/           # 页面（index, login, profile）
│   ├── lib/supabase.ts  # Supabase 客户端
│   ├── app.config.ts    # Taro 应用配置
│   └── app.ts           # 入口
└── config/              # Taro 构建配置
```

小程序开发命令：`pnpm dev:weapp`（微信）、`pnpm dev:h5`（H5 预览）。

### 环境变量

Web 端使用 `NEXT_PUBLIC_*` 前缀，Mobile 端使用 `EXPO_PUBLIC_*` 前缀，均配置在同一 `.env.local.example` 中。

### Monorepo 工具链

- **pnpm workspace**: `apps/*` + `packages/*`
- **Turborepo**: 任务编排和缓存（dev 不缓存，build 依赖 `^build`）
- **包引用**: 使用 `workspace:*` 协议引用内部包

### 数据库

Supabase schema 在 `supabase/schema.sql`，包含 `profiles` 和 `tasks` 表，启用了 RLS 和自动触发器（新建用户自动创建 profile、`updated_at` 自动更新）。初始化需在 Supabase Dashboard SQL Editor 中执行此文件。
