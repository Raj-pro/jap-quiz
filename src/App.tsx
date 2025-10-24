import { useState } from 'react';
import GameSelection from './components/GameSelection';
import MultipleChoiceGame from './components/MultipleChoiceGame';
import MatchingGame from './components/MatchingGame';
import GameResults from './components/GameResults';
import { getCharacterSet } from './data/characters';
import { GameStats as MultipleChoiceStats } from './components/MultipleChoiceGame';
import { GameStats as MatchingStats } from './components/MatchingGame';

type GameMode = 'selection' | 'multiple_choice' | 'matching' | 'results';

function App() {
  const [gameMode, setGameMode] = useState<GameMode>('selection');
  const [characterSet, setCharacterSet] = useState<'hiragana' | 'katakana'>('hiragana');
  const [currentGameType, setCurrentGameType] = useState<'multiple_choice' | 'matching'>('multiple_choice');
  const [gameStats, setGameStats] = useState<{
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    durationSeconds: number;
  } | null>(null);

  const handleSelectGame = (gameType: 'multiple_choice' | 'matching') => {
    setCurrentGameType(gameType);
    setGameMode(gameType);
  };

  const handleGameEnd = (stats: MultipleChoiceStats | MatchingStats) => {
    let totalQuestions = 0;
    let correctAnswers = 0;

    if ('totalQuestions' in stats) {
      totalQuestions = stats.totalQuestions;
      correctAnswers = stats.correctAnswers;
    } else if ('totalRounds' in stats) {
      totalQuestions = stats.totalRounds * 7;
      correctAnswers = stats.correctMatches;
    }

    setGameStats({
      score: stats.score,
      totalQuestions,
      correctAnswers,
      durationSeconds: stats.durationSeconds,
    });
    setGameMode('results');
  };

  const handleBackToHome = () => {
    setGameMode('selection');
    setGameStats(null);
  };

  const handlePlayAgain = () => {
    setGameStats(null);
    setGameMode(currentGameType);
  };

  const characters = getCharacterSet(characterSet);

  return (
    <>
      {gameMode === 'selection' && (
        <GameSelection
          onSelectGame={handleSelectGame}
          characterSet={characterSet}
          onCharacterSetChange={setCharacterSet}
        />
      )}

      {gameMode === 'multiple_choice' && (
        <MultipleChoiceGame
          characters={characters}
          characterSet={characterSet}
          onBack={handleBackToHome}
          onGameEnd={handleGameEnd}
        />
      )}

      {gameMode === 'matching' && (
        <MatchingGame
          characters={characters}
          characterSet={characterSet}
          onBack={handleBackToHome}
          onGameEnd={handleGameEnd}
        />
      )}

      {gameMode === 'results' && gameStats && (
        <GameResults
          gameType={currentGameType}
          characterSet={characterSet}
          score={gameStats.score}
          totalQuestions={gameStats.totalQuestions}
          correctAnswers={gameStats.correctAnswers}
          durationSeconds={gameStats.durationSeconds}
          onPlayAgain={handlePlayAgain}
          onBackToHome={handleBackToHome}
        />
      )}
    </>
  );
}

export default App;
