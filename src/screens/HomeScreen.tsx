import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { HomeScreenProps } from '../types/navigation';
import { PUZZLE_TYPES } from '../constants/puzzleTypes';
import PuzzleCard from '../components/PuzzleCard';

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const handlePuzzlePress = (puzzleType: typeof PUZZLE_TYPES[keyof typeof PUZZLE_TYPES]) => {
    navigation.navigate('DifficultySelection', { puzzleType });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TrainBrain</Text>
        <Text style={styles.subtitle}>Challenge your cognitive skills</Text>
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {Object.values(PUZZLE_TYPES).map((puzzleType) => (
          <PuzzleCard
            key={puzzleType.id}
            puzzleType={puzzleType}
            onPress={() => handlePuzzlePress(puzzleType)}
          />
        ))}
      </ScrollView>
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
    backgroundColor: '#6366f1',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e7ff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
  },
});

export default HomeScreen;

