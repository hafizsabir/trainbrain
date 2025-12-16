export interface PuzzleType {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface DifficultyLevel {
  easy: string;
  normal: string;
  hard: string;
}

export const PUZZLE_TYPES: Record<string, PuzzleType> = {
  MEMORY: {
    id: 'memory',
    name: 'Memory Match',
    icon: '🧠',
    description: 'Test your memory by matching pairs',
    color: '#8b5cf6',
  },
  MATH: {
    id: 'math',
    name: 'Math Challenge',
    icon: '🔢',
    description: 'Solve mathematical problems',
    color: '#3b82f6',
  },
  PATTERN: {
    id: 'pattern',
    name: 'Pattern Recognition',
    icon: '🔍',
    description: 'Identify and complete patterns',
    color: '#10b981',
  },
  LOGIC: {
    id: 'logic',
    name: 'Logic Puzzle',
    icon: '🧩',
    description: 'Solve logical reasoning problems',
    color: '#f59e0b',
  },
  WORD: {
    id: 'word',
    name: 'Word Puzzle',
    icon: '📝',
    description: 'Word games and vocabulary',
    color: '#ef4444',
  },
  VISUAL: {
    id: 'visual',
    name: 'Visual Puzzle',
    icon: '👁️',
    description: 'Visual perception challenges',
    color: '#ec4899',
  },
};

export const DIFFICULTY_LEVELS = {
  EASY: 'easy',
  NORMAL: 'normal',
  HARD: 'hard',
} as const;

export type Difficulty = typeof DIFFICULTY_LEVELS[keyof typeof DIFFICULTY_LEVELS];

export const PUZZLES_PER_ROUND = 10;

