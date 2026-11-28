import { createClient } from '@supabase/supabase-js'

const DEFAULT_SUPABASE_URL = 'https://sluoyllcdoxyuylapimr.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNsdW95bGxjZG94eXV5bGFwaW1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4MDI0MTYsImV4cCI6MjA4NzM3ODQxNn0.fi7aKCm1nuriG0Dw0Ppo00zYDBvncdDFWYI6NrY_KTI';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY;

// diagnostic logging
console.log('[Supabase Init] URL:', supabaseUrl || 'MISSING');
console.log('[Supabase Init] Key Length:', supabaseAnonKey ? supabaseAnonKey.length : 0);

export const isSupabaseConfigured = !!(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://placeholder.supabase.co' && 
  supabaseUrl.startsWith('http')
);

// Create a client that will fail gracefully if env vars are missing
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);
