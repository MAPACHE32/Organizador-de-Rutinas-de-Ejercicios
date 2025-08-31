// Servicio para integrar con ExerciseDB API
// API gratuita de Vercel: https://exercisedb-api.vercel.app/api/v1/

import { Exercise } from '@/types/fitness';
import { TranslationService } from './translationService';
import AutoTranslationService from './autoTranslationService';

export interface ExerciseDBExercise {
  exerciseId: string;
  name: string;
  gifUrl: string;
  targetMuscles: string[];
  bodyParts: string[];
  equipments: string[];
  secondaryMuscles: string[];
  instructions: string[];
}

export interface ExerciseDBBodyPart {
  name: string;
}

export interface ExerciseDBEquipment {
  name: string;
}

// Usar la API de Vercel que funciona con GIFs válidos
const API_BASE_URL = 'https://exercisedb-api.vercel.app/api/v1';

// No necesita API key ni headers especiales
const headers = {
  'Content-Type': 'application/json'
};

export const exerciseDBService = {
  // Obtener todos los ejercicios (con límite) - convertidos al formato de la app
  async getAllExercises(limit: number = 50) {
    try {
      const response = await fetch(`${API_BASE_URL}/exercises?limit=${limit}`, {
        method: 'GET',
        headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const apiResponse = await response.json();
      
      // La API de Vercel devuelve { success: true, data: [...], metadata: {...} }
      if (!apiResponse.success || !apiResponse.data) {
        throw new Error('Formato de respuesta inválido de la API');
      }
      
      const rawExercises: ExerciseDBExercise[] = apiResponse.data;
      // Convertir cada ejercicio al formato de la app
      return rawExercises.map(exercise => exerciseDBService.convertToAppExercise(exercise));
    } catch (error) {
      console.error('Error fetching exercises:', error);
      throw new Error('Error al obtener ejercicios de ExerciseDB');
    }
  },

  // Obtener ejercicios por parte del cuerpo
  async getExercisesByBodyPart(bodyPart: string): Promise<ExerciseDBExercise[]> {
    try {
      const response = await fetch(`${EXERCISE_DB_BASE_URL}/exercises/bodyPart/${bodyPart}`, {
        method: 'GET',
        headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching exercises by body part:', error);
      throw new Error(`Error al obtener ejercicios para ${bodyPart}`);
    }
  },

  // Obtener ejercicios por equipo
  async getExercisesByEquipment(equipment: string): Promise<ExerciseDBExercise[]> {
    try {
      const response = await fetch(`${EXERCISE_DB_BASE_URL}/exercises/equipment/${equipment}`, {
        method: 'GET',
        headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching exercises by equipment:', error);
      throw new Error(`Error al obtener ejercicios con ${equipment}`);
    }
  },

  // Obtener ejercicios por músculo objetivo
  async getExercisesByTarget(target: string): Promise<ExerciseDBExercise[]> {
    try {
      const response = await fetch(`${EXERCISE_DB_BASE_URL}/exercises/target/${target}`, {
        method: 'GET',
        headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching exercises by target:', error);
      throw new Error(`Error al obtener ejercicios para ${target}`);
    }
  },

  // Obtener ejercicio por ID
  async getExerciseById(id: string): Promise<ExerciseDBExercise> {
    try {
      const response = await fetch(`${EXERCISE_DB_BASE_URL}/exercises/exercise/${id}`, {
        method: 'GET',
        headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching exercise by ID:', error);
      throw new Error(`Error al obtener ejercicio con ID ${id}`);
    }
  },

  // Obtener todas las partes del cuerpo disponibles
  async getBodyPartsList(): Promise<string[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/bodyparts`, {
        method: 'GET',
        headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const apiResponse = await response.json();
      
      // La API de Vercel devuelve { success: true, data: [{name: "..."}, ...] }
      if (!apiResponse.success || !apiResponse.data) {
        throw new Error('Formato de respuesta inválido de la API');
      }
      
      // Extraer solo los nombres de las partes del cuerpo
      return apiResponse.data.map((bodyPart: ExerciseDBBodyPart) => bodyPart.name);
    } catch (error) {
      console.error('Error fetching body parts list:', error);
      throw new Error('Error al obtener lista de partes del cuerpo');
    }
  },

  // Obtener todos los equipos disponibles
  async getEquipmentList(): Promise<string[]> {
    try {
      const response = await fetch(`${EXERCISE_DB_BASE_URL}/exercises/equipmentList`, {
        method: 'GET',
        headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching equipment list:', error);
      throw new Error('Error al obtener lista de equipos');
    }
  },

  // Obtener todos los músculos objetivo disponibles
  async getTargetList(): Promise<string[]> {
    try {
      const response = await fetch(`${EXERCISE_DB_BASE_URL}/exercises/targetList`, {
        method: 'GET',
        headers
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching target list:', error);
      throw new Error('Error al obtener lista de músculos objetivo');
    }
  },

  // Convertir ejercicio de ExerciseDB a nuestro formato (síncrono con diccionario local)
  convertToAppExercise(exerciseDBExercise: ExerciseDBExercise): Exercise {
    // La API de Vercel ya incluye la URL completa del GIF
    const gifUrl = exerciseDBExercise.gifUrl;
    
    return {
      id: exerciseDBExercise.exerciseId,
      name: TranslationService.translateExerciseName(exerciseDBExercise.name),
      bodyPart: TranslationService.translateBodyPart(exerciseDBExercise.bodyParts[0] || 'general'),
      equipment: TranslationService.translateEquipment(exerciseDBExercise.equipments[0] || 'body weight'),
      gifUrl: gifUrl,
      target: TranslationService.translateMuscle(exerciseDBExercise.targetMuscles[0] || 'general'),
      secondaryMuscles: TranslationService.translateMuscles(exerciseDBExercise.secondaryMuscles),
      instructions: TranslationService.translateInstructions(exerciseDBExercise.instructions)
    };
  },

  // Convertir ejercicio con traducción automática (asíncrono)
  async convertToAppExerciseAsync(exerciseDBExercise: ExerciseDBExercise): Promise<Exercise> {
    // La API de Vercel ya incluye la URL completa del GIF
    const gifUrl = exerciseDBExercise.gifUrl;
    
    // Usar traducción automática para mejor precisión
    const [name, bodyPart, equipment, target, secondaryMuscles, instructions] = await Promise.all([
      AutoTranslationService.translateExerciseName(exerciseDBExercise.name),
      AutoTranslationService.translateBodyPart(exerciseDBExercise.bodyParts[0] || 'general'),
      AutoTranslationService.translateEquipment(exerciseDBExercise.equipments[0] || 'body weight'),
      AutoTranslationService.translateMuscle(exerciseDBExercise.targetMuscles[0] || 'general'),
      AutoTranslationService.translateMuscles(exerciseDBExercise.secondaryMuscles),
      AutoTranslationService.translateInstructions(exerciseDBExercise.instructions)
    ]);
    
    return {
      id: exerciseDBExercise.exerciseId,
      name,
      bodyPart,
      equipment,
      gifUrl,
      target,
      secondaryMuscles,
      instructions
    };
  },
};
