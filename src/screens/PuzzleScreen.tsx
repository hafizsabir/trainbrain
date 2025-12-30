import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { PuzzleScreenProps } from '../types/navigation';
import { generatePuzzles } from '../utils/puzzleGenerator';
import { PuzzleSession } from '../types/puzzle';
import PuzzleQuestion from '../components/PuzzleQuestion';
import Timer from '../components/Timer';
import Confetti from '../components/Confetti';
import ResultsScreen from '../components/ResultsScreen';
import { PUZZLES_PER_ROUND } from '../constants/puzzleTypes';

const { width } = Dimensions.get('window');

const PuzzleScreen: React.FC<PuzzleScreenProps> = ({ route, navigation }) => {
  const { puzzleType, difficulty } = route.params;
  const [session, setSession] = useState<PuzzleSession | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const [timerActive, setTimerActive] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const puzzles = generatePuzzles(puzzleType, difficulty);
    setSession({
      puzzles,
      currentPuzzleIndex: 0,
      score: 0,
      totalPuzzles: PUZZLES_PER_ROUND,
    });
    setTimeUp(false);
    setTimerActive(true);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setShowConfetti(false);
    setShowResults(false);
    
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [puzzleType, difficulty]);

  const handleTimeUp = () => {
    setTimeUp(true);
    setTimerActive(false);
    if (!hasAnswered && session) {
      setSelectedAnswer(-1);
      setHasAnswered(true);
    }
  };

  const handleAnswer = (answerIndex: number) => {
    if (hasAnswered || !session || timeUp) return;

    setSelectedAnswer(answerIndex);
    setHasAnswered(true);
    setTimerActive(false);

    // Show confetti if correct
    const currentPuzzle = session.puzzles[session.currentPuzzleIndex];
    if (answerIndex === currentPuzzle.correctAnswer) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const handlePrevious = () => {
    if (!session || session.currentPuzzleIndex === 0) return;

    const prevIndex = session.currentPuzzleIndex - 1;
    setSession({
      ...session,
      currentPuzzleIndex: prevIndex,
    });
    setSelectedAnswer(null);
    setHasAnswered(false);
    setTimeUp(false);
    setTimerActive(true);
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const handleNext = () => {
    if (!session) return;

    const currentPuzzle = session.puzzles[session.currentPuzzleIndex];
    const isCorrect = selectedAnswer === currentPuzzle.correctAnswer && selectedAnswer !== -1;
    const newScore = isCorrect ? session.score + 1 : session.score;
    const nextIndex = session.currentPuzzleIndex + 1;

    if (nextIndex >= session.totalPuzzles) {
      // Game finished - show results screen
      setSession({
        ...session,
        score: newScore,
        currentPuzzleIndex: nextIndex - 1,
      });
      setShowResults(true);
    } else {
      setSession({
        ...session,
        currentPuzzleIndex: nextIndex,
        score: newScore,
      });
      setSelectedAnswer(null);
      setHasAnswered(false);
      setTimeUp(false);
      setTimerActive(true);
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePlayAgain = () => {
    const newPuzzles = generatePuzzles(puzzleType, difficulty);
    setSession({
      puzzles: newPuzzles,
      currentPuzzleIndex: 0,
      score: 0,
      totalPuzzles: PUZZLES_PER_ROUND,
    });
    setSelectedAnswer(null);
    setHasAnswered(false);
    setTimeUp(false);
    setTimerActive(true);
    setShowResults(false);
    setShowConfetti(false);
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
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

  // Show results screen
  if (showResults) {
    return (
      <SafeAreaView style={styles.container}>
        <ResultsScreen
          score={session.score}
          totalPuzzles={session.totalPuzzles}
          onPlayAgain={handlePlayAgain}
          onGoHome={() => navigation.navigate('Home')}
        />
      </SafeAreaView>
    );
  }

  const currentPuzzle = session.puzzles[session.currentPuzzleIndex];
  const progress = ((session.currentPuzzleIndex + 1) / session.totalPuzzles) * 100;

  return (
    <SafeAreaView style={styles.container}>
      {showConfetti && <Confetti />}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreLabel}>Score</Text>
            <Text style={styles.score}>
              {session.score}/{session.currentPuzzleIndex + (hasAnswered ? 1 : 0)}
            </Text>
          </View>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          Puzzle {session.currentPuzzleIndex + 1} of {session.totalPuzzles}
        </Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          <Timer
            initialSeconds={60}
            onTimeUp={handleTimeUp}
            isActive={timerActive && !hasAnswered}
          />

          <View style={styles.puzzleContainer}>
            <PuzzleQuestion
              puzzle={currentPuzzle}
              onAnswer={handleAnswer}
              selectedAnswer={selectedAnswer}
              hasAnswered={hasAnswered}
            />
          </View>

          {hasAnswered && (
            <View style={styles.navigationContainer}>
              <View style={styles.navigationButtons}>
                {session.currentPuzzleIndex > 0 ? (
                  <>
                    <TouchableOpacity
                      style={styles.navButton}
                      onPress={handlePrevious}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.navButtonIcon}>←</Text>
                      <Text style={styles.navButtonText}>Previous</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.navButton, styles.navButtonPrimary]}
                      onPress={handleNext}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.navButtonTextPrimary}>
                        {session.currentPuzzleIndex + 1 >= session.totalPuzzles
                          ? 'Finish Round'
                          : 'Next Puzzle'}
                      </Text>
                      <Text style={styles.navButtonIconPrimary}>→</Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <TouchableOpacity
                    style={[styles.navButton, styles.navButtonPrimary, { flex: 1 }]}
                    onPress={handleNext}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.navButtonTextPrimary}>
                      {session.currentPuzzleIndex + 1 >= session.totalPuzzles
                        ? 'Finish Round'
                        : 'Next Puzzle'}
                    </Text>
                    <Text style={styles.navButtonIconPrimary}>→</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
  },
  loadingText: {
    fontSize: Math.min(width * 0.045, 18),
    color: '#6b7280',
    fontWeight: '500',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: Math.max(width * 0.04, 16),
    paddingTop: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    width: Math.max(width * 0.1, 40),
    height: Math.max(width * 0.1, 40),
    borderRadius: Math.max(width * 0.05, 20),
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: Math.min(width * 0.05, 20),
    color: '#6366f1',
    fontWeight: 'bold',
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  scoreLabel: {
    fontSize: Math.min(width * 0.03, 12),
    color: '#6b7280',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  score: {
    fontSize: Math.min(width * 0.05, 20),
    fontWeight: 'bold',
    color: '#6366f1',
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: '#e5e7eb',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 5,
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  progressText: {
    fontSize: Math.min(width * 0.032, 13),
    color: '#6b7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Math.max(width * 0.04, 16),
    paddingBottom: 40,
  },
  puzzleContainer: {
    marginTop: 8,
  },
  navigationContainer: {
    marginTop: 32,
    width: '100%',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    gap: Math.max(width * 0.03, 12),
  },
  navButton: {
    flex: 0.48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: Math.max(width * 0.04, 16),
    paddingHorizontal: Math.max(width * 0.05, 20),
    borderWidth: 2,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 56,
  },
  navButtonPrimary: {
    backgroundColor: '#6366f1',
    borderWidth: 0,
    flex: 0.48,
  },
  navButtonFullWidth: {
    flex: 1,
  },
  navButtonIcon: {
    fontSize: Math.min(width * 0.05, 20),
    color: '#6366f1',
    marginRight: 8,
    fontWeight: 'bold',
  },
  navButtonText: {
    color: '#6366f1',
    fontSize: Math.min(width * 0.04, 16),
    fontWeight: '600',
  },
  navButtonTextPrimary: {
    color: '#ffffff',
    fontSize: Math.min(width * 0.045, 18),
    fontWeight: 'bold',
    marginRight: 8,
    letterSpacing: 0.5,
  },
  navButtonIconPrimary: {
    fontSize: Math.min(width * 0.05, 20),
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default PuzzleScreen;
