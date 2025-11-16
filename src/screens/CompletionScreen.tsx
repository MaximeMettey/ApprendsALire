import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { StarRating } from '../components/StarRating';
import { speakInstruction } from '../utils/speech';

export const CompletionScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const { stars, score, total } = route.params;

  useEffect(() => {
    if (stars === 3) {
      speakInstruction('Excellent ! Tu as obtenu trois étoiles !');
    } else if (stars === 2) {
      speakInstruction('Très bien ! Continue comme ça !');
    } else {
      speakInstruction('Bravo ! Tu peux réessayer pour avoir plus d\'étoiles !');
    }
  }, [stars]);

  const getMessage = () => {
    if (stars === 3) return 'Parfait ! 🎉';
    if (stars === 2) return 'Très bien ! 👍';
    return 'Continue ! 💪';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Leçon terminée !</Text>

        <View style={styles.celebrationContainer}>
          <Text style={styles.celebration}>{getMessage()}</Text>
          <StarRating stars={stars} />
        </View>

        <View style={styles.scoreContainer}>
          <Text style={styles.scoreLabel}>Ton score</Text>
          <Text style={styles.scoreValue}>
            {score} / {total}
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.button, styles.homeButton]}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.buttonText}>Retour à l'accueil 🏠</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
  },
  celebrationContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    marginBottom: 30,
    width: '100%',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  celebration: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 20,
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  scoreLabel: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  buttonsContainer: {
    width: '100%',
    gap: 12,
  },
  button: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  homeButton: {
    backgroundColor: '#2196F3',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
