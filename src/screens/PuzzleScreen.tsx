import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { PuzzleScreenProps } from '../types/navigation';
import { generatePuzzles } from '../utils/puzzleGenerator';
import { PuzzleSession } from '../types/puzzle';
import PuzzleQuestion from '../components/PuzzleQuestion';
import { PUZZLES_PER_ROUND } from '../constants/puzzleTypes';

const PuzzleScreen: React.FC<PuzzleScreenProps> = ({ route, navigation }) => {
  const { puzzleType, difficulty } = route.params;
  const [session, setSession] = useState<PuzzleSession | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  useEffect(() => {
    const puzzles = generatePuzzles(puzzleType, difficulty);
    setSession({
      puzzles,
      currentPuzzleIndex: 0,
      score: 0,
      totalPuzzles: PUZZLES_PER_ROUND,
    });
  }, [puzzleType, difficulty]);

  const handleAnswer = (answerIndex: number) => {
    if (hasAnswered || !session) return;

    setSelectedAnswer(answerIndex);
    setHasAnswered(true);
  };

  const handleNext = () => {
    if (!session) return;

    const currentPuzzle = session.puzzles[session.currentPuzzleIndex];
    const isCorrect = selectedAnswer === currentPuzzle.correctAnswer;
    const newScore = isCorrect ? session.score + 1 : session.score;
    const nextIndex = session.currentPuzzleIndex + 1;

    if (nextIndex >= session.totalPuzzles) {
      // Game finished
      Alert.alert(
        'Round Complete!',
        `You scored ${newScore} out of ${session.totalPuzzles}!\n\n${newScore === session.totalPuzzles ? 'Perfect! 🎉' : newScore >= session.totalPuzzles * 0.7 ? 'Great job! 👍' : 'Keep practicing! 💪'}`,
        [
          {
            text: 'Play Again',
            onPress: () => {
              const newPuzzles = generatePuzzles(puzzleType, difficulty);
              setSession({
                puzzles: newPuzzles,
                currentPuzzleIndex: 0,
                score: 0,
                totalPuzzles: PUZZLES_PER_ROUND,
              });
              setSelectedAnswer(null);
              setHasAnswered(false);
            },
          },
          {
            text: 'Go Home',
            onPress: () => navigation.navigate('Home'),
            style: 'cancel',
          },
        ]
      );
    } else {
      setSession({
        ...session,
        currentPuzzleIndex: nextIndex,
        score: newScore,
      });
      setSelectedAnswer(null);
      setHasAnswered(false);
    }
  };

  if (!session) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading puzzles...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const currentPuzzle = session.puzzles[session.currentPuzzleIndex];
  const isCorrect = selectedAnswer === currentPuzzle.correctAnswer;
  const progress = ((session.currentPuzzleIndex + 1) / session.totalPuzzles) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.score}>
            Score: {session.score}/{session.currentPuzzleIndex + (hasAnswered ? 1 : 0)}
          </Text>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          Puzzle {session.currentPuzzleIndex + 1} of {session.totalPuzzles}
        </Text>
      </View>

      <View style={styles.content}>
        <PuzzleQuestion
          puzzle={currentPuzzle}
          onAnswer={handleAnswer}
          selectedAnswer={selectedAnswer}
        />

        {hasAnswered && (
          <View style={styles.feedbackContainer}>
            <Text
              style={[
                styles.feedbackText,
                isCorrect ? styles.correctFeedback : styles.incorrectFeedback,
              ]}
            >
              {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </Text>
            {!isCorrect && (
              <Text style={styles.correctAnswerText}>
                Correct answer: {currentPuzzle.options[currentPuzzle.correctAnswer]}
              </Text>
            )}
            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleNext}
              activeOpacity={0.7}
            >
              <Text style={styles.nextButtonText}>
                {session.currentPuzzleIndex + 1 >= session.totalPuzzles
                  ? 'Finish'
                  : 'Next Puzzle'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#6b7280',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '600',
  },
  score: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  feedbackContainer: {
    marginTop: 24,
    padding: 20,
    alignItems: 'center',
  },
  feedbackText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  correctFeedback: {
    color: '#10b981',
  },
  incorrectFeedback: {
    color: '#ef4444',
  },
  correctAnswerText: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 20,
  },
  nextButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    minWidth: 200,
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default PuzzleScreen;

