import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://oawjngwmgsjoytialgia.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hd2puZ3dtZ3Nqb3l0aWFsZ2lhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc5MzE5ODEsImV4cCI6MjA2MzUwNzk4MX0.Iz1URhLtEOOaV_7iW-1bgBNjcIBeT8G3WgZoivw-dZk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
