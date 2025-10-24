import { Character } from '../data/characters';

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const getRandomCharacter = (characters: Character[]): Character => {
  return characters[Math.floor(Math.random() * characters.length)];
};

export const getRandomCharacters = (
  characters: Character[],
  count: number
): Character[] => {
  const shuffled = shuffleArray(characters);
  return shuffled.slice(0, count);
};

export const generateWrongAnswers = (
  correctAnswer: string,
  allCharacters: Character[],
  count: number = 9
): string[] => {
  const wrongAnswers: string[] = [];
  const allRomaji = allCharacters.map((char) => char.romaji);
  const availableAnswers = allRomaji.filter((r) => r !== correctAnswer);

  const shuffled = shuffleArray(availableAnswers);

  for (let i = 0; i < Math.min(count, shuffled.length); i++) {
    wrongAnswers.push(shuffled[i]);
  }

  while (wrongAnswers.length < count && wrongAnswers.length < allRomaji.length - 1) {
    const randomAnswer = availableAnswers[Math.floor(Math.random() * availableAnswers.length)];
    if (!wrongAnswers.includes(randomAnswer)) {
      wrongAnswers.push(randomAnswer);
    }
  }

  return wrongAnswers;
};

export const generateAnswerOptions = (
  correctAnswer: string,
  allCharacters: Character[]
): string[] => {
  const wrongAnswers = generateWrongAnswers(correctAnswer, allCharacters, 9);
  const allOptions = [correctAnswer, ...wrongAnswers];
  return shuffleArray(allOptions);
};

export const calculateAccuracy = (correct: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100 * 100) / 100;
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
