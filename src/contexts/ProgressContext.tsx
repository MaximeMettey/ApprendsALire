import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProgress } from '../types';

interface ProgressContextType {
  progress: UserProgress;
  completeLesson: (lessonId: string, stars: number) => Promise<void>;
  resetProgress: () => Promise<void>;
  addBadge: (badge: string) => Promise<void>;
}

const defaultProgress: UserProgress = {
  lessonsCompleted: [],
  totalStars: 0,
  currentLevel: 1,
  badges: [],
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const saved = await AsyncStorage.getItem('userProgress');
      if (saved) {
        setProgress(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erreur lors du chargement de la progression', error);
    }
  };

  const saveProgress = async (newProgress: UserProgress) => {
    try {
      await AsyncStorage.setItem('userProgress', JSON.stringify(newProgress));
      setProgress(newProgress);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de la progression', error);
    }
  };

  const completeLesson = async (lessonId: string, stars: number) => {
    const newProgress = { ...progress };

    if (!newProgress.lessonsCompleted.includes(lessonId)) {
      newProgress.lessonsCompleted.push(lessonId);
    }

    newProgress.totalStars += stars;

    // Déverrouiller le niveau suivant tous les 2 leçons complétées
    const completedCount = newProgress.lessonsCompleted.length;
    newProgress.currentLevel = Math.floor(completedCount / 2) + 1;

    await saveProgress(newProgress);
  };

  const addBadge = async (badge: string) => {
    if (!progress.badges.includes(badge)) {
      const newProgress = {
        ...progress,
        badges: [...progress.badges, badge],
      };
      await saveProgress(newProgress);
    }
  };

  const resetProgress = async () => {
    await saveProgress(defaultProgress);
  };

  return (
    <ProgressContext.Provider value={{ progress, completeLesson, resetProgress, addBadge }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress doit être utilisé dans un ProgressProvider');
  }
  return context;
};
