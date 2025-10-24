import { useState, useEffect } from 'react';
import { Home, StopCircle, Trophy, Clock, Target } from 'lucide-react';
import { Character } from '../data/characters';
import { getRandomCharacter, generateAnswerOptions } from '../utils/gameUtils';

interface MultipleChoiceGameProps {
  characters: Character[];
  characterSet: 'hiragana' | 'katakana';
  onBack: () => void;
  onGameEnd: (stats: GameStats) => void;
}

export interface GameStats {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  durationSeconds: number;
}

export default function MultipleChoiceGame({
  characters,
  characterSet,
  onBack,
  onGameEnd,
}: MultipleChoiceGameProps) {
  const [currentCharacter, setCurrentCharacter] = useState<Character>(
    getRandomCharacter(characters)
  );
  const [answerOptions, setAnswerOptions] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [startTime] = useState(Date.now());
  const [streak, setStreak] = useState(0);
  const [showingAnswer, setShowingAnswer] = useState(false);

  useEffect(() => {
    loadNewQuestion();
  }, []);

  const loadNewQuestion = () => {
    const newCharacter = getRandomCharacter(characters);
    const options = generateAnswerOptions(newCharacter.romaji, characters);
    setCurrentCharacter(newCharacter);
    setAnswerOptions(options);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowingAnswer(false);
  };

  const handleAnswerSelect = (answer: string) => {
    if (showingAnswer) return;

    setSelectedAnswer(answer);
    const correct = answer === currentCharacter.romaji;
    setIsCorrect(correct);
    setShowingAnswer(true);
    setTotalQuestions((prev) => prev + 1);

    if (correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setCorrectAnswers((prev) => prev + 1);
      const streakBonus = Math.floor(newStreak / 5) * 10;
      setScore((prev) => prev + 10 + streakBonus);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      loadNewQuestion();
    }, 1500);
  };

  const handleStop = () => {
    const durationSeconds = Math.floor((Date.now() - startTime) / 1000);
    onGameEnd({
      score,
      totalQuestions,
      correctAnswers,
      durationSeconds,
    });
  };

  const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-lg transition-all"
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Home</span>
          </button>

          <div className="flex gap-4">
            <div className="bg-white px-6 py-3 rounded-lg shadow flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span className="font-bold text-xl">{score}</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-lg shadow flex items-center gap-2">
              <Target className="w-5 h-5 text-green-500" />
              <span className="font-medium">{accuracy}%</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-lg shadow flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              <span className="font-medium">{totalQuestions}</span>
            </div>
          </div>

          <button
            onClick={handleStop}
            className="flex items-center gap-2 px-6 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition-all"
          >
            <StopCircle className="w-5 h-5" />
            <span className="font-medium">Stop</span>
          </button>
        </div>

        {streak >= 5 && (
          <div className="text-center mb-4">
            <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-full font-bold animate-pulse">
              🔥 {streak} Streak! +{Math.floor(streak / 5) * 10} Bonus Points!
            </div>
          </div>
        )}

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-12 mb-8">
            <div className="text-center mb-8">
              <div className="inline-block bg-gradient-to-br from-blue-100 to-purple-100 px-8 py-4 rounded-2xl mb-4">
                <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                  {characterSet === 'hiragana' ? 'Hiragana' : 'Katakana'}
                </span>
              </div>
              <div
                className={`text-9xl font-bold mb-4 transition-all duration-300 ${
                  showingAnswer
                    ? isCorrect
                      ? 'text-green-500 scale-110'
                      : 'text-red-500'
                    : 'text-gray-800'
                }`}
              >
                {currentCharacter.japanese}
              </div>
              {showingAnswer && (
                <div className="text-2xl font-semibold text-gray-600 animate-fade-in">
                  {currentCharacter.romaji}
                </div>
              )}
            </div>

            <div className="grid grid-cols-5 gap-3">
              {answerOptions.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showingAnswer}
                  className={`py-4 px-2 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    selectedAnswer === option
                      ? isCorrect
                        ? 'bg-green-500 text-white scale-105 shadow-lg'
                        : 'bg-red-500 text-white scale-105 shadow-lg'
                      : showingAnswer && option === currentCharacter.romaji
                      ? 'bg-green-500 text-white scale-105 shadow-lg'
                      : 'bg-gray-100 hover:bg-blue-100 hover:scale-105 text-gray-800'
                  } ${showingAnswer ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="text-center text-gray-500">
            <p className="text-sm">
              Select the correct pronunciation or click Stop to end the game
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
