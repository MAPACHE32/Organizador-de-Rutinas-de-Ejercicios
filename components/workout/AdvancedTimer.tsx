import { Colors } from '@/constants/Colors';
import NotificationService, { TimerNotificationOptions } from '@/services/notificationService';
import { RoutineExercise } from '@/types/fitness';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';

interface AdvancedTimerProps {
  exercise: RoutineExercise;
  isActive: boolean;
  isPaused: boolean;
  onTimerComplete: () => void;
  onTimerUpdate?: (timeRemaining: number) => void;
  notificationOptions: TimerNotificationOptions;
  timerType: 'rest' | 'exercise' | 'preparation';
  initialTime?: number; // Para override del tiempo inicial
}

export default function AdvancedTimer({
  exercise,
  isActive,
  isPaused,
  onTimerComplete,
  onTimerUpdate,
  notificationOptions,
  timerType,
  initialTime,
}: AdvancedTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [hasWarned, setHasWarned] = useState(false);
  
  // Animaciones
  const [scaleAnim] = useState(new Animated.Value(1));
  const [pulseAnim] = useState(new Animated.Value(1));
  const [colorAnim] = useState(new Animated.Value(0));

  const notificationService = NotificationService.getInstance();

  // Inicializar temporizador
  useEffect(() => {
    let time = 0;
    
    if (initialTime) {
      time = initialTime;
    } else {
      switch (timerType) {
        case 'rest':
          time = exercise.restTime;
          break;
        case 'exercise':
          time = exercise.exerciseType === 'time' ? (exercise.duration || 30) : 0;
          break;
        case 'preparation':
          time = 10; // 10 segundos de preparación
          break;
      }
    }
    
    console.log(`AdvancedTimer inicializando: tipo=${timerType}, tiempo=${time}, isActive=${isActive}`);
    setTimeRemaining(time);
    setTotalTime(time);
    setHasWarned(false);
  }, [exercise, timerType, initialTime, isActive]);

  // Animaciones
  const startWarningAnimation = useCallback(() => {
    // Pulso rápido para advertencia
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
      { iterations: 3 }
    ).start();

    // Cambio de color a rojo
    Animated.timing(colorAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [pulseAnim, colorAnim]);

  const startCompleteAnimation = useCallback(() => {
    // Escala de completado
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim]);

  // Manejar completado del temporizador
  const handleTimerComplete = useCallback(async () => {
    // Animación de completado
    startCompleteAnimation();

    // Notificaciones según el tipo
    switch (timerType) {
      case 'rest':
        await notificationService.notifyRestComplete({
          ...notificationOptions,
          title: '¡Descanso terminado!',
          message: `Siguiente: ${exercise.exercise.name}`,
        });
        break;
      case 'exercise':
        await notificationService.notifyTimerWarning({
          ...notificationOptions,
          title: '¡Ejercicio completado!',
          message: `${exercise.exercise.name} terminado`,
        });
        break;
      case 'preparation':
        await notificationService.notifyExerciseStart(
          exercise.exercise.name,
          notificationOptions
        );
        break;
    }

    onTimerComplete();
  }, [timerType, exercise, notificationOptions, onTimerComplete, notificationService, startCompleteAnimation]);

  // Lógica del temporizador
  useEffect(() => {
    console.log(`Timer useEffect: isActive=${isActive}, isPaused=${isPaused}, timeRemaining=${timeRemaining}`);
    let interval: ReturnType<typeof setInterval>;

    if (isActive && !isPaused && timeRemaining > 0) {
      console.log('Iniciando intervalo del timer');
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          const newTime = prev - 1;
          
          // Notificar actualización
          if (onTimerUpdate) {
            onTimerUpdate(newTime);
          }

          // Advertencia en los últimos 3 segundos
          if (newTime <= 3 && newTime > 0 && !hasWarned) {
            setHasWarned(true);
            notificationService.notifyTimerWarning(notificationOptions);
            startWarningAnimation();
          }

          // Temporizador completado
          if (newTime <= 0) {
            handleTimerComplete();
            return 0;
          }

          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, isPaused, timeRemaining, hasWarned, notificationOptions, onTimerUpdate, handleTimerComplete, notificationService, startWarningAnimation]);

  // Formatear tiempo
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calcular progreso
  const progress = totalTime > 0 ? (totalTime - timeRemaining) / totalTime : 0;

  // Colores según el tipo y estado
  const getTimerColors = () => {
    const warningColor = colorAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [Colors.light.tint, '#ff4444'],
    });

    switch (timerType) {
      case 'rest':
        return {
          primary: timeRemaining <= 3 ? '#ff4444' : '#4CAF50',
          secondary: timeRemaining <= 3 ? '#ffcccc' : '#c8e6c9',
          gradient: timeRemaining <= 3 ? ['#ff4444', '#cc0000'] : ['#4CAF50', '#2E7D32'],
        };
      case 'exercise':
        return {
          primary: timeRemaining <= 3 ? '#ff4444' : Colors.light.tint,
          secondary: timeRemaining <= 3 ? '#ffcccc' : '#e3f2fd',
          gradient: timeRemaining <= 3 ? ['#ff4444', '#cc0000'] : [Colors.light.tint, Colors.light.tabIconSelected],
        };
      case 'preparation':
        return {
          primary: '#FF9800',
          secondary: '#fff3e0',
          gradient: ['#FF9800', '#F57C00'],
        };
      default:
        return {
          primary: Colors.light.tint,
          secondary: '#e3f2fd',
          gradient: [Colors.light.tint, Colors.light.tabIconSelected],
        };
    }
  };

  const colors = getTimerColors();

  // Obtener icono según el tipo
  const getTimerIcon = () => {
    switch (timerType) {
      case 'rest':
        return 'pause-circle';
      case 'exercise':
        return exercise.exerciseType === 'time' ? 'timer' : 'fitness';
      case 'preparation':
        return 'hourglass';
      default:
        return 'timer';
    }
  };

  // Obtener título según el tipo
  const getTimerTitle = () => {
    switch (timerType) {
      case 'rest':
        return 'Descanso';
      case 'exercise':
        return exercise.exerciseType === 'time' ? 'Duración' : 'Ejercicio';
      case 'preparation':
        return 'Preparación';
      default:
        return 'Temporizador';
    }
  };

  if (totalTime === 0 && timerType === 'exercise' && exercise.exerciseType !== 'time') {
    return null; // No mostrar temporizador para ejercicios de repeticiones
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={colors.gradient}
        style={styles.timerContainer}
      >
        <Animated.View
          style={[
            styles.timerContent,
            {
              transform: [
                { scale: scaleAnim },
                { scale: pulseAnim },
              ],
            },
          ]}
        >
          {/* Icono y título */}
          <View style={styles.headerContainer}>
            <Ionicons name={getTimerIcon() as any} size={24} color="white" />
            <Text style={styles.timerTitle}>{getTimerTitle()}</Text>
          </View>

          {/* Tiempo principal */}
          <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>

          {/* Barra de progreso */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBackground}>
              <Animated.View
                style={[
                  styles.progressFill,
                  {
                    width: `${progress * 100}%`,
                  },
                ]}
              />
            </View>
          </View>

          {/* Información adicional */}
          <View style={styles.infoContainer}>
            {timerType === 'exercise' && exercise.exerciseType === 'time' && (
              <Text style={styles.exerciseName}>{exercise.exercise.name}</Text>
            )}
            {timerType === 'rest' && (
              <Text style={styles.nextExercise}>
                Siguiente: {exercise.exercise.name}
              </Text>
            )}
          </View>

          {/* Estado del temporizador */}
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, { backgroundColor: isPaused ? '#FFC107' : '#4CAF50' }]} />
            <Text style={styles.statusText}>
              {isPaused ? 'Pausado' : isActive ? 'Activo' : 'Detenido'}
            </Text>
          </View>
        </Animated.View>
      </LinearGradient>

      {/* Círculo de progreso para móviles */}
      {Dimensions.get('window').width < 400 && (
        <View style={styles.circleContainer}>
          <View style={styles.circleBackground}>
            <Animated.View
              style={[
                styles.circleProgress,
                {
                  transform: [
                    {
                      rotate: colorAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', `${progress * 360}deg`],
                      }),
                    },
                  ],
                },
              ]}
            />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  timerContainer: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  timerContent: {
    alignItems: 'center',
    width: '100%',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  timerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginLeft: 8,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    marginVertical: 8,
  },
  progressContainer: {
    width: '100%',
    marginVertical: 12,
  },
  progressBackground: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 3,
  },
  infoContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  exerciseName: {
    fontSize: 14,
    color: 'white',
    fontWeight: '500',
    textAlign: 'center',
  },
  nextExercise: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
  },
  circleContainer: {
    position: 'absolute',
    top: -10,
    right: -10,
    width: 40,
    height: 40,
  },
  circleBackground: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleProgress: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: 'white',
    borderTopColor: 'transparent',
  },
});
