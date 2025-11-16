import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { lessons } from '../data/lessons';
import { Exercise } from '../types';
import { ExerciseCard } from '../components/ExerciseCard';
import { useProgress } from '../contexts/ProgressContext';
import { speakInstruction, speakLetter, speakWord } from '../utils/speech';

export const ExerciseScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const { lessonId } = route.params;
  const lesson = lessons.find((l) => l.id === lessonId);
  const { completeLesson } = useProgress();

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (lesson) {
      const exercise = lesson.exercises[currentExerciseIndex];
      speakInstruction(exercise.question);
      if (exercise.audio) {
        setTimeout(() => speakLetter(exercise.audio!), 2000);
      }
    }
  }, [currentExerciseIndex, lesson]);

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text>Leçon introuvable</Text>
      </View>
    );
  }

  const currentExercise = lesson.exercises[currentExerciseIndex];

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    const correct = answer === currentExercise.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
      speakInstruction('Bravo ! Bonne réponse !');
    } else {
      speakInstruction('Essaie encore !');
    }
  };

  const handleNext = async () => {
    if (currentExerciseIndex < lesson.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      // Fin de la leçon
      const stars = Math.ceil((score / lesson.exercises.length) * 3);
      await completeLesson(lessonId, stars);
      navigation.navigate('Completion', { lessonId, stars, score, total: lesson.exercises.length });
    }
  };

  const handleRepeatAudio = () => {
    if (currentExercise.audio) {
      speakLetter(currentExercise.audio);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Exercice</Text>
        <Text style={styles.progress}>
          {currentExerciseIndex + 1} / {lesson.exercises.length}
        </Text>
        <Text style={styles.score}>Score: {score}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.questionContainer}>
          <Text style={styles.question}>{currentExercise.question}</Text>
          {currentExercise.audio && (
            <TouchableOpacity style={styles.speakerButton} onPress={handleRepeatAudio}>
              <Text style={styles.speakerIcon}>🔊</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.optionsContainer}>
          {currentExercise.options.map((option, index) => (
            <ExerciseCard
              key={index}
              option={option}
              onPress={() => handleAnswer(option)}
              isSelected={selectedAnswer === option}
              isCorrect={isCorrect === true && selectedAnswer === option}
              isWrong={isCorrect === false && selectedAnswer === option}
            />
          ))}
        </View>
      </View>

      {isCorrect && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>
              {currentExerciseIndex < lesson.exercises.length - 1 ? 'Suivant ➡️' : 'Terminer 🎉'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  progress: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  score: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  questionContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
  },
  question: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  speakerButton: {
    padding: 12,
  },
  speakerIcon: {
    fontSize: 40,
  },
  optionsContainer: {
    gap: 12,
  },
  footer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  nextButton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
