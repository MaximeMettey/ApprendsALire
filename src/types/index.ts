export type SoundType = 'vowel' | 'consonant' | 'complex';

export type ExerciseType = 'listen' | 'match' | 'spell' | 'read';

export interface Sound {
  id: string;
  letter: string;
  sound: string;
  example: string;
  type: SoundType;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  options: string[];
  correctAnswer: string;
  audio?: string;
}

export interface Lesson {
  id: string;
  title: string;
  level: number;
  sounds: Sound[];
  exercises: Exercise[];
  completed: boolean;
  stars: number;
}

export interface UserProgress {
  lessonsCompleted: string[];
  totalStars: number;
  currentLevel: number;
  badges: string[];
}
