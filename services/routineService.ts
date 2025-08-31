import { Exercise, Routine } from '@/types/fitness';
import { exerciseDBService } from './exerciseDBService';

// Mock exercises data - expanded library
const mockExercises: Exercise[] = [
  // Chest exercises
  {
    id: '1',
    name: 'Push-ups',
    bodyPart: 'chest',
    equipment: 'body weight',
    gifUrl: '',
    target: 'pectorals',
    secondaryMuscles: ['triceps', 'anterior deltoid'],
    instructions: ['Comienza en posición de plancha', 'Baja el cuerpo hasta el suelo', 'Empuja hacia arriba explosivamente'],
  },
  {
    id: '2',
    name: 'Bench Press',
    bodyPart: 'chest',
    equipment: 'barbell',
    gifUrl: '',
    target: 'pectorals',
    secondaryMuscles: ['triceps', 'anterior deltoid'],
    instructions: ['Acuéstate en el banco', 'Baja la barra al pecho', 'Presiona hacia arriba explosivamente'],
  },
  {
    id: '3',
    name: 'Dumbbell Flyes',
    bodyPart: 'chest',
    equipment: 'dumbbell',
    gifUrl: '',
    target: 'pectorals',
    secondaryMuscles: ['anterior deltoid'],
    instructions: ['Acuéstate en el banco con mancuernas', 'Baja en movimiento de arco', 'Aprieta el pecho en la parte superior'],
  },
  
  // Leg exercises
  {
    id: '4',
    name: 'Squats',
    bodyPart: 'legs',
    equipment: 'body weight',
    gifUrl: '',
    target: 'quadriceps',
    secondaryMuscles: ['glutes', 'hamstrings'],
    instructions: ['Párate con los pies al ancho de hombros', 'Baja en sentadilla', 'Regresa a la posición inicial'],
  },
  {
    id: '5',
    name: 'Deadlift',
    bodyPart: 'legs',
    equipment: 'barbell',
    gifUrl: '',
    target: 'hamstrings',
    secondaryMuscles: ['glutes', 'lower back', 'traps'],
    instructions: ['Párate con la barra sobre los pies', 'Inclínate desde las caderas', 'Empuja con los talones para levantarte'],
  },
  {
    id: '6',
    name: 'Lunges',
    bodyPart: 'legs',
    equipment: 'body weight',
    gifUrl: '',
    target: 'quadriceps',
    secondaryMuscles: ['glutes', 'hamstrings'],
    instructions: ['Da un paso adelante en estocada', 'Baja la rodilla trasera', 'Regresa a la posición inicial'],
  },
  
  // Back exercises
  {
    id: '7',
    name: 'Pull-ups',
    bodyPart: 'back',
    equipment: 'pull-up bar',
    gifUrl: '',
    target: 'latissimus dorsi',
    secondaryMuscles: ['biceps', 'rhomboids'],
    instructions: ['Cuélgate de la barra', 'Tira el cuerpo hacia arriba', 'Baja con control'],
  },
  {
    id: '8',
    name: 'Bent-over Row',
    bodyPart: 'back',
    equipment: 'barbell',
    gifUrl: '',
    target: 'latissimus dorsi',
    secondaryMuscles: ['rhomboids', 'biceps'],
    instructions: ['Inclínate con la barra', 'Tira la barra al pecho', 'Baja con control'],
  },
  {
    id: '9',
    name: 'Lat Pulldown',
    bodyPart: 'back',
    equipment: 'cable',
    gifUrl: '',
    target: 'latissimus dorsi',
    secondaryMuscles: ['biceps', 'rhomboids'],
    instructions: ['Siéntate en la máquina', 'Tira la barra al pecho', 'Controla el movimiento negativo'],
  },
  
  // Shoulder exercises
  {
    id: '10',
    name: 'Shoulder Press',
    bodyPart: 'shoulders',
    equipment: 'dumbbell',
    gifUrl: '',
    target: 'deltoids',
    secondaryMuscles: ['triceps'],
    instructions: ['Sostén las mancuernas a la altura de los hombros', 'Presiona hacia arriba', 'Baja con control'],
  },
  {
    id: '11',
    name: 'Lateral Raises',
    bodyPart: 'shoulders',
    equipment: 'dumbbell',
    gifUrl: '',
    target: 'deltoids',
    secondaryMuscles: [],
    instructions: ['Sostén las mancuernas a los lados', 'Levanta hasta la altura de los hombros', 'Baja lentamente'],
  },
  
  // Arms exercises
  {
    id: '12',
    name: 'Bicep Curls',
    bodyPart: 'arms',
    equipment: 'dumbbell',
    gifUrl: '',
    target: 'biceps',
    secondaryMuscles: [],
    instructions: ['Sostén las mancuernas a los lados', 'Flexiona hacia los hombros', 'Baja lentamente'],
  },
  {
    id: '13',
    name: 'Tricep Dips',
    bodyPart: 'arms',
    equipment: 'body weight',
    gifUrl: '',
    target: 'triceps',
    secondaryMuscles: ['chest', 'shoulders'],
    instructions: ['Posiciónate en el borde de una silla', 'Baja el cuerpo', 'Empuja hacia arriba'],
  },
  
  // Core exercises
  {
    id: '14',
    name: 'Plank',
    bodyPart: 'core',
    equipment: 'body weight',
    gifUrl: '',
    target: 'abs',
    secondaryMuscles: ['shoulders', 'glutes'],
    instructions: ['Mantén la posición de plancha', 'Mantén el cuerpo recto', 'Respira normalmente'],
  },
  {
    id: '15',
    name: 'Crunches',
    bodyPart: 'core',
    equipment: 'body weight',
    gifUrl: '',
    target: 'abs',
    secondaryMuscles: [],
    instructions: ['Acuéstate boca arriba', 'Levanta los hombros del suelo', 'Baja con control'],
  },
  
  // Cardio exercises
  {
    id: '16',
    name: 'Burpees',
    bodyPart: 'cardio',
    equipment: 'body weight',
    gifUrl: '',
    target: 'cardiovascular',
    secondaryMuscles: ['full body'],
    instructions: ['Comienza de pie', 'Baja a flexión', 'Salta hacia arriba'],
  },
  {
    id: '17',
    name: 'Mountain Climbers',
    bodyPart: 'cardio',
    equipment: 'body weight',
    gifUrl: '',
    target: 'cardiovascular',
    secondaryMuscles: ['core', 'shoulders'],
    instructions: ['Comienza en plancha', 'Alterna rodilla al pecho', 'Mantén ritmo rápido'],
  },
  {
    id: '18',
    name: 'Jumping Jacks',
    bodyPart: 'cardio',
    equipment: 'body weight',
    gifUrl: '',
    target: 'cardiovascular',
    secondaryMuscles: ['legs', 'shoulders'],
    instructions: ['Comienza con pies juntos', 'Salta separando pies y levantando brazos', 'Regresa al inicio'],
  },
];

