import * as Speech from 'expo-speech';

export const speak = async (text: string, options?: Speech.SpeechOptions) => {
  const isSpeaking = await Speech.isSpeakingAsync();
  if (isSpeaking) {
    await Speech.stop();
  }

  Speech.speak(text, {
    language: 'fr-FR',
    pitch: 1.2,
    rate: 0.75,
    ...options,
  });
};

export const speakInstruction = (instruction: string) => {
  speak(instruction, { pitch: 1.0, rate: 0.8 });
};

export const speakLetter = (letter: string) => {
  speak(letter, { pitch: 1.3, rate: 0.6 });
};

export const speakWord = (word: string) => {
  speak(word, { pitch: 1.1, rate: 0.7 });
};

export const stopSpeaking = async () => {
  await Speech.stop();
};
