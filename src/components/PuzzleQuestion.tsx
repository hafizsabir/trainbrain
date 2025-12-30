import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Puzzle } from '../types/puzzle';

interface PuzzleQuestionProps {
  puzzle: Puzzle;
  onAnswer: (answerIndex: number) => void;
  selectedAnswer: number | null;
  hasAnswered: boolean;
}

const { width } = Dimensions.get('window');

const PuzzleQuestion: React.FC<PuzzleQuestionProps> = ({
  puzzle,
  onAnswer,
  selectedAnswer,
  hasAnswered,
}) => {
  const getOptionStyle = (index: number) => {
    const baseStyle = [styles.option];
    
    if (!hasAnswered) {
      if (selectedAnswer === index) {
        baseStyle.push(styles.selectedOption);
      }
    } else {
      // After answering, show correct/wrong feedback but keep same size
      if (index === puzzle.correctAnswer) {
        baseStyle.push(styles.correctOption);
      } else if (selectedAnswer === index && index !== puzzle.correctAnswer) {
        baseStyle.push(styles.incorrectOption);
      }
    }
    
    return baseStyle;
  };

  const getOptionTextStyle = (index: number) => {
    if (!hasAnswered) {
      return selectedAnswer === index ? styles.selectedOptionText : styles.optionText;
    }

    if (index === puzzle.correctAnswer) {
      return styles.correctOptionText;
    }
    if (selectedAnswer === index && index !== puzzle.correctAnswer) {
      return styles.incorrectOptionText;
    }
    return styles.optionText;
  };

  const getOptionIcon = (index: number) => {
    if (!hasAnswered) return null;

    if (index === puzzle.correctAnswer) {
      return <Text style={styles.optionIcon}>✓</Text>;
    }
    if (selectedAnswer === index && index !== puzzle.correctAnswer) {
      return <Text style={styles.optionIcon}>✗</Text>;
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{puzzle.question}</Text>
      <View style={styles.optionsContainer}>
        {puzzle.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={getOptionStyle(index)}
            onPress={() => !hasAnswered && onAnswer(index)}
            activeOpacity={hasAnswered ? 1 : 0.7}
            disabled={hasAnswered}
          >
            <View style={styles.optionContent}>
              {getOptionIcon(index)}
              <Text style={getOptionTextStyle(index)}>
                {option}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: width * 0.05,
  },
  question: {
    fontSize: Math.min(width * 0.06, 24),
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 32,
    letterSpacing: 0.3,
  },
  optionsContainer: {
    gap: 16,
  },
  option: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    minHeight: 60,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedOption: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
    shadowColor: '#6366f1',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  correctOption: {
    backgroundColor: '#f0fdf4',
    borderColor: '#10b981',
    borderWidth: 2,
    shadowColor: '#10b981',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  incorrectOption: {
    backgroundColor: '#fef2f2',
    borderColor: '#ef4444',
    borderWidth: 2,
    shadowColor: '#ef4444',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: 20,
  },
  optionIcon: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  optionText: {
    fontSize: Math.min(width * 0.045, 18),
    color: '#1f2937',
    textAlign: 'center',
    fontWeight: '500',
    flex: 1,
  },
  selectedOptionText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: Math.min(width * 0.045, 18),
    textAlign: 'center',
    flex: 1,
  },
  correctOptionText: {
    color: '#10b981',
    fontWeight: 'bold',
    fontSize: Math.min(width * 0.045, 18),
    textAlign: 'center',
    flex: 1,
  },
  incorrectOptionText: {
    color: '#ef4444',
    fontWeight: 'bold',
    fontSize: Math.min(width * 0.045, 18),
    textAlign: 'center',
    flex: 1,
  },
});

export default PuzzleQuestion;
