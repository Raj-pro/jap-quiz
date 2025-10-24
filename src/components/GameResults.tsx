import { Trophy, Target, Clock, TrendingUp, Home, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { saveGameSession, saveHighScore, getTopScores, HighScore } from '../lib/supabase';
import { formatTime, calculateAccuracy } from '../utils/gameUtils';

interface GameResultsProps {
  gameType: 'multiple_choice' | 'matching';
  characterSet: 'hiragana' | 'katakana';
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  durationSeconds: number;
  onPlayAgain: () => void;
  onBackToHome: () => void;
}

export default function GameResults({
  gameType,
  characterSet,
  score,
  totalQuestions,
  correctAnswers,
  durationSeconds,
  onPlayAgain,
  onBackToHome,
}: GameResultsProps) {
  const [topScores, setTopScores] = useState<HighScore[]>([]);
  const [isHighScore, setIsHighScore] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [savedHighScore, setSavedHighScore] = useState(false);

  const accuracy = calculateAccuracy(correctAnswers, totalQuestions);

  useEffect(() => {
    const saveSession = async () => {
      await saveGameSession({
        game_type: gameType,
        character_set: characterSet,
        score,
        total_questions: totalQuestions,
        correct_answers: correctAnswers,
        accuracy,
        duration_seconds: durationSeconds,
      });

      const scores = await getTopScores(gameType, characterSet, 5);
      setTopScores(scores);

      if (scores.length < 5 || score > scores[scores.length - 1].score) {
        setIsHighScore(true);
      }
    };

    saveSession();
  }, []);

  const handleSaveHighScore = async () => {
    if (!playerName.trim()) return;

    await saveHighScore({
      game_type: gameType,
      character_set: characterSet,
      score,
      accuracy,
      player_name: playerName.trim(),
    });

    setSavedHighScore(true);
    const scores = await getTopScores(gameType, characterSet, 5);
    setTopScores(scores);
  };

  const getGrade = () => {
    if (accuracy >= 95) return { grade: 'S', color: 'from-yellow-400 to-orange-500', emoji: '🏆' };
    if (accuracy >= 85) return { grade: 'A', color: 'from-green-400 to-emerald-500', emoji: '⭐' };
    if (accuracy >= 75) return { grade: 'B', color: 'from-blue-400 to-cyan-500', emoji: '👍' };
    if (accuracy >= 60) return { grade: 'C', color: 'from-purple-400 to-pink-500', emoji: '💪' };
    return { grade: 'D', color: 'from-gray-400 to-gray-500', emoji: '📚' };
  };

  const gradeInfo = getGrade();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <div className={`inline-block bg-gradient-to-r ${gradeInfo.color} text-white text-6xl font-bold rounded-full w-32 h-32 flex items-center justify-center mb-4 shadow-2xl animate-bounce`}>
            {gradeInfo.grade}
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {gradeInfo.emoji} Game Complete!
          </h1>
          <p className="text-xl text-gray-600">
            {gameType === 'multiple_choice' ? 'Multiple Choice Quiz' : 'Matching Challenge'} •{' '}
            {characterSet === 'hiragana' ? 'Hiragana' : 'Katakana'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Your Stats
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-yellow-500" />
                  <span className="font-semibold text-gray-700">Score</span>
                </div>
                <span className="text-2xl font-bold text-gray-800">{score}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-green-500" />
                  <span className="font-semibold text-gray-700">Accuracy</span>
                </div>
                <span className="text-2xl font-bold text-gray-800">{accuracy}%</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-blue-500" />
                  <span className="font-semibold text-gray-700">Correct</span>
                </div>
                <span className="text-2xl font-bold text-gray-800">
                  {correctAnswers}/{totalQuestions}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-purple-500" />
                  <span className="font-semibold text-gray-700">Time</span>
                </div>
                <span className="text-2xl font-bold text-gray-800">
                  {formatTime(durationSeconds)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Top Scores
            </h2>
            {topScores.length > 0 ? (
              <div className="space-y-3">
                {topScores.map((highScore, index) => (
                  <div
                    key={highScore.id}
                    className={`flex items-center justify-between p-3 rounded-xl ${
                      index === 0
                        ? 'bg-gradient-to-r from-yellow-100 to-orange-100'
                        : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-gray-600">
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                      </span>
                      <span className="font-semibold text-gray-700">
                        {highScore.player_name}
                      </span>
                    </div>
                    <span className="text-xl font-bold text-gray-800">
                      {highScore.score}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>No high scores yet!</p>
                <p className="text-sm mt-2">Be the first to set a record!</p>
              </div>
            )}
          </div>
        </div>

        {isHighScore && !savedHighScore && (
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl shadow-xl p-6 mb-8">
            <h3 className="text-2xl font-bold text-white mb-4 text-center">
              🎉 New High Score!
            </h3>
            <div className="flex gap-3 max-w-md mx-auto">
              <input
                type="text"
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSaveHighScore()}
                className="flex-1 px-4 py-3 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-white"
                maxLength={20}
              />
              <button
                onClick={handleSaveHighScore}
                disabled={!playerName.trim()}
                className={`px-6 py-3 rounded-xl font-bold transition-all ${
                  playerName.trim()
                    ? 'bg-white text-orange-500 hover:shadow-lg hover:scale-105'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Save
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-center gap-4">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 px-8 py-4 bg-white text-gray-700 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            <Home className="w-6 h-6" />
            Home
          </button>
          <button
            onClick={onPlayAgain}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            <RotateCcw className="w-6 h-6" />
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}