// Mock routines data
let mockRoutines: Routine[] = [
  {
    id: '1',
    name: 'Pecho y Tríceps',
    description: 'Rutina enfocada en el desarrollo del pecho y tríceps',
    exercises: [
      {
        exerciseId: '1',
        exercise: mockExercises[0],
        sets: 3,
        reps: 12,
        restTime: 60,
      },
      {
        exerciseId: '2',
        exercise: mockExercises[1],
        sets: 4,
        reps: 8,
        restTime: 90,
      },
    ],
    estimatedDuration: 45,
    difficulty: 'intermediate',
    category: 'strength',
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 'mock-user',
  },
  {
    id: '2',
    name: 'Piernas Completas',
    description: 'Entrenamiento completo de piernas',
    exercises: [
      {
        exerciseId: '4',
        exercise: mockExercises[3],
        sets: 4,
        reps: 15,
        restTime: 90,
      },
      {
        exerciseId: '5',
        exercise: mockExercises[4],
        sets: 3,
        reps: 8,
        restTime: 120,
      },
    ],
    estimatedDuration: 60,
    difficulty: 'beginner',
    category: 'strength',
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 'mock-user',
  },
];

export const routineService = {
  // Get all routines for current user
  getUserRoutines: async (): Promise<Routine[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...mockRoutines]), 500);
    });
  },

  // Get routine by ID
  getRoutineById: async (id: string): Promise<Routine | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const routine = mockRoutines.find(r => r.id === id);
        resolve(routine || null);
      }, 300);
    });
  },

  // Create new routine
  createRoutine: async (routineData: Omit<Routine, 'id' | 'createdAt' | 'updatedAt' | 'userId'>): Promise<Routine> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newRoutine: Routine = {
          ...routineData,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
          userId: 'mock-user',
        };
        mockRoutines.push(newRoutine);
        resolve(newRoutine);
      }, 500);
    });
  },

  // Update routine
  updateRoutine: async (id: string, updates: Partial<Routine>): Promise<Routine | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockRoutines.findIndex(r => r.id === id);
        if (index === -1) {
          resolve(null);
          return;
        }
        
        mockRoutines[index] = {
          ...mockRoutines[index],
          ...updates,
          updatedAt: new Date(),
        };
        resolve(mockRoutines[index]);
      }, 500);
    });
  },

  // Delete routine
  deleteRoutine: async (id: string): Promise<boolean> => {
    console.log('📞 SERVICE: deleteRoutine called with ID:', id);
    console.log('📋 SERVICE: Current mockRoutines count:', mockRoutines.length);
    console.log('📋 SERVICE: Available routine IDs:', mockRoutines.map(r => r.id));
    
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('🔍 SERVICE: Searching for routine with ID:', id);
        const index = mockRoutines.findIndex(r => r.id === id);
        console.log('🔍 SERVICE: Found routine at index:', index);
        
        if (index === -1) {
          console.log('❌ SERVICE: Routine not found, returning false');
          resolve(false);
          return;
        }
        
        const routineToDelete = mockRoutines[index];
        console.log('✅ SERVICE: Found routine to delete:', routineToDelete.name);
        mockRoutines.splice(index, 1);
        console.log('📋 SERVICE: After deletion, remaining count:', mockRoutines.length);
        console.log('✅ SERVICE: Delete successful, returning true');
        resolve(true);
      }, 300);
    });
  },

  // Get available exercises from ExerciseDB API
  getAvailableExercises: async (): Promise<Exercise[]> => {
    try {
      console.log('🔄 RoutineService: Intentando cargar ejercicios desde API...');
      // Get exercises from ExerciseDB API with Spanish translations
      const exercises = await exerciseDBService.getAllExercises(50); // Get 50 exercises for routines (API limit)
      console.log(`✅ RoutineService: ${exercises.length} ejercicios cargados desde API`);
      console.log('📋 RoutineService: Primer ejercicio:', exercises[0]);
      return exercises;
    } catch (error) {
      console.error('❌ RoutineService: Error loading exercises from API, using fallback:', error);
      // Fallback to mock exercises if API fails
      console.log(`🔄 RoutineService: Usando ${mockExercises.length} ejercicios mock como fallback`);
      return [...mockExercises];
    }
  },

  // Search exercises using ExerciseDB API
  searchExercises: async (query: string): Promise<Exercise[]> => {
    try {
      // Get all exercises and filter locally for better performance
      const exercises = await exerciseDBService.getAllExercises(50);
      const filtered = exercises.filter(exercise =>
        exercise.name.toLowerCase().includes(query.toLowerCase()) ||
        exercise.bodyPart.toLowerCase().includes(query.toLowerCase()) ||
        exercise.target.toLowerCase().includes(query.toLowerCase()) ||
        exercise.equipment.toLowerCase().includes(query.toLowerCase())
      );
      return filtered;
    } catch (error) {
      console.error('Error searching exercises:', error);
      // Fallback to mock search
      const filtered = mockExercises.filter(exercise =>
        exercise.name.toLowerCase().includes(query.toLowerCase()) ||
        exercise.bodyPart.toLowerCase().includes(query.toLowerCase()) ||
        exercise.target.toLowerCase().includes(query.toLowerCase()) ||
        exercise.equipment.toLowerCase().includes(query.toLowerCase())
      );
      return filtered;
    }
  },

  // Filter exercises by body part using ExerciseDB API
  getExercisesByBodyPart: async (bodyPart: string): Promise<Exercise[]> => {
    try {
      const exercises = await exerciseDBService.getAllExercises(50);
      const filtered = exercises.filter((exercise: Exercise) =>
        exercise.bodyPart.toLowerCase() === bodyPart.toLowerCase()
      );
      return filtered;
    } catch (error) {
      console.error('Error filtering exercises by body part:', error);
      // Fallback to mock filtering
      const filtered = mockExercises.filter(exercise =>
        exercise.bodyPart.toLowerCase() === bodyPart.toLowerCase()
      );
      return filtered;
    }
  },

  // Filter exercises by equipment using ExerciseDB API
  getExercisesByEquipment: async (equipment: string): Promise<Exercise[]> => {
    try {
      const exercises = await exerciseDBService.getAllExercises(50);
      const filtered = exercises.filter((exercise: Exercise) =>
        exercise.equipment.toLowerCase() === equipment.toLowerCase()
      );
      return filtered;
    } catch (error) {
      console.error('Error filtering exercises by equipment:', error);
      // Fallback to mock filtering
      const filtered = mockExercises.filter(exercise =>
        exercise.equipment.toLowerCase() === equipment.toLowerCase()
      );
      return filtered;
    }
  },

  // Get unique body parts from ExerciseDB API
  getBodyParts: async (): Promise<string[]> => {
    try {
      const exercises = await exerciseDBService.getAllExercises(50);
      const bodyParts = [...new Set(exercises.map((ex: Exercise) => ex.bodyPart))];
      return bodyParts;
    } catch (error) {
      console.error('Error getting body parts:', error);
      // Fallback to mock data
      const bodyParts = [...new Set(mockExercises.map(ex => ex.bodyPart))];
      return bodyParts;
    }
  },

  // Get unique equipment types from ExerciseDB API
  getEquipmentTypes: async (): Promise<string[]> => {
    try {
      const exercises = await exerciseDBService.getAllExercises(50);
      const equipment = [...new Set(exercises.map((ex: Exercise) => ex.equipment))];
      return equipment;
    } catch (error) {
      console.error('Error getting equipment types:', error);
      // Fallback to mock data
      const equipment = [...new Set(mockExercises.map(ex => ex.equipment))];
      return equipment;
    }
  },
};
