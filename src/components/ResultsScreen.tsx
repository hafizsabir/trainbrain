import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import Confetti from './Confetti';

interface ResultsScreenProps {
  score: number;
  totalPuzzles: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

const { width, height } = Dimensions.get('window');

const ResultsScreen: React.FC<ResultsScreenProps> = ({
  score,
  totalPuzzles,
  onPlayAgain,
  onGoHome,
}) => {
  const [showConfetti, setShowConfetti] = useState(true);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const percentage = (score / totalPuzzles) * 100;
  const isPerfect = score === totalPuzzles;
  const isGreat = percentage >= 70;

  return (
    <View style={styles.container}>
      {showConfetti && (
        <Confetti
          onComplete={() => {
            setTimeout(() => setShowConfetti(false), 1000);
          }}
        />
      )}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>
            {isPerfect ? '🎉' : isGreat ? '👍' : '💪'}
          </Text>
        </View>
        <Text style={styles.title}>Round Complete!</Text>
        <Text style={styles.scoreText}>
          {score} / {totalPuzzles}
        </Text>
        <Text style={styles.percentage}>{Math.round(percentage)}%</Text>
        <Text style={styles.message}>
          {isPerfect
            ? 'Perfect Score! 🎉'
            : isGreat
            ? 'Great Job! 👍'
            : 'Keep Practicing! 💪'}
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.playAgainButton]}
            onPress={onPlayAgain}
            activeOpacity={0.7}
          >
            <Text style={styles.playAgainText}>Play Again</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.homeButton]}
            onPress={onGoHome}
            activeOpacity={0.7}
          >
            <Text style={styles.homeText}>Go Home</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    padding: width * 0.1,
    width: '100%',
    maxWidth: 500,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: Math.min(width * 0.08, 36),
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
    letterSpacing: 1,
  },
  scoreText: {
    fontSize: Math.min(width * 0.12, 56),
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 8,
  },
  percentage: {
    fontSize: Math.min(width * 0.08, 32),
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 24,
  },
  message: {
    fontSize: Math.min(width * 0.06, 24),
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '500',
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  button: {
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 32,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  playAgainButton: {
    backgroundColor: '#6366f1',
  },
  playAgainText: {
    color: '#ffffff',
    fontSize: Math.min(width * 0.05, 20),
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  homeButton: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  homeText: {
    color: '#6366f1',
    fontSize: Math.min(width * 0.05, 20),
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

export default ResultsScreen;

