import { Difficulty } from '../constants/puzzleTypes';

export interface Puzzle {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
}

export interface PuzzleSession {
  puzzles: Puzzle[];
  currentPuzzleIndex: number;
  score: number;
  totalPuzzles: number;
}

