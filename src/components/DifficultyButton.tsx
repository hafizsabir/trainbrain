import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Difficulty } from '../constants/puzzleTypes';

interface DifficultyButtonProps {
  difficulty: Difficulty;
  onPress: () => void;
}

const DifficultyButton: React.FC<DifficultyButtonProps> = ({ difficulty, onPress }) => {
  const getDifficultyInfo = (diff: Difficulty) => {
    switch (diff) {
      case 'easy':
        return {
          label: 'Easy',
          color: '#10b981',
          bgColor: '#f0fdf4',
          emoji: '🟢',
          description: 'Perfect for beginners',
        };
      case 'normal':
        return {
          label: 'Normal',
          color: '#f59e0b',
          bgColor: '#fffbeb',
          emoji: '🟡',
          description: 'Balanced challenge',
        };
      case 'hard':
        return {
          label: 'Hard',
          color: '#ef4444',
          bgColor: '#fef2f2',
          emoji: '🔴',
          description: 'For experts only',
        };
      default:
        return {
          label: 'Easy',
          color: '#10b981',
          bgColor: '#f0fdf4',
          emoji: '🟢',
          description: 'Perfect for beginners',
        };
    }
  };

  const info = getDifficultyInfo(difficulty);

  return (
    <TouchableOpacity
      style={[styles.button, { borderColor: info.color, backgroundColor: info.bgColor }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        <View style={styles.leftSection}>
          <Text style={styles.emoji}>{info.emoji}</Text>
          <View style={styles.textContainer}>
            <Text style={[styles.label, { color: info.color }]}>{info.label}</Text>
            <Text style={styles.description}>{info.description}</Text>
          </View>
        </View>
        <View style={[styles.arrowContainer, { backgroundColor: info.color }]}>
          <Text style={styles.arrow}>→</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    marginVertical: 6,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  emoji: {
    fontSize: 32,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  arrowContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  arrow: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default DifficultyButton;

