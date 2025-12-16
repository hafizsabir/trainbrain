import { Puzzle, PuzzleSession } from '../types/puzzle';
import { PuzzleType, Difficulty, PUZZLES_PER_ROUND } from '../constants/puzzleTypes';

export const generatePuzzles = (
  puzzleType: PuzzleType,
  difficulty: Difficulty,
): Puzzle[] => {
  const puzzles: Puzzle[] = [];
  
  for (let i = 0; i < PUZZLES_PER_ROUND; i++) {
    puzzles.push(generatePuzzle(puzzleType, difficulty, i + 1));
  }
  
  return puzzles;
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

  return {
    id,
    question: `What is ${num1} ${operation} ${num2}?`,
    options: shuffleArray(options.map(String)),
    correctAnswer: options.indexOf(answer),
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

  const options: string[] = [];
  options.push(sequence.join(' - '));
  
  while (options.length < 4) {
    const wrongSeq: number[] = [];
    for (let i = 0; i < config.length; i++) {
      wrongSeq.push(Math.floor(Math.random() * config.range) + 1);
    }
    const wrongAnswer = wrongSeq.join(' - ');
    if (wrongAnswer !== options[0] && !options.includes(wrongAnswer)) {
      options.push(wrongAnswer);
    }
  }

  return {
    id,
    question: `Remember this sequence: ${sequence.join(' - ')}. What was the sequence?`,
    options: shuffleArray(options),
    correctAnswer: 0,
    difficulty,
  };
};

const generatePatternPuzzle = (difficulty: Difficulty, id: number): Puzzle => {
  const patterns: Record<Difficulty, { pattern: number[]; next: number }>[] = {
    easy: [
      { pattern: [2, 4, 6], next: 8 },
      { pattern: [1, 3, 5], next: 7 },
      { pattern: [5, 10, 15], next: 20 },
    ],
    normal: [
      { pattern: [2, 4, 8], next: 16 },
      { pattern: [1, 4, 9], next: 16 },
      { pattern: [3, 6, 12], next: 24 },
    ],
    hard: [
      { pattern: [1, 1, 2, 3], next: 5 },
      { pattern: [2, 6, 18], next: 54 },
      { pattern: [1, 4, 9, 16], next: 25 },
    ],
  };

  const patternSet = patterns[difficulty];
  const selected = patternSet[Math.floor(Math.random() * patternSet.length)];

  const options: number[] = [selected.next];
  while (options.length < 4) {
    const wrong = selected.next + (Math.floor(Math.random() * 10) - 5);
    if (wrong !== selected.next && wrong > 0 && !options.includes(wrong)) {
      options.push(wrong);
    }
  }

  return {
    id,
    question: `What comes next: ${selected.pattern.join(', ')}?`,
    options: shuffleArray(options.map(String)),
    correctAnswer: options.indexOf(selected.next),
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
    ],
    hard: [
      {
        q: 'If no birds can fly, and penguins are birds, then...',
        a: 'Penguins cannot fly',
        options: ['Penguins cannot fly', 'Penguins can fly', 'Penguins might fly', 'Cannot determine'],
      },
    ],
  };

  const questions = logicQuestions[difficulty];
  const selected = questions[Math.floor(Math.random() * questions.length)];

  return {
    id,
    question: selected.q,
    options: shuffleArray([...selected.options]),
    correctAnswer: shuffleArray([...selected.options]).indexOf(selected.a),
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
    ],
    hard: [
      {
        q: 'What is the meaning of "ephemeral"?',
        a: 'Short-lived',
        options: ['Short-lived', 'Eternal', 'Complex', 'Simple'],
      },
    ],
  };

  const questions = wordQuestions[difficulty];
  const selected = questions[Math.floor(Math.random() * questions.length)];

  return {
    id,
    question: selected.q,
    options: shuffleArray([...selected.options]),
    correctAnswer: shuffleArray([...selected.options]).indexOf(selected.a),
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
    ],
    hard: [
      {
        q: 'In a 3D coordinate system, how many axes are there?',
        a: '3',
        options: ['3', '2', '4', '1'],
      },
    ],
  };

  const questions = visualQuestions[difficulty];
  const selected = questions[Math.floor(Math.random() * questions.length)];

  return {
    id,
    question: selected.q,
    options: shuffleArray([...selected.options]),
    correctAnswer: shuffleArray([...selected.options]).indexOf(selected.a),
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

