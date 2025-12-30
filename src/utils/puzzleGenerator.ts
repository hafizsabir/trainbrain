import { Puzzle, PuzzleSession } from '../types/puzzle';
import { PuzzleType, Difficulty, PUZZLES_PER_ROUND } from '../constants/puzzleTypes';

export const generatePuzzles = (
  puzzleType: PuzzleType,
  difficulty: Difficulty,
): Puzzle[] => {
  const puzzles: Puzzle[] = [];
  
  // Generate more puzzles than needed to ensure randomness
  const allPuzzles: Puzzle[] = [];
  for (let i = 0; i < PUZZLES_PER_ROUND * 2; i++) {
    allPuzzles.push(generatePuzzle(puzzleType, difficulty, i + 1));
  }
  
  // Shuffle and take only the required number
  const shuffled = shuffleArray(allPuzzles);
  return shuffled.slice(0, PUZZLES_PER_ROUND);
};

const generatePuzzle = (
  puzzleType: PuzzleType,
  difficulty: Difficulty,
  id: number,
): Puzzle => {
  switch (puzzleType.id) {
    case 'math':
      return generateMathPuzzle(difficulty, id);
    case 'memory':
      return generateMemoryPuzzle(difficulty, id);
    case 'pattern':
      return generatePatternPuzzle(difficulty, id);
    case 'logic':
      return generateLogicPuzzle(difficulty, id);
    case 'word':
      return generateWordPuzzle(difficulty, id);
    case 'visual':
      return generateVisualPuzzle(difficulty, id);
    default:
      return generateMathPuzzle(difficulty, id);
  }
};

const generateMathPuzzle = (difficulty: Difficulty, id: number): Puzzle => {
  let num1: number, num2: number, operation: string, answer: number;
  const options: number[] = [];

  switch (difficulty) {
    case 'easy':
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      operation = Math.random() > 0.5 ? '+' : '-';
      answer = operation === '+' ? num1 + num2 : num1 - num2;
      break;
    case 'normal':
      num1 = Math.floor(Math.random() * 50) + 10;
      num2 = Math.floor(Math.random() * 50) + 10;
      operation = Math.random() > 0.5 ? '+' : '*';
      answer = operation === '+' ? num1 + num2 : num1 * num2;
      break;
    case 'hard':
      num1 = Math.floor(Math.random() * 100) + 20;
      num2 = Math.floor(Math.random() * 100) + 20;
      operation = Math.random() > 0.5 ? '*' : '+';
      answer = operation === '+' ? num1 + num2 : num1 * num2;
      break;
  }

  options.push(answer);
  while (options.length < 4) {
    const wrongAnswer = answer + (Math.floor(Math.random() * 20) - 10);
    if (wrongAnswer !== answer && wrongAnswer > 0 && !options.includes(wrongAnswer)) {
      options.push(wrongAnswer);
    }
  }

  const shuffledOptions = shuffleArray(options.map(String));
  const correctIndex = shuffledOptions.indexOf(String(answer));

  return {
    id,
    question: `What is ${num1} ${operation} ${num2}?`,
    options: shuffledOptions,
    correctAnswer: correctIndex,
    difficulty,
  };
};

const generateMemoryPuzzle = (difficulty: Difficulty, id: number): Puzzle => {
  const sequences: Record<Difficulty, { length: number; range: number }> = {
    easy: { length: 3, range: 5 },
    normal: { length: 4, range: 7 },
    hard: { length: 5, range: 9 },
  };

  const config = sequences[difficulty];
  const sequence: number[] = [];
  for (let i = 0; i < config.length; i++) {
    sequence.push(Math.floor(Math.random() * config.range) + 1);
  }

  const correctAnswer = sequence.join(' - ');
  const options: string[] = [correctAnswer];
  
  while (options.length < 4) {
    const wrongSeq: number[] = [];
    for (let i = 0; i < config.length; i++) {
      wrongSeq.push(Math.floor(Math.random() * config.range) + 1);
    }
    const wrongAnswer = wrongSeq.join(' - ');
    if (wrongAnswer !== correctAnswer && !options.includes(wrongAnswer)) {
      options.push(wrongAnswer);
    }
  }

  const shuffledOptions = shuffleArray(options);
  const correctIndex = shuffledOptions.indexOf(correctAnswer);

  return {
    id,
    question: `Remember this sequence: ${sequence.join(' - ')}. What was the sequence?`,
    options: shuffledOptions,
    correctAnswer: correctIndex,
    difficulty,
  };
};

