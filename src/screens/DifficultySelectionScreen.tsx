import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { DifficultySelectionScreenProps } from '../types/navigation';
import { DIFFICULTY_LEVELS, Difficulty } from '../constants/puzzleTypes';
import DifficultyButton from '../components/DifficultyButton';

const DifficultySelectionScreen: React.FC<DifficultySelectionScreenProps> = ({
  route,
  navigation,
}) => {
  const { puzzleType } = route.params;

  const handleDifficultyPress = (difficulty: Difficulty) => {
    navigation.navigate('Puzzle', {
      puzzleType,
      difficulty,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>{puzzleType.icon}</Text>
        <Text style={styles.title}>{puzzleType.name}</Text>
        <Text style={styles.description}>{puzzleType.description}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.selectText}>Select Difficulty Level</Text>
        <DifficultyButton
          difficulty={DIFFICULTY_LEVELS.EASY}
          onPress={() => handleDifficultyPress(DIFFICULTY_LEVELS.EASY)}
        />
        <DifficultyButton
          difficulty={DIFFICULTY_LEVELS.NORMAL}
          onPress={() => handleDifficultyPress(DIFFICULTY_LEVELS.NORMAL)}
        />
        <DifficultyButton
          difficulty={DIFFICULTY_LEVELS.HARD}
          onPress={() => handleDifficultyPress(DIFFICULTY_LEVELS.HARD)}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    padding: 24,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  icon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingTop: 32,
  },
  selectText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 24,
  },
});

export default DifficultySelectionScreen;

