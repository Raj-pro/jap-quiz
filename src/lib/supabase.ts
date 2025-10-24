import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface GameSession {
  id?: string;
  game_type: 'multiple_choice' | 'matching';
  character_set: 'hiragana' | 'katakana';
  score: number;
  total_questions: number;
  correct_answers: number;
  accuracy: number;
  duration_seconds: number;
  created_at?: string;
}

export interface HighScore {
  id?: string;
  game_type: 'multiple_choice' | 'matching';
  character_set: 'hiragana' | 'katakana';
  score: number;
  accuracy: number;
  player_name: string;
  created_at?: string;
}

export const saveGameSession = async (session: GameSession) => {
  const { data, error } = await supabase
    .from('game_sessions')
    .insert(session)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error saving game session:', error);
    return null;
  }

  return data;
};

export const saveHighScore = async (highScore: HighScore) => {
  const { data, error } = await supabase
    .from('high_scores')
    .insert(highScore)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error saving high score:', error);
    return null;
  }

  return data;
};

export const getTopScores = async (
  gameType: 'multiple_choice' | 'matching',
  characterSet: 'hiragana' | 'katakana',
  limit: number = 10
) => {
  const { data, error } = await supabase
    .from('high_scores')
    .select('*')
    .eq('game_type', gameType)
    .eq('character_set', characterSet)
    .order('score', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching high scores:', error);
    return [];
  }

  return data || [];
};
