# fullstack-starter

独立 Next.js 全栈应用，基于 Next.js 16 + Supabase。

## 技术栈

- Next.js 16 (App Router) + React 19
- Tailwind CSS v4 + shadcn/ui
- Supabase (Auth + PostgreSQL + RLS)
- Server Actions

## 快速开始

```bash
pnpm install
cp .env.local.example .env.local
# 编辑 .env.local 填入 Supabase 凭据
pnpm dev
```

在 Supabase Dashboard > SQL Editor 中执行 `supabase/schema.sql` 初始化数据库。

访问 http://localhost:3000

## 常用命令

| 命令 | 说明 |
|---|---|
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 生产构建 |
| `pnpm lint` | ESLint 检查 |

## 目录结构

```
src/
├── app/
│   ├── (auth)/          # 公开路由（login, register）
│   ├── (dashboard)/     # 受保护路由
│   └── auth/            # 认证回调（confirm, logout）
├── components/
│   ├── layout/          # 布局组件
│   └── ui/              # shadcn/ui 组件库
├── lib/supabase/        # 三个 Supabase 客户端
└── server/              # Server Actions
```

## 部署

推荐使用 [Vercel](https://vercel.com)，连接 GitHub 仓库后自动部署。
