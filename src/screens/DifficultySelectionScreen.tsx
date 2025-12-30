import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Animated,
} from 'react-native';
import { DifficultySelectionScreenProps } from '../types/navigation';
import { DIFFICULTY_LEVELS, Difficulty } from '../constants/puzzleTypes';
import DifficultyButton from '../components/DifficultyButton';

const DifficultySelectionScreen: React.FC<DifficultySelectionScreenProps> = ({
  route,
  navigation,
}) => {
  const { puzzleType } = route.params;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleDifficultyPress = (difficulty: Difficulty) => {
    navigation.navigate('Puzzle', {
      puzzleType,
      difficulty,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
          styles.header,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{puzzleType.icon}</Text>
        </View>
        <Text style={styles.title}>{puzzleType.name}</Text>
        <Text style={styles.description}>{puzzleType.description}</Text>
      </Animated.View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.selectContainer}>
            <Text style={styles.selectText}>Choose Your Challenge</Text>
            <Text style={styles.selectSubtext}>Select a difficulty level to begin</Text>
          </View>
          <View style={styles.buttonsContainer}>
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
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  header: {
    padding: 32,
    paddingTop: 24,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 8,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f4f8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  icon: {
    fontSize: 56,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  content: {
    paddingTop: 32,
  },
  selectContainer: {
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  selectText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  selectSubtext: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
  },
  buttonsContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
});

export default DifficultySelectionScreen;

