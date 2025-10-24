/*
  # Japanese Quiz Application Database Schema

  ## Overview
  This migration sets up the complete database schema for the Japanese language quiz application.
  It creates tables for tracking game sessions, high scores, and player statistics.

  ## Tables Created

  1. **game_sessions**
     - `id` (uuid, primary key) - Unique identifier for each game session
     - `game_type` (text) - Type of game played: 'multiple_choice' or 'matching'
     - `character_set` (text) - Character set used: 'hiragana' or 'katakana'
     - `score` (integer) - Final score achieved in the session
     - `total_questions` (integer) - Total number of questions answered
     - `correct_answers` (integer) - Number of correct answers
     - `accuracy` (numeric) - Accuracy percentage (calculated)
     - `duration_seconds` (integer) - Time spent in seconds
     - `created_at` (timestamptz) - Timestamp when session was created

  2. **high_scores**
     - `id` (uuid, primary key) - Unique identifier for high score entry
     - `game_type` (text) - Type of game: 'multiple_choice' or 'matching'
     - `character_set` (text) - Character set used: 'hiragana' or 'katakana'
     - `score` (integer) - High score achieved
     - `accuracy` (numeric) - Accuracy percentage
     - `player_name` (text) - Optional player name for leaderboard
     - `created_at` (timestamptz) - Timestamp when high score was achieved

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Add policies to allow public read and insert access (suitable for a public quiz game)
  - Users can view all game sessions and high scores
  - Users can create new sessions and submit scores

  ## Indexes
  - Index on game_type and character_set for faster filtering
  - Index on score for leaderboard queries
  - Index on created_at for chronological sorting
*/

-- Create game_sessions table
CREATE TABLE IF NOT EXISTS game_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  game_type text NOT NULL CHECK (game_type IN ('multiple_choice', 'matching')),
  character_set text NOT NULL CHECK (character_set IN ('hiragana', 'katakana')),
  score integer NOT NULL DEFAULT 0,
  total_questions integer NOT NULL DEFAULT 0,
  correct_answers integer NOT NULL DEFAULT 0,
  accuracy numeric(5,2) DEFAULT 0,
  duration_seconds integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create high_scores table
CREATE TABLE IF NOT EXISTS high_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  game_type text NOT NULL CHECK (game_type IN ('multiple_choice', 'matching')),
  character_set text NOT NULL CHECK (character_set IN ('hiragana', 'katakana')),
  score integer NOT NULL,
  accuracy numeric(5,2) DEFAULT 0,
  player_name text DEFAULT 'Anonymous',
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_game_sessions_game_type ON game_sessions(game_type);
CREATE INDEX IF NOT EXISTS idx_game_sessions_character_set ON game_sessions(character_set);
CREATE INDEX IF NOT EXISTS idx_game_sessions_created_at ON game_sessions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_high_scores_score ON high_scores(score DESC);
CREATE INDEX IF NOT EXISTS idx_high_scores_game_type ON high_scores(game_type);
CREATE INDEX IF NOT EXISTS idx_high_scores_created_at ON high_scores(created_at DESC);

-- Enable Row Level Security
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE high_scores ENABLE ROW LEVEL SECURITY;

-- Create policies for game_sessions
CREATE POLICY "Anyone can view game sessions"
  ON game_sessions
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create game sessions"
  ON game_sessions
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Create policies for high_scores
CREATE POLICY "Anyone can view high scores"
  ON high_scores
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can submit high scores"
  ON high_scores
  FOR INSERT
  TO public
  WITH CHECK (true);
