import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.TARO_APP_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.TARO_APP_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: {
      getItem: (key: string) => {
        try {
          return wx.getStorageSync(key) || null;
        } catch {
          return null;
        }
      },
      setItem: (key: string, value: string) => {
        try {
          wx.setStorageSync(key, value);
        } catch {
          // ignore
        }
      },
      removeItem: (key: string) => {
        try {
          wx.removeStorageSync(key);
        } catch {
          // ignore
        }
      },
    } as never,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
