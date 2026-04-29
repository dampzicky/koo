// ============================================
// 共享常量
// 三端通用常量定义
// ============================================

/** 应用配置 */
export const APP_CONFIG = {
  name: "FullStack Starter",
  version: "1.0.0",
  description: "全栈 Monorepo 应用",
} as const;

/** 分页默认值 */
export const PAGINATION = {
  defaultPage: 1,
  defaultPageSize: 20,
  maxPageSize: 100,
} as const;

/** 任务状态配置 */
export const TASK_STATUS = {
  pending: { label: "待处理", color: "yellow" },
  in_progress: { label: "进行中", color: "blue" },
  completed: { label: "已完成", color: "green" },
} as const;

/** 任务优先级配置 */
export const TASK_PRIORITY = {
  low: { label: "低", color: "gray" },
  medium: { label: "中", color: "yellow" },
  high: { label: "高", color: "red" },
} as const;

/** 路由路径（三端通用） */
export const ROUTES = {
  // 认证
  login: "/auth/login",
  register: "/auth/register",
  logout: "/auth/logout",

  // 主要页面
  home: "/",
  dashboard: "/dashboard",
  settings: "/dashboard/settings",
  profile: "/dashboard/profile",
} as const;

/** Supabase 表名 */
export const TABLES = {
  profiles: "profiles",
  tasks: "tasks",
} as const;

/** 本地存储 Key */
export const STORAGE_KEYS = {
  accessToken: "access_token",
  refreshToken: "refresh_token",
  theme: "theme",
  locale: "locale",
} as const;
