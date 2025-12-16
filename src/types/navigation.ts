import { StackScreenProps } from '@react-navigation/stack';
import { PuzzleType, Difficulty } from '../constants/puzzleTypes';

export type RootStackParamList = {
  Home: undefined;
  Puzzle: {
    puzzleType: PuzzleType;
    difficulty: Difficulty;
  };
  DifficultySelection: {
    puzzleType: PuzzleType;
  };
};

export type HomeScreenProps = StackScreenProps<RootStackParamList, 'Home'>;
export type PuzzleScreenProps = StackScreenProps<RootStackParamList, 'Puzzle'>;
export type DifficultySelectionScreenProps = StackScreenProps<RootStackParamList, 'DifficultySelection'>;

