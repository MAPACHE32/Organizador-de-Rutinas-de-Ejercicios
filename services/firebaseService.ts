import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    limit,
    orderBy,
    query,
    Timestamp,
    updateDoc,
    where
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Exercise, ProgressRecord, Routine, User, WorkoutSession } from '../types/fitness';

// Colecciones de Firestore
const COLLECTIONS = {
  USERS: 'users',
  EXERCISES: 'exercises',
  ROUTINES: 'routines',
  WORKOUT_SESSIONS: 'workoutSessions',
  PROGRESS_RECORDS: 'progressRecords'
};

// Servicios para Usuarios
export const userService = {
  async createUser(userData: Omit<User, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTIONS.USERS), {
      ...userData,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  },

  async getUser(userId: string): Promise<User | null> {
    const docSnap = await getDoc(doc(db, COLLECTIONS.USERS, userId));
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as User;
    }
    return null;
  },

  async updateUser(userId: string, updates: Partial<User>): Promise<void> {
    await updateDoc(doc(db, COLLECTIONS.USERS, userId), updates);
  }
};

// Servicios para Ejercicios
export const exerciseService = {
  async createExercise(exerciseData: Omit<Exercise, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTIONS.EXERCISES), exerciseData);
    return docRef.id;
  },

  async getExercises(category?: string): Promise<Exercise[]> {
    let q = collection(db, COLLECTIONS.EXERCISES);
    
    if (category) {
      q = query(collection(db, COLLECTIONS.EXERCISES), where('category', '==', category));
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Exercise));
  },

  async getExercise(exerciseId: string): Promise<Exercise | null> {
    const docSnap = await getDoc(doc(db, COLLECTIONS.EXERCISES, exerciseId));
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Exercise;
    }
    return null;
  },

  async searchExercises(muscleGroup: string): Promise<Exercise[]> {
    const q = query(
      collection(db, COLLECTIONS.EXERCISES),
      where('muscleGroups', 'array-contains', muscleGroup)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Exercise));
  }
};

// Servicios para Rutinas
export const routineService = {
  async createRoutine(routineData: Omit<Routine, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTIONS.ROUTINES), {
      ...routineData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  },

  async getUserRoutines(userId: string): Promise<Routine[]> {
    const q = query(
      collection(db, COLLECTIONS.ROUTINES),
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Routine));
  },

  async getRoutine(routineId: string): Promise<Routine | null> {
    const docSnap = await getDoc(doc(db, COLLECTIONS.ROUTINES, routineId));
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Routine;
    }
    return null;
  },

  async updateRoutine(routineId: string, updates: Partial<Routine>): Promise<void> {
    await updateDoc(doc(db, COLLECTIONS.ROUTINES, routineId), {
      ...updates,
      updatedAt: Timestamp.now()
    });
  },

  async deleteRoutine(routineId: string): Promise<void> {
    await deleteDoc(doc(db, COLLECTIONS.ROUTINES, routineId));
  },

  async getPublicRoutines(limitCount: number = 20): Promise<Routine[]> {
    const q = query(
      collection(db, COLLECTIONS.ROUTINES),
      where('isPublic', '==', true),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Routine));
  }
};

// Servicios para Sesiones de Entrenamiento
export const workoutService = {
  async startWorkoutSession(sessionData: Omit<WorkoutSession, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTIONS.WORKOUT_SESSIONS), {
      ...sessionData,
      startTime: Timestamp.now()
    });
    return docRef.id;
  },

  async endWorkoutSession(sessionId: string, completedExercises: WorkoutSession['completedExercises'], notes?: string, rating?: number): Promise<void> {
    await updateDoc(doc(db, COLLECTIONS.WORKOUT_SESSIONS, sessionId), {
      endTime: Timestamp.now(),
      completedExercises,
      notes,
      rating
    });
  },

  async getUserWorkoutHistory(userId: string, limitCount: number = 50): Promise<WorkoutSession[]> {
    const q = query(
      collection(db, COLLECTIONS.WORKOUT_SESSIONS),
      where('userId', '==', userId),
      orderBy('startTime', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as WorkoutSession));
  }
};

// Servicios para Registro de Progreso
export const progressService = {
  async recordProgress(progressData: Omit<ProgressRecord, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTIONS.PROGRESS_RECORDS), {
      ...progressData,
      date: Timestamp.now()
    });
    return docRef.id;
  },

  async getExerciseProgress(userId: string, exerciseId: string): Promise<ProgressRecord[]> {
    const q = query(
      collection(db, COLLECTIONS.PROGRESS_RECORDS),
      where('userId', '==', userId),
      where('exerciseId', '==', exerciseId),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as ProgressRecord));
  },

  async getPersonalRecords(userId: string): Promise<ProgressRecord[]> {
    const q = query(
      collection(db, COLLECTIONS.PROGRESS_RECORDS),
      where('userId', '==', userId),
      where('personalRecord', '==', true),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as ProgressRecord));
  }
};