const generatePatternPuzzle = (difficulty: Difficulty, id: number): Puzzle => {
  const patterns: Record<Difficulty, { pattern: number[]; next: number }[]> = {
    easy: [
      { pattern: [2, 4, 6], next: 8 },
      { pattern: [1, 3, 5], next: 7 },
      { pattern: [5, 10, 15], next: 20 },
      { pattern: [3, 6, 9], next: 12 },
      { pattern: [10, 20, 30], next: 40 },
    ],
    normal: [
      { pattern: [2, 4, 8], next: 16 },
      { pattern: [1, 4, 9], next: 16 },
      { pattern: [3, 6, 12], next: 24 },
      { pattern: [5, 10, 20], next: 40 },
      { pattern: [1, 2, 4], next: 8 },
    ],
    hard: [
      { pattern: [1, 1, 2, 3], next: 5 },
      { pattern: [2, 6, 18], next: 54 },
      { pattern: [1, 4, 9, 16], next: 25 },
      { pattern: [2, 3, 5, 8], next: 13 },
      { pattern: [1, 3, 6, 10], next: 15 },
    ],
  };

  const patternSet = patterns[difficulty];
  const selected = patternSet[Math.floor(Math.random() * patternSet.length)];

  const options: number[] = [selected.next];
  while (options.length < 4) {
    const wrong = selected.next + (Math.floor(Math.random() * 20) - 10);
    if (wrong !== selected.next && wrong > 0 && !options.includes(wrong)) {
      options.push(wrong);
    }
  }

  const shuffledOptions = shuffleArray(options.map(String));
  const correctIndex = shuffledOptions.indexOf(String(selected.next));

  return {
    id,
    question: `What comes next: ${selected.pattern.join(', ')}?`,
    options: shuffledOptions,
    correctAnswer: correctIndex,
    difficulty,
  };
};

const generateLogicPuzzle = (difficulty: Difficulty, id: number): Puzzle => {
  const logicQuestions: Record<Difficulty, { q: string; a: string; options: string[] }[]> = {
    easy: [
      {
        q: 'If all roses are flowers, and this is a rose, then...',
        a: 'This is a flower',
        options: ['This is a flower', 'This is not a flower', 'This might be a flower', 'This is a plant'],
      },
      {
        q: 'All cats are animals. Fluffy is a cat. Therefore...',
        a: 'Fluffy is an animal',
        options: ['Fluffy is an animal', 'Fluffy is not an animal', 'Fluffy might be a dog', 'Fluffy is a plant'],
      },
      {
        q: 'If it is raining, then the ground is wet. It is raining. Therefore...',
        a: 'The ground is wet',
        options: ['The ground is wet', 'The ground is dry', 'The ground might be wet', 'Cannot determine'],
      },
    ],
    normal: [
      {
        q: 'If A > B and B > C, then...',
        a: 'A > C',
        options: ['A > C', 'A < C', 'A = C', 'Cannot determine'],
      },
      {
        q: 'Every Monday it rains. Today is Monday. Therefore...',
        a: 'It will rain today',
        options: ['It will rain today', 'It might rain', 'It will not rain', 'Cannot determine'],
      },
      {
        q: 'All birds can fly. Penguins are birds. Therefore...',
        a: 'Penguins can fly',
        options: ['Penguins can fly', 'Penguins cannot fly', 'Penguins might fly', 'Cannot determine'],
      },
    ],
    hard: [
      {
        q: 'If no birds can fly, and penguins are birds, then...',
        a: 'Penguins cannot fly',
        options: ['Penguins cannot fly', 'Penguins can fly', 'Penguins might fly', 'Cannot determine'],
      },
      {
        q: 'If X implies Y, and Y implies Z, then...',
        a: 'X implies Z',
        options: ['X implies Z', 'Z implies X', 'X equals Z', 'Cannot determine'],
      },
    ],
  };

  const questions = logicQuestions[difficulty];
  const selected = questions[Math.floor(Math.random() * questions.length)];

  const shuffledOptions = shuffleArray([...selected.options]);
  const correctIndex = shuffledOptions.indexOf(selected.a);

  return {
    id,
    question: selected.q,
    options: shuffledOptions,
    correctAnswer: correctIndex,
    difficulty,
  };
};

