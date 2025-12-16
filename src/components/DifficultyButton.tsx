import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Difficulty } from '../constants/puzzleTypes';

interface DifficultyButtonProps {
  difficulty: Difficulty;
  onPress: () => void;
}

const DifficultyButton: React.FC<DifficultyButtonProps> = ({ difficulty, onPress }) => {
  const getDifficultyInfo = (diff: Difficulty) => {
    switch (diff) {
      case 'easy':
        return { label: 'Easy', color: '#10b981', emoji: '🟢' };
      case 'normal':
        return { label: 'Normal', color: '#f59e0b', emoji: '🟡' };
      case 'hard':
        return { label: 'Hard', color: '#ef4444', emoji: '🔴' };
      default:
        return { label: 'Easy', color: '#10b981', emoji: '🟢' };
    }
  };

  const info = getDifficultyInfo(difficulty);

  return (
    <TouchableOpacity
      style={[styles.button, { borderColor: info.color }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.emoji}>{info.emoji}</Text>
      <Text style={[styles.label, { color: info.color }]}>{info.label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emoji: {
    fontSize: 24,
    marginRight: 12,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default DifficultyButton;

