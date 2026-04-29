import { createClient } from "@/lib/supabase/server";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, ListTodo, Zap } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 示例：获取任务统计（需要先执行 schema.sql）
  let taskStats = { total: 0, pending: 0, completed: 0 };
  try {
    const { count: total } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user!.id);

    const { count: pending } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user!.id)
      .eq("status", "pending");

    const { count: completed } = await supabase
      .from("tasks")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user!.id)
      .eq("status", "completed");

    taskStats = { total: total || 0, pending: pending || 0, completed: completed || 0 };
  } catch {
    // 表可能还未创建，使用默认值
  }

  const stats = [
    {
      title: "总任务",
      value: taskStats.total,
      icon: ListTodo,
      description: "所有任务总数",
      color: "text-blue-500",
    },
    {
      title: "待处理",
      value: taskStats.pending,
      icon: Clock,
      description: "等待处理的任务",
      color: "text-yellow-500",
    },
    {
      title: "已完成",
      value: taskStats.completed,
      icon: CheckCircle2,
      description: "已完成的任务",
      color: "text-green-500",
    },
    {
      title: "框架就绪",
      value: "✓",
      icon: Zap,
      description: "技术栈已配置完成",
      color: "text-purple-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* 欢迎区域 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          欢迎回来，{user?.user_metadata?.full_name || user?.email?.split("@")[0]}
        </h1>
        <p className="text-muted-foreground">
          这是你的仪表盘，基于 Next.js + Supabase 全栈框架搭建。
        </p>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 快速开始指南 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            快速开始
          </CardTitle>
          <CardDescription>
            按照以下步骤开始你的业务开发
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {[
              {
                step: 1,
                title: "配置 Supabase",
                desc: "在 .env.local 中填入你的 Supabase URL 和 Anon Key",
                done: false,
              },
              {
                step: 2,
                title: "初始化数据库",
                desc: "在 Supabase Dashboard > SQL Editor 中执行 supabase/schema.sql",
                done: false,
              },
              {
                step: 3,
                title: "注册账号",
                desc: "访问 /auth/register 注册你的第一个账号",
                done: false,
              },
              {
                step: 4,
                title: "开始开发",
                desc: "在 src/server/actions.ts 中添加业务逻辑，在 src/app 中添加页面",
                done: false,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-lg border p-3"
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {item.step}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Badge variant="outline" className="text-xs">
                  待完成
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 技术栈信息 */}
      <Card>
        <CardHeader>
          <CardTitle>技术栈</CardTitle>
          <CardDescription>当前项目使用的技术栈</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js 16",
              "React 19",
              "TypeScript",
              "Tailwind CSS v4",
              "shadcn/ui",
              "Lucide Icons",
              "Supabase",
              "Server Actions",
              "Vercel",
            ].map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
