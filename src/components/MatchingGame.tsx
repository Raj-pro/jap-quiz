import { useState, useEffect } from 'react';
import { Home, StopCircle, Trophy, RotateCcw, Check } from 'lucide-react';
import { Character } from '../data/characters';
import { getRandomCharacters, shuffleArray } from '../utils/gameUtils';

interface MatchingGameProps {
  characters: Character[];
  characterSet: 'hiragana' | 'katakana';
  onBack: () => void;
  onGameEnd: (stats: GameStats) => void;
}

export interface GameStats {
  score: number;
  totalRounds: number;
  correctMatches: number;
  durationSeconds: number;
}

interface Match {
  japanese: string;
  selectedRomaji: string | null;
}

export default function MatchingGame({
  characters,
  characterSet,
  onBack,
  onGameEnd,
}: MatchingGameProps) {
  const [currentRound, setCurrentRound] = useState<Character[]>([]);
  const [shuffledRomaji, setShuffledRomaji] = useState<string[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [selectedJapanese, setSelectedJapanese] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [totalRounds, setTotalRounds] = useState(0);
  const [totalCorrectMatches, setTotalCorrectMatches] = useState(0);
  const [startTime] = useState(Date.now());
  const [showingResults, setShowingResults] = useState(false);
  const [roundResults, setRoundResults] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    loadNewRound();
  }, []);

  const loadNewRound = () => {
    const newRound = getRandomCharacters(characters, 7);
    const romaji = newRound.map((char) => char.romaji);
    const shuffled = shuffleArray(romaji);

    setCurrentRound(newRound);
    setShuffledRomaji(shuffled);
    setMatches(
      newRound.map((char) => ({ japanese: char.japanese, selectedRomaji: null }))
    );
    setSelectedJapanese(null);
    setShowingResults(false);
    setRoundResults({});
  };

  const handleJapaneseClick = (japanese: string) => {
    if (showingResults) return;
    setSelectedJapanese(japanese);
  };

  const handleRomajiClick = (romaji: string) => {
    if (showingResults || !selectedJapanese) return;

    const isAlreadyUsed = matches.some((m) => m.selectedRomaji === romaji);
    if (isAlreadyUsed) return;

    setMatches((prev) =>
      prev.map((match) =>
        match.japanese === selectedJapanese
          ? { ...match, selectedRomaji: romaji }
          : match
      )
    );
    setSelectedJapanese(null);
  };

  const handleSubmit = () => {
    const allMatched = matches.every((match) => match.selectedRomaji !== null);
    if (!allMatched) return;

    const results: { [key: string]: boolean } = {};
    let correctCount = 0;

    matches.forEach((match) => {
      const correctRomaji = currentRound.find(
        (char) => char.japanese === match.japanese
      )?.romaji;
      const isCorrect = match.selectedRomaji === correctRomaji;
      results[match.japanese] = isCorrect;
      if (isCorrect) correctCount++;
    });

    setRoundResults(results);
    setShowingResults(true);
    setTotalRounds((prev) => prev + 1);
    setTotalCorrectMatches((prev) => prev + correctCount);

    const roundScore = correctCount * 10;
    const perfectBonus = correctCount === 7 ? 30 : 0;
    setScore((prev) => prev + roundScore + perfectBonus);
  };

  const handleNextRound = () => {
    loadNewRound();
  };

  const handleStop = () => {
    const durationSeconds = Math.floor((Date.now() - startTime) / 1000);
    onGameEnd({
      score,
      totalRounds,
      correctMatches: totalCorrectMatches,
      durationSeconds,
    });
  };

  const allMatched = matches.every((match) => match.selectedRomaji !== null);
  const correctInRound = Object.values(roundResults).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-orange-50">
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
            <div className="bg-white px-6 py-3 rounded-lg shadow">
              <span className="font-medium text-gray-700">
                Rounds: {totalRounds}
              </span>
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

        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Match the Characters
              </h2>
              <p className="text-gray-600">
                {characterSet === 'hiragana' ? 'Hiragana' : 'Katakana'} • Click
                a character, then click its pronunciation
              </p>
            </div>

            {showingResults && (
              <div className="mb-6 text-center">
                <div
                  className={`inline-block px-6 py-3 rounded-full font-bold text-white ${
                    correctInRound === 7
                      ? 'bg-gradient-to-r from-green-400 to-emerald-500 animate-pulse'
                      : correctInRound >= 5
                      ? 'bg-green-500'
                      : 'bg-orange-500'
                  }`}
                >
                  {correctInRound === 7
                    ? '🎉 Perfect! +30 Bonus Points!'
                    : `${correctInRound}/7 Correct • +${correctInRound * 10} Points`}
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                  Japanese Characters
                </h3>
                <div className="space-y-3">
                  {matches.map((match, index) => {
                    const isSelected = selectedJapanese === match.japanese;
                    const hasMatch = match.selectedRomaji !== null;
                    const isCorrect = roundResults[match.japanese];

                    return (
                      <button
                        key={index}
                        onClick={() => handleJapaneseClick(match.japanese)}
                        disabled={showingResults}
                        className={`w-full p-4 rounded-xl font-bold text-2xl transition-all duration-300 ${
                          showingResults
                            ? isCorrect
                              ? 'bg-green-100 text-green-700 border-2 border-green-500'
                              : 'bg-red-100 text-red-700 border-2 border-red-500'
                            : isSelected
                            ? 'bg-pink-500 text-white scale-105 shadow-lg'
                            : hasMatch
                            ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                            : 'bg-gray-100 hover:bg-pink-100 text-gray-800'
                        } ${showingResults ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{match.japanese}</span>
                          {hasMatch && (
                            <span className="text-sm font-medium">
                              → {match.selectedRomaji}
                            </span>
                          )}
                        </div>
                        {showingResults && !isCorrect && (
                          <div className="text-sm mt-2 font-normal">
                            Correct:{' '}
                            {
                              currentRound.find(
                                (c) => c.japanese === match.japanese
                              )?.romaji
                            }
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                  Pronunciations
                </h3>
                <div className="space-y-3">
                  {shuffledRomaji.map((romaji, index) => {
                    const isUsed = matches.some((m) => m.selectedRomaji === romaji);

                    return (
                      <button
                        key={index}
                        onClick={() => handleRomajiClick(romaji)}
                        disabled={showingResults || isUsed}
                        className={`w-full p-4 rounded-xl font-semibold text-xl transition-all duration-300 ${
                          isUsed
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            : 'bg-gray-100 hover:bg-orange-100 hover:scale-105 text-gray-800 cursor-pointer'
                        }`}
                      >
                        {romaji}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-4">
              {!showingResults ? (
                <button
                  onClick={handleSubmit}
                  disabled={!allMatched}
                  className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-lg transition-all ${
                    allMatched
                      ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white hover:shadow-lg hover:scale-105'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Check className="w-5 h-5" />
                  Submit Answers
                </button>
              ) : (
                <button
                  onClick={handleNextRound}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:scale-105 transition-all"
                >
                  <RotateCcw className="w-5 h-5" />
                  Next Round
                </button>
              )}
            </div>
          </div>

          <div className="text-center mt-4 text-gray-500">
            <p className="text-sm">
              Match all pairs and submit, or click Stop to end the game
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
