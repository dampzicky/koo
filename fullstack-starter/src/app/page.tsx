import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Zap,
  Shield,
  Code2,
  Database,
  Globe,
  Layers,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "极速开发",
    description: "基于 Next.js App Router + Server Actions，减少样板代码，专注业务逻辑",
  },
  {
    icon: Shield,
    title: "安全认证",
    description: "Supabase Auth 开箱即用，支持邮箱、OAuth、手机号等多种登录方式",
  },
  {
    icon: Code2,
    title: "AI 友好",
    description: "TypeScript 全栈 + shadcn/ui + Lucide，AI 代码生成准确率最高",
  },
  {
    icon: Database,
    title: "类型安全",
    description: "Supabase 自动生成 TypeScript 类型，端到端类型安全",
  },
  {
    icon: Globe,
    title: "一键部署",
    description: "Vercel 零配置部署，Git push 即上线",
  },
  {
    icon: Layers,
    title: "可扩展",
    description: "清晰的目录结构和模块划分，方便后续添加新功能",
  },
];

const techStack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "shadcn/ui",
  "Lucide Icons",
  "Supabase",
  "Server Actions",
  "Vercel",
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <Badge variant="secondary" className="mb-4">
            🚀 AI 优化的全栈开发框架
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            快速搭建你的
            <br />
            <span className="text-primary">全栈应用</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            基于 Next.js + Supabase + shadcn/ui + Lucide 的现代全栈框架，
            为 AI 辅助开发优化，让你专注于业务逻辑，而不是基础设施。
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link href="/login">
              <Button size="lg" className="gap-2">
                开始使用
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline">
                注册账号
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 特性 */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">为什么选择这个框架？</h2>
          <p className="mt-2 text-muted-foreground">
            每一个技术选型都经过深思熟虑，确保 AI 辅助开发的准确率和开发效率
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="relative overflow-hidden">
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 技术栈 */}
      <section className="border-t bg-muted/50">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight">技术栈</h2>
          <p className="mt-2 text-muted-foreground">
            精心挑选的现代化技术组合
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="px-4 py-2 text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-5xl px-6 text-center text-sm text-muted-foreground">
          <p>FullStack Starter — 基于 Next.js + Supabase + shadcn/ui + Lucide 构建</p>
        </div>
      </footer>
    </div>
  );
}
