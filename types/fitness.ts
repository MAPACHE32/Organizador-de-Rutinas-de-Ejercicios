// Tipos para la estructura de datos de Firebase

export interface User {
  id: string;
  email: string;
  displayName: string;
  createdAt: Date;
  preferences: {
    units: 'metric' | 'imperial';
    defaultRestTime: number;
    soundEnabled: boolean;
    vibrationEnabled: boolean;
  };
  profile?: UserProfile;
}

export interface UserProfile {
  currentWeight: number;
  targetWeight: number;
  height: number;
  age: number;
  gender: 'male' | 'female' | 'other';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'lose_weight' | 'maintain_weight' | 'gain_weight' | 'build_muscle';
  weeklyWeightGoal?: number; // kg per week
  updatedAt: Date;
}

export interface Exercise {
  id: string;
  name: string;
  bodyPart: string;
  equipment: string;
  gifUrl: string;
  target: string;
  secondaryMuscles: string[];
  instructions: string[];
}

export interface RoutineExercise {
  exerciseId: string;
  exercise: Exercise;
  sets: number;
  reps: number;
  weight?: number;
  restTime: number; // seconds
  exerciseType: 'reps' | 'time' | 'distance'; // Tipo de ejercicio
  duration?: number; // Para ejercicios de tiempo (segundos)
  distance?: number; // Para ejercicios de distancia (metros)
  notes?: string;
}

export interface Routine {
  id: string;
  name: string;
  description?: string;
  exercises: RoutineExercise[];
  estimatedDuration: number; // minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: 'strength' | 'cardio' | 'flexibility' | 'mixed';
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

export interface WorkoutExercise {
  exerciseId: string;
  exercise: Exercise;
  sets: WorkoutSet[];
  notes?: string;
}

export interface WorkoutSet {
  setNumber: number;
  reps: number;
  weight?: number;
  completed: boolean;
  restTime?: number; // seconds
}

export interface WorkoutSession {
  id: string;
  routineId: string;
  routine: Routine;
  startTime: Date;
  endTime?: Date;
  exercises: WorkoutExercise[];
  totalDuration?: number; // minutes
  caloriesBurned?: number;
  notes?: string;
  userId: string;
}

export interface ProgressRecord {
  id: string;
  userId: string;
  exerciseId: string;
  exercise: Exercise;
  date: Date;
  maxWeight?: number;
  maxReps?: number;
  volume?: number; // total weight * reps
  personalRecord?: boolean;
}
