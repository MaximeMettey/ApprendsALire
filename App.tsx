import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ProgressProvider } from './src/contexts/ProgressContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import 'react-native-gesture-handler';

export default function App() {
  return (
    <ProgressProvider>
      <StatusBar style="auto" />
      <AppNavigator />
    </ProgressProvider>
  );
}
