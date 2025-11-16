import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface ExerciseCardProps {
  option: string;
  onPress: () => void;
  isSelected?: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  option,
  onPress,
  isSelected,
  isCorrect,
  isWrong,
}) => {
  const getBackgroundColor = () => {
    if (isCorrect) return '#4CAF50';
    if (isWrong) return '#F44336';
    if (isSelected) return '#2196F3';
    return '#FFFFFF';
  };

  const getTextColor = () => {
    if (isCorrect || isWrong || isSelected) return '#FFFFFF';
    return '#000000';
  };

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: getBackgroundColor() }]}
      onPress={onPress}
      disabled={isCorrect || isWrong}
    >
      <Text style={[styles.text, { color: getTextColor() }]}>{option}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 24,
    borderRadius: 16,
    marginVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  text: {
    fontSize: 32,
    fontWeight: 'bold',
  },
});
