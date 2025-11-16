import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useProgress } from '../contexts/ProgressContext';
import { lessons } from '../data/lessons';
import { LessonCard } from '../components/LessonCard';
import { speakInstruction } from '../utils/speech';

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { progress } = useProgress();

  useEffect(() => {
    speakInstruction('Bienvenue ! Choisis une leçon pour apprendre à lire.');
  }, []);

  const isLessonLocked = (lessonLevel: number) => {
    return lessonLevel > progress.currentLevel;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Apprends à Lire 📚</Text>
        <View style={styles.stats}>
          <Text style={styles.statsText}>⭐ {progress.totalStars} étoiles</Text>
          <Text style={styles.statsText}>📊 Niveau {progress.currentLevel}</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Mes leçons</Text>
        {lessons.map((lesson) => {
          const completed = progress.lessonsCompleted.includes(lesson.id);
          const locked = isLessonLocked(lesson.level);

          return (
            <LessonCard
              key={lesson.id}
              lesson={{ ...lesson, completed, stars: completed ? 3 : 0 }}
              isLocked={locked}
              onPress={() => navigation.navigate('Lesson', { lessonId: lesson.id })}
            />
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  stats: {
    flexDirection: 'row',
    gap: 16,
  },
  statsText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
});
