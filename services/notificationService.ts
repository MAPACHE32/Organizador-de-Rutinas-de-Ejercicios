import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';
import { Platform } from 'react-native';

export interface TimerNotificationOptions {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  title?: string;
  message?: string;
}

class NotificationService {
  private static instance: NotificationService;
  private restSound: Audio.Sound | null = null;
  private workoutCompleteSound: Audio.Sound | null = null;
  private tickSound: Audio.Sound | null = null;

  private constructor() {
    this.loadSounds();
  }

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  private async loadSounds() {
    try {
      // Cargar sonidos predeterminados del sistema
      // En una implementación real, podrías usar archivos de audio personalizados
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: false,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
    } catch (error) {
      console.warn('Error loading sounds:', error);
    }
  }

  // Notificación de descanso completado
  async notifyRestComplete(options: TimerNotificationOptions) {
    const { soundEnabled, vibrationEnabled, title = "¡Descanso terminado!", message = "Es hora de continuar" } = options;

    if (vibrationEnabled) {
      await this.vibrate('success');
    }

    if (soundEnabled) {
      await this.playRestCompleteSound();
    }

    // En una implementación completa, aquí se enviaría una notificación push
    console.log(`${title}: ${message}`);
  }

  // Notificación de entrenamiento completado
  async notifyWorkoutComplete(options: TimerNotificationOptions) {
    const { soundEnabled, vibrationEnabled, title = "¡Entrenamiento completado!", message = "¡Excelente trabajo!" } = options;

    if (vibrationEnabled) {
      await this.vibrate('success');
    }

    if (soundEnabled) {
      await this.playWorkoutCompleteSound();
    }

    console.log(`${title}: ${message}`);
  }

  // Notificación de advertencia (últimos 3 segundos)
  async notifyTimerWarning(options: TimerNotificationOptions) {
    const { soundEnabled, vibrationEnabled } = options;

    if (vibrationEnabled) {
      await this.vibrate('warning');
    }

    if (soundEnabled) {
      await this.playTickSound();
    }
  }

  // Notificación de inicio de ejercicio
  async notifyExerciseStart(exerciseName: string, options: TimerNotificationOptions) {
    const { soundEnabled, vibrationEnabled } = options;

    if (vibrationEnabled) {
      await this.vibrate('light');
    }

    if (soundEnabled) {
      await this.playTickSound();
    }

    console.log(`Iniciando: ${exerciseName}`);
  }

  private async vibrate(type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error') {
    try {
      switch (type) {
        case 'light':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'medium':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case 'heavy':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          break;
        case 'success':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'warning':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
        case 'error':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          break;
      }
    } catch (error) {
      console.warn('Vibration not supported:', error);
    }
  }

  private async playRestCompleteSound() {
    try {
      // Usar sonido del sistema para descanso completado
      if (Platform.OS === 'ios') {
        // En iOS, usar sonidos del sistema
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        // En Android, podrías usar un archivo de audio personalizado
        console.log('Playing rest complete sound');
      }
    } catch (error) {
      console.warn('Error playing rest complete sound:', error);
    }
  }

  private async playWorkoutCompleteSound() {
    try {
      // Sonido más elaborado para completar entrenamiento
      if (Platform.OS === 'ios') {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        // Doble vibración para mayor énfasis
        setTimeout(async () => {
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }, 200);
      } else {
        console.log('Playing workout complete sound');
      }
    } catch (error) {
      console.warn('Error playing workout complete sound:', error);
    }
  }

  private async playTickSound() {
    try {
      // Sonido sutil para tick del temporizador
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      console.warn('Error playing tick sound:', error);
    }
  }

  // Limpiar recursos
  async cleanup() {
    try {
      if (this.restSound) {
        await this.restSound.unloadAsync();
      }
      if (this.workoutCompleteSound) {
        await this.workoutCompleteSound.unloadAsync();
      }
      if (this.tickSound) {
        await this.tickSound.unloadAsync();
      }
    } catch (error) {
      console.warn('Error cleaning up sounds:', error);
    }
  }
}

export default NotificationService;
