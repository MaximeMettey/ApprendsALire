import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Lesson } from '../types';
import { StarRating } from './StarRating';

interface LessonCardProps {
  lesson: Lesson;
  isLocked: boolean;
  onPress: () => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, isLocked, onPress }) => {
  const getGradientColors = () => {
    if (isLocked) return ['#CCCCCC', '#999999'];
    if (lesson.completed) return ['#4CAF50', '#45a049'];
    return ['#2196F3', '#1976D2'];
  };

  return (
    <TouchableOpacity onPress={onPress} disabled={isLocked} style={styles.container}>
      <LinearGradient colors={getGradientColors()} style={styles.gradient}>
        <View style={styles.content}>
          <Text style={styles.level}>Niveau {lesson.level}</Text>
          <Text style={styles.title}>{lesson.title}</Text>
          {lesson.completed && <StarRating stars={lesson.stars} />}
          {isLocked && <Text style={styles.locked}>🔒 Bloqué</Text>}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  gradient: {
    padding: 20,
  },
  content: {
    gap: 8,
  },
  level: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    opacity: 0.9,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  locked: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.8,
  },
});
