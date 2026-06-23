import { createClient, SupabaseClient } from '@supabase/supabase-js';

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const isConfigured = supabaseUrl && supabaseUrl !== 'your-supabase-url' && supabaseUrl.startsWith('http');

export const supabase: SupabaseClient = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (new Proxy({} as SupabaseClient, {
      get(_target, prop) {
        if (prop === 'auth') {
          return {
            getSession: async () => ({ data: { session: null }, error: null }),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
            signUp: async () => ({ data: null, error: { message: 'Demo mode' } }),
            signInWithPassword: async () => ({ data: null, error: { message: 'Demo mode' } }),
            signOut: async () => ({ error: null }),
          };
        }
        if (prop === 'from') {
          return () => ({
            select: () => ({ eq: () => ({ eq: () => ({ single: async () => ({ data: null, error: { message: 'Demo mode' } }) }), single: async () => ({ data: null, error: { message: 'Demo mode' } }) }) }),
            insert: () => ({ select: () => ({ single: async () => ({ data: null, error: { message: 'Demo mode' } }) }) }),
            update: () => ({ eq: () => ({ error: null }) }),
            delete: () => ({ eq: () => ({ error: null }) }),
          });
        }
        return undefined;
      },
    }));
