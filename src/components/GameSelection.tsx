import { Gamepad2, Grid3x3 } from 'lucide-react';

interface GameSelectionProps {
  onSelectGame: (gameType: 'multiple_choice' | 'matching') => void;
  characterSet: 'hiragana' | 'katakana';
  onCharacterSetChange: (set: 'hiragana' | 'katakana') => void;
}

export default function GameSelection({
  onSelectGame,
  characterSet,
  onCharacterSetChange,
}: GameSelectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            日本語クイズ
          </h1>
          <p className="text-xl text-gray-600">Japanese Character Quiz</p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => onCharacterSetChange('hiragana')}
            className={`px-8 py-3 rounded-lg font-medium text-lg transition-all duration-300 ${
              characterSet === 'hiragana'
                ? 'bg-blue-500 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
            }`}
          >
            Hiragana ひらがな
          </button>
          <button
            onClick={() => onCharacterSetChange('katakana')}
            className={`px-8 py-3 rounded-lg font-medium text-lg transition-all duration-300 ${
              characterSet === 'katakana'
                ? 'bg-blue-500 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
            }`}
          >
            Katakana カタカナ
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div
            onClick={() => onSelectGame('multiple_choice')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-4 border-transparent hover:border-blue-300"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="bg-blue-100 p-4 rounded-full">
                <Gamepad2 className="w-12 h-12 text-blue-600" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
              Game 1
            </h2>
            <h3 className="text-xl font-semibold text-blue-600 mb-4 text-center">
              Multiple Choice Quiz
            </h3>
            <p className="text-gray-600 text-center leading-relaxed">
              Test your knowledge! See a Japanese character and choose the
              correct pronunciation from 10 options. Keep playing until you
              decide to stop!
            </p>
            <div className="mt-6 flex items-center justify-center">
              <div className="bg-blue-50 px-4 py-2 rounded-full">
                <span className="text-blue-700 font-medium">
                  Continuous Play
                </span>
              </div>
            </div>
          </div>

          <div
            onClick={() => onSelectGame('matching')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-4 border-transparent hover:border-pink-300"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="bg-pink-100 p-4 rounded-full">
                <Grid3x3 className="w-12 h-12 text-pink-600" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
              Game 2
            </h2>
            <h3 className="text-xl font-semibold text-pink-600 mb-4 text-center">
              Matching Challenge
            </h3>
            <p className="text-gray-600 text-center leading-relaxed">
              Match 7 Japanese characters with their correct English
              pronunciations. Submit your answers and see your score. Play
              rounds until you're ready to stop!
            </p>
            <div className="mt-6 flex items-center justify-center">
              <div className="bg-pink-50 px-4 py-2 rounded-full">
                <span className="text-pink-700 font-medium">Round Based</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            選択してください • Choose your game to start learning!
          </p>
        </div>
      </div>
    </div>
  );
}
