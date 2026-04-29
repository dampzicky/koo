// ============================================
// 共享类型定义
// 三端（Web / App / 小程序）通用类型
// ============================================

/** 用户信息 */
export interface User {
  id: string;
  email: string;
  full_name?: string;
  username?: string;
  avatar_url?: string;
  created_at: string;
}

/** 用户资料 */
export interface Profile {
  id: string;
  full_name: string | null;
  username: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

/** 任务状态 */
export type TaskStatus = "pending" | "in_progress" | "completed";

/** 任务优先级 */
export type TaskPriority = "low" | "medium" | "high";

/** 任务 */
export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  user_id: string;
  created_at: string;
  updated_at: string;
}

/** 创建任务参数 */
export interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: TaskPriority;
}

/** 更新任务参数 */
export interface UpdateTaskInput {
  id: string;
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
}

/** API 响应 */
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

/** 分页参数 */
export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

/** 分页响应 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
