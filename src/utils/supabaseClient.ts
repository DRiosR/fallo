import { createClient } from '@supabase/supabase-js';

// Configuración de Supabase
const supabaseUrl = 'https://fdfmtjjeylzznldkrqwl.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZkZm10ampleWx6em5sZGtycXdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4OTc1MjUsImV4cCI6MjA3MzQ3MzUyNX0.NVrultR2VA-LI-gqow7ckOsOCb1UvQ08BTfBqImveCc';

// Crear cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos de base de datos
export interface Profile {
  id: string;
  username: string;
  email: string;
  global_points?: number;
  created_at: string;
  updated_at: string;
  matchmakingId?: string; // ID único para matchmaking
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
  is_read: boolean;
}

export interface Chat {
  id: string;
  user1_id: string;
  user2_id: string;
  created_at: string;
  updated_at: string;
}

export interface Match {
  id: string;
  player1_id: string;
  player2_id: string;
  winner_id?: string;
  rounds_played: number;
  player1_points: number;
  player2_points: number;
  status: 'active' | 'finished';
  created_at: string;
  updated_at: string;
}
