import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { lessons } from '../data/lessons';
import { Sound } from '../types';
import { speakInstruction, speakLetter } from '../utils/speech';

export const LessonScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const { lessonId } = route.params;
  const lesson = lessons.find((l) => l.id === lessonId);
  const [currentSoundIndex, setCurrentSoundIndex] = useState(0);

  useEffect(() => {
    if (lesson) {
      speakInstruction(`Leçon : ${lesson.title}. Écoute bien les sons.`);
    }
  }, [lesson]);

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text>Leçon introuvable</Text>
      </View>
    );
  }

  const currentSound = lesson.sounds[currentSoundIndex];

  const handleSoundPress = (sound: Sound) => {
    speakLetter(sound.letter);
  };

  const handleNext = () => {
    if (currentSoundIndex < lesson.sounds.length - 1) {
      setCurrentSoundIndex(currentSoundIndex + 1);
    } else {
      navigation.navigate('Exercise', { lessonId });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.progress}>
          Son {currentSoundIndex + 1} / {lesson.sounds.length}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.soundCard}>
          <TouchableOpacity
            style={styles.letterButton}
            onPress={() => handleSoundPress(currentSound)}
          >
            <Text style={styles.letter}>{currentSound.letter}</Text>
          </TouchableOpacity>
          <Text style={styles.soundLabel}>Son: {currentSound.sound}</Text>
          <Text style={styles.example}>Exemple: {currentSound.example}</Text>
        </View>

        <View style={styles.allSounds}>
          <Text style={styles.allSoundsTitle}>Tous les sons de cette leçon:</Text>
          <View style={styles.soundsGrid}>
            {lesson.sounds.map((sound) => (
              <TouchableOpacity
                key={sound.id}
                style={styles.miniSoundButton}
                onPress={() => handleSoundPress(sound)}
              >
                <Text style={styles.miniLetter}>{sound.letter}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>
            {currentSoundIndex < lesson.sounds.length - 1 ? 'Suivant ➡️' : 'Faire les exercices 🎯'}
          </Text>
        </TouchableOpacity>
      </View>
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
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  soundCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    width: '100%',
    marginBottom: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  letterButton: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  letter: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  soundLabel: {
    fontSize: 20,
    color: '#666',
    marginBottom: 8,
  },
  example: {
    fontSize: 18,
    color: '#999',
  },
  allSounds: {
    width: '100%',
  },
  allSoundsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  soundsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  miniSoundButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  miniLetter: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2196F3',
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
