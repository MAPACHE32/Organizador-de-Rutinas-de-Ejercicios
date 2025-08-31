import { UserProfile } from '@/types/fitness';
import { userService } from './firebaseService';

// Mock data para desarrollo
let mockUserProfile: UserProfile = {
  currentWeight: 70,
  targetWeight: 65,
  height: 170,
  age: 25,
  gender: 'other',
  activityLevel: 'moderate',
  goal: 'lose_weight',
  weeklyWeightGoal: 0.5,
  updatedAt: new Date()
};

export const userProfileService = {
  // Obtener perfil del usuario
  async getUserProfile(userId?: string): Promise<UserProfile | null> {
    try {
      if (userId) {
        // En producción, obtener de Firebase
        const user = await userService.getUser(userId);
        return user?.profile || null;
      } else {
        // Modo desarrollo con datos mock
        return mockUserProfile;
      }
    } catch (error) {
      console.error('Error getting user profile:', error);
      return mockUserProfile; // Fallback a datos mock
    }
  },

  // Actualizar perfil del usuario
  async updateUserProfile(profile: Partial<UserProfile>, userId?: string): Promise<void> {
    try {
      const updatedProfile = {
        ...profile,
        updatedAt: new Date()
      };

      if (userId) {
        // En producción, actualizar en Firebase
        await userService.updateUser(userId, { profile: updatedProfile as UserProfile });
      } else {
        // Modo desarrollo, actualizar datos mock
        mockUserProfile = { ...mockUserProfile, ...updatedProfile };
        console.log('Mock profile updated:', mockUserProfile);
      }
    } catch (error) {
      console.error('Error updating user profile:', error);
      // En caso de error, actualizar datos mock como fallback
      mockUserProfile = { ...mockUserProfile, ...updatedProfile };
    }
  },

  // Actualizar solo el peso actual
  async updateCurrentWeight(weight: number, userId?: string): Promise<void> {
    await this.updateUserProfile({ currentWeight: weight }, userId);
  },

  // Actualizar solo el peso objetivo
  async updateTargetWeight(weight: number, userId?: string): Promise<void> {
    await this.updateUserProfile({ targetWeight: weight }, userId);
  },

  // Calcular progreso hacia el objetivo
  calculateWeightProgress(profile: UserProfile): {
    progress: number; // Porcentaje (0-100)
    remaining: number; // Kg restantes
    direction: 'lose' | 'gain' | 'maintain';
  } {
    const { currentWeight, targetWeight } = profile;
    const difference = currentWeight - targetWeight;
    
    if (Math.abs(difference) < 0.5) {
      return {
        progress: 100,
        remaining: 0,
        direction: 'maintain'
      };
    }

    const direction = difference > 0 ? 'lose' : 'gain';
    const totalChange = Math.abs(difference);
    const progress = Math.max(0, Math.min(100, ((totalChange - Math.abs(difference)) / totalChange) * 100));
    
    return {
      progress,
      remaining: Math.abs(difference),
      direction
    };
  },

  // Calcular IMC
  calculateBMI(profile: UserProfile): number {
    const heightInMeters = profile.height / 100;
    return profile.currentWeight / (heightInMeters * heightInMeters);
  },

  // Obtener categoría de IMC
  getBMICategory(bmi: number): string {
    if (bmi < 18.5) return 'Bajo peso';
    if (bmi < 25) return 'Peso normal';
    if (bmi < 30) return 'Sobrepeso';
    return 'Obesidad';
  },

  // Calcular calorías diarias recomendadas (fórmula Harris-Benedict)
  calculateDailyCalories(profile: UserProfile): number {
    const { currentWeight, height, age, gender, activityLevel } = profile;
    
    // Tasa metabólica basal (BMR)
    let bmr: number;
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * currentWeight) + (4.799 * height) - (5.677 * age);
    } else {
      bmr = 447.593 + (9.247 * currentWeight) + (3.098 * height) - (4.330 * age);
    }

    // Factor de actividad
    const activityFactors = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };

    return Math.round(bmr * activityFactors[activityLevel]);
  }
};
