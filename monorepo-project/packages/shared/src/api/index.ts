// ============================================
// 共享 Supabase API 封装
// 三端通用的数据库操作（不依赖平台特定 API）
// ============================================

import type { SupabaseClient } from "@supabase/supabase-js";
import { TABLES } from "../constants";
import type {
  Profile,
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  PaginatedResponse,
} from "../types";

/**
 * 获取用户资料
 */
export async function getProfile(
  supabase: SupabaseClient,
  userId: string
): Promise<Profile | null> {
  const { data, error } = await supabase
    .from(TABLES.profiles)
    .select("*")
    .eq("id", userId)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

/**
 * 更新用户资料
 */
export async function updateProfile(
  supabase: SupabaseClient,
  userId: string,
  data: { full_name?: string; username?: string }
): Promise<void> {
  const { error } = await supabase
    .from(TABLES.profiles)
    .update({
      ...data,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (error) throw new Error(error.message);
}

/**
 * 获取任务列表
 */
export async function getTasks(
  supabase: SupabaseClient,
  userId: string,
  options?: { page?: number; pageSize?: number; status?: string }
): Promise<PaginatedResponse<Task>> {
  const page = options?.page ?? 1;
  const pageSize = options?.pageSize ?? 20;

  let query = supabase
    .from(TABLES.tasks)
    .select("*", { count: "exact" })
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);

  if (options?.status) {
    query = query.eq("status", options.status);
  }

  const { data, error, count } = await query;

  if (error) throw new Error(error.message);

  return {
    data: data ?? [],
    total: count ?? 0,
    page,
    pageSize,
  };
}

/**
 * 获取单个任务
 */
export async function getTask(
  supabase: SupabaseClient,
  taskId: string
): Promise<Task | null> {
  const { data, error } = await supabase
    .from(TABLES.tasks)
    .select("*")
    .eq("id", taskId)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

/**
 * 创建任务
 */
export async function createTask(
  supabase: SupabaseClient,
  userId: string,
  input: CreateTaskInput
): Promise<Task> {
  const { data, error } = await supabase
    .from(TABLES.tasks)
    .insert({
      title: input.title,
      description: input.description ?? null,
      priority: input.priority ?? "medium",
      user_id: userId,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

/**
 * 更新任务
 */
export async function updateTask(
  supabase: SupabaseClient,
  taskId: string,
  userId: string,
  input: Partial<UpdateTaskInput>
): Promise<Task> {
  const { data, error } = await supabase
    .from(TABLES.tasks)
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq("id", taskId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

/**
 * 删除任务
 */
export async function deleteTask(
  supabase: SupabaseClient,
  taskId: string,
  userId: string
): Promise<void> {
  const { error } = await supabase
    .from(TABLES.tasks)
    .delete()
    .eq("id", taskId)
    .eq("user_id", userId);

  if (error) throw new Error(error.message);
}
