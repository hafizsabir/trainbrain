import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Puzzle } from '../types/puzzle';

interface PuzzleQuestionProps {
  puzzle: Puzzle;
  onAnswer: (answerIndex: number) => void;
  selectedAnswer: number | null;
}

const PuzzleQuestion: React.FC<PuzzleQuestionProps> = ({
  puzzle,
  onAnswer,
  selectedAnswer,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.question}>{puzzle.question}</Text>
      <View style={styles.optionsContainer}>
        {puzzle.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.option,
              selectedAnswer === index && styles.selectedOption,
            ]}
            onPress={() => onAnswer(index)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.optionText,
                selectedAnswer === index && styles.selectedOptionText,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  question: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 24,
    textAlign: 'center',
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedOption: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  optionText: {
    fontSize: 16,
    color: '#1f2937',
    textAlign: 'center',
  },
  selectedOptionText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default PuzzleQuestion;