const generateWordPuzzle = (difficulty: Difficulty, id: number): Puzzle => {
  const wordQuestions: Record<Difficulty, { q: string; a: string; options: string[] }[]> = {
    easy: [
      {
        q: 'What is the opposite of "hot"?',
        a: 'Cold',
        options: ['Cold', 'Warm', 'Cool', 'Freezing'],
      },
      {
        q: 'What rhymes with "cat"?',
        a: 'Hat',
        options: ['Hat', 'Dog', 'Bird', 'Fish'],
      },
      {
        q: 'What is the opposite of "big"?',
        a: 'Small',
        options: ['Small', 'Large', 'Huge', 'Tiny'],
      },
    ],
    normal: [
      {
        q: 'What is a synonym for "happy"?',
        a: 'Joyful',
        options: ['Joyful', 'Sad', 'Angry', 'Tired'],
      },
      {
        q: 'What word means "very large"?',
        a: 'Enormous',
        options: ['Enormous', 'Tiny', 'Medium', 'Small'],
      },
      {
        q: 'What is a synonym for "smart"?',
        a: 'Intelligent',
        options: ['Intelligent', 'Dumb', 'Slow', 'Fast'],
      },
    ],
    hard: [
      {
        q: 'What is the meaning of "ephemeral"?',
        a: 'Short-lived',
        options: ['Short-lived', 'Eternal', 'Complex', 'Simple'],
      },
      {
        q: 'What is a synonym for "meticulous"?',
        a: 'Careful',
        options: ['Careful', 'Sloppy', 'Quick', 'Slow'],
      },
    ],
  };

  const questions = wordQuestions[difficulty];
  const selected = questions[Math.floor(Math.random() * questions.length)];

  const shuffledOptions = shuffleArray([...selected.options]);
  const correctIndex = shuffledOptions.indexOf(selected.a);

  return {
    id,
    question: selected.q,
    options: shuffledOptions,
    correctAnswer: correctIndex,
    difficulty,
  };
};

const generateVisualPuzzle = (difficulty: Difficulty, id: number): Puzzle => {
  const visualQuestions: Record<Difficulty, { q: string; a: string; options: string[] }[]> = {
    easy: [
      {
        q: 'How many sides does a triangle have?',
        a: '3',
        options: ['3', '4', '5', '6'],
      },
      {
        q: 'What shape has 4 equal sides?',
        a: 'Square',
        options: ['Square', 'Triangle', 'Circle', 'Rectangle'],
      },
      {
        q: 'How many sides does a square have?',
        a: '4',
        options: ['4', '3', '5', '6'],
      },
    ],
    normal: [
      {
        q: 'If you rotate a square 90 degrees, how many times does it look the same?',
        a: '4',
        options: ['4', '2', '1', '8'],
      },
      {
        q: 'How many faces does a cube have?',
        a: '6',
        options: ['6', '4', '8', '12'],
      },
      {
        q: 'How many vertices does a cube have?',
        a: '8',
        options: ['8', '6', '4', '12'],
      },
    ],
    hard: [
      {
        q: 'In a 3D coordinate system, how many axes are there?',
        a: '3',
        options: ['3', '2', '4', '1'],
      },
      {
        q: 'How many edges does a cube have?',
        a: '12',
        options: ['12', '8', '6', '4'],
      },
    ],
  };

  const questions = visualQuestions[difficulty];
  const selected = questions[Math.floor(Math.random() * questions.length)];

  const shuffledOptions = shuffleArray([...selected.options]);
  const correctIndex = shuffledOptions.indexOf(selected.a);

  return {
    id,
    question: selected.q,
    options: shuffledOptions,
    correctAnswer: correctIndex,
    difficulty,
  };
};

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
