import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';

const isPlaceholder =
  !rawUrl ||
  !rawKey ||
  rawUrl.includes('YOUR_PROJECT_ID') ||
  rawKey.includes('YOUR_SUPABASE_ANON_KEY');

export const isSupabaseConfigured = !isPlaceholder;

export const supabase = isSupabaseConfigured
  ? createClient(rawUrl, rawKey, {
      realtime: {
        params: {
          eventsPerSecond: 15,
        },
      },
    })
  : null;
