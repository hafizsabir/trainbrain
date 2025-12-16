import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { PuzzleType } from '../constants/puzzleTypes';

interface PuzzleCardProps {
  puzzleType: PuzzleType;
  onPress: () => void;
}

const PuzzleCard: React.FC<PuzzleCardProps> = ({ puzzleType, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: puzzleType.color }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{puzzleType.icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{puzzleType.name}</Text>
        <Text style={styles.description}>{puzzleType.description}</Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
  },
  arrow: {
    fontSize: 20,
    color: '#9ca3af',
    marginLeft: 8,
  },
});

export default PuzzleCard;

