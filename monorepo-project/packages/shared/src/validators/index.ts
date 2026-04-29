// ============================================
// 共享 Zod 校验 Schema
// 三端通用表单校验
// ============================================

import { z } from "zod";

/** 登录表单 */
export const loginSchema = z.object({
  email: z.email("请输入有效的邮箱地址"),
  password: z.string().min(6, "密码至少 6 位"),
});

export type LoginInput = z.infer<typeof loginSchema>;

/** 注册表单 */
export const registerSchema = z.object({
  email: z.email("请输入有效的邮箱地址"),
  password: z.string().min(6, "密码至少 6 位"),
  confirmPassword: z.string().min(6, "请确认密码"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "两次输入的密码不一致",
  path: ["confirmPassword"],
});

export type RegisterInput = z.infer<typeof registerSchema>;

/** 创建任务表单 */
export const createTaskSchema = z.object({
  title: z.string().min(1, "任务标题不能为空").max(200, "标题最多 200 字"),
  description: z.string().max(2000, "描述最多 2000 字").optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

export type CreateTaskFormInput = z.infer<typeof createTaskSchema>;

/** 更新任务表单 */
export const updateTaskSchema = z.object({
  title: z.string().min(1, "任务标题不能为空").max(200, "标题最多 200 字").optional(),
  description: z.string().max(2000, "描述最多 2000 字").optional(),
  status: z.enum(["pending", "in_progress", "completed"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
});

export type UpdateTaskFormInput = z.infer<typeof updateTaskSchema>;

/** 更新用户资料表单 */
export const updateProfileSchema = z.object({
  full_name: z.string().max(100, "姓名最多 100 字").optional(),
  username: z
    .string()
    .min(3, "用户名至少 3 位")
    .max(30, "用户名最多 30 位")
    .regex(/^[a-zA-Z0-9_]+$/, "用户名只能包含字母、数字和下划线")
    .optional(),
});

export type UpdateProfileFormInput = z.infer<typeof updateProfileSchema>;
