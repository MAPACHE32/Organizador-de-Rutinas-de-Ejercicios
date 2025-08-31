import Card from '@/components/ui/Card';
import { Routine, RoutineExercise } from '@/types/fitness';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import AdvancedTimer from './AdvancedTimer';
import { TimerNotificationOptions } from '@/services/notificationService';

interface WorkoutExercise {
  exerciseId: string;
  exercise: RoutineExercise['exercise'];
  targetSets: number;
  targetReps: number;
  restTime: number;
  completedSets: WorkoutSet[];
  isCompleted: boolean;
}

interface WorkoutSet {
  reps: number;
  weight?: number;
  completedAt: Date;
}

interface WorkoutSessionData {
  id: string;
  routineId: string;
  startTime: Date;
  endTime?: Date;
  exercises: WorkoutExercise[];
  currentExerciseIndex: number;
  isActive: boolean;
  totalDuration: number;
  notes?: string;
}

interface WorkoutSessionProps {
  routine: Routine;
  onBack: () => void;
  onBackToDashboard?: () => void;
  onComplete: (session: WorkoutSessionData) => void;
}

export default function WorkoutSession({ routine, onBack, onBackToDashboard, onComplete }: WorkoutSessionProps) {
  const [session, setSession] = useState<WorkoutSessionData | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);

  const [isResting, setIsResting] = useState(false);
  const [restTimeRemaining, setRestTimeRemaining] = useState(0);
  const [sessionDuration, setSessionDuration] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isPreparation, setIsPreparation] = useState(true);
  const [preparationTimeRemaining, setPreparationTimeRemaining] = useState(10);
  
  // Estados para AdvancedTimer
  const [timerType, setTimerType] = useState<'rest' | 'exercise' | 'preparation'>('preparation');
  const [timerActive, setTimerActive] = useState(false);
  
  // Configuraciones de notificación
  const [notificationOptions] = useState<TimerNotificationOptions>({
    soundEnabled: true,
    vibrationEnabled: true,
  });

  const initializeSession = useCallback(() => {
    const workoutExercises: WorkoutExercise[] = routine.exercises.map(routineEx => ({
      exerciseId: routineEx.exerciseId,
      exercise: routineEx.exercise,
      targetSets: routineEx.sets,
      targetReps: routineEx.reps,
      restTime: routineEx.restTime,
      completedSets: [],
      isCompleted: false,
    }));

    const newSession: WorkoutSessionData = {
      id: Date.now().toString(),
      routineId: routine.id,
      startTime: new Date(),
      exercises: workoutExercises,
      currentExerciseIndex: 0,
      isActive: true,
      totalDuration: 0,
    };

    setSession(newSession);
  }, [routine]);

  useEffect(() => {
    initializeSession();
  }, [initializeSession]);

  // Timer de preparación
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    if (isPreparation && preparationTimeRemaining > 0) {
      console.log('Iniciando countdown de preparación:', preparationTimeRemaining);
      interval = setInterval(() => {
        setPreparationTimeRemaining(prev => {
          const newTime = prev - 1;
          console.log('Tiempo de preparación restante:', newTime);
          
          if (newTime <= 0) {
            console.log('Preparación completada automáticamente');
            setIsPreparation(false);
            setTimerType('exercise');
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
  }, [isPreparation, preparationTimeRemaining]);

  useEffect(() => {
    // Session timer
    const timer = setInterval(() => {
      if (session?.isActive && !isPaused) {
        setSessionDuration(prev => prev + 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [session?.isActive, isPaused]);

  // Manejadores del AdvancedTimer
  const handleTimerComplete = () => {
    console.log('Timer completed for type:', timerType);
    
    if (timerType === 'preparation') {
      // Completar preparación y comenzar ejercicio
      console.log('Preparación completada, iniciando ejercicio');
      setIsPreparation(false);
      setTimerActive(false);
      setTimerType('exercise');
    } else if (timerType === 'rest') {
      // Completar descanso y avanzar al siguiente ejercicio
      console.log('Descanso completado, avanzando al siguiente ejercicio');
      setIsResting(false);
      setRestTimeRemaining(0);
      setTimerActive(false);
      setTimerType('exercise');
      
      // Avanzar al siguiente ejercicio
      setCurrentExerciseIndex(prev => prev + 1);
    } else if (timerType === 'exercise') {
      // Timer de ejercicio completado (si se usa)
      setTimerActive(false);
    }
  };

  const handleTimerWarning = (timeRemaining?: number) => {
    console.log('Timer warning - time remaining:', timeRemaining);
    // Aquí se pueden agregar efectos visuales o sonoros de advertencia
    // El AdvancedTimer ya maneja las notificaciones automáticamente
  };

  const handleCompleteSet = (reps: number, weight?: number) => {
    if (!session) return;

    const currentExercise = session.exercises[currentExerciseIndex];
    const newSet: WorkoutSet = {
      reps,
      weight,
      completedAt: new Date(),
    };

    const updatedExercises = [...session.exercises];
    updatedExercises[currentExerciseIndex] = {
      ...currentExercise,
      completedSets: [...currentExercise.completedSets, newSet],
    };

    // Check if exercise is completed
    const completedSets = updatedExercises[currentExerciseIndex].completedSets.length;
    const targetSets = updatedExercises[currentExerciseIndex].targetSets;
    
    if (completedSets >= targetSets) {
      updatedExercises[currentExerciseIndex].isCompleted = true;
      
      // Move to next exercise or complete workout
      if (currentExerciseIndex < session.exercises.length - 1) {
        // Iniciar timer de descanso antes del siguiente ejercicio
        console.log('Ejercicio completado, iniciando descanso antes del siguiente');
        startRestPeriod(currentExercise.restTime);
      } else {
        // Workout completed
        console.log('Workout completado');
        completeWorkout({
          ...session,
          exercises: updatedExercises,
          isActive: false,
          totalDuration: sessionDuration,
        });
        return;
      }
    }
    // Si no se completó el ejercicio, simplemente continúa con la siguiente serie

    setSession({
      ...session,
      exercises: updatedExercises,
    });
  };

  const startRestPeriod = (restTime: number) => {
    setIsResting(true);
    setRestTimeRemaining(restTime);
    setTimerType('rest');
    setTimerActive(true);
  };



  const skipRest = () => {
    setIsResting(false);
    setRestTimeRemaining(0);
    setTimerActive(false);
    setTimerType('exercise');
  };

  const completeWorkout = (finalSession: WorkoutSessionData) => {
    console.log('🔴 Workout completed directly');
    console.log(`🔴 Duración: ${formatTime(sessionDuration)}\nEjercicios: ${finalSession.exercises.length}`);
    onComplete(finalSession);
  };

  const handleQuitWorkout = () => {
    console.log('🔴 X button pressed - handleQuitWorkout called');
    console.log('🔴 Quitting workout directly');
    setSession(prev => prev ? { ...prev, isActive: false } : null);
    setIsPaused(false);
    // Go to dashboard if available, otherwise use onBack
    if (onBackToDashboard) {
      console.log('🔴 Calling onBackToDashboard');
      onBackToDashboard();
    } else {
      console.log('🔴 Calling onBack');
      onBack();
    }
  };

  const togglePause = () => {
    setIsPaused(prev => !prev);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentExercise = () => {
    return session?.exercises[currentExerciseIndex];
  };



  const convertToRoutineExercise = (workoutEx: WorkoutExercise): RoutineExercise => {
    return {
      exerciseId: workoutEx.exerciseId,
      exercise: workoutEx.exercise,
      sets: workoutEx.targetSets,
      reps: workoutEx.targetReps,
      exerciseType: 'reps' as const,
      restTime: workoutEx.restTime,
      weight: undefined,
      notes: undefined
    };
  };

  if (!session) {
    return (
      <View style={styles.container}>
        <Text>Iniciando entrenamiento...</Text>
      </View>
    );
  }

  const currentExercise = getCurrentExercise();
  if (!currentExercise) return null;

  // Determinar el estado actual del entrenamiento
  const getWorkoutState = () => {
    if (isPreparation) return 'preparation';
    if (isResting) return 'rest';
    return 'exercise';
  };

  const getStateMessage = () => {
    const state = getWorkoutState();
    switch (state) {
      case 'preparation':
        return '¡Prepárate! Tu entrenamiento comenzará pronto';
      case 'rest':
        return 'Descansa y prepárate para la siguiente serie';
      case 'exercise':
        return `Realiza ${currentExercise.targetReps} repeticiones`;
      default:
        return '';
    }
  };

  const isExerciseCompleted = currentExercise.completedSets.length >= currentExercise.targetSets;

  return (
    <View style={styles.container}>
      {/* Header Simplificado */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <TouchableOpacity 
          onPress={handleQuitWorkout} 
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={24} color="white" />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.routineName}>{routine.name}</Text>
          <Text style={styles.exerciseProgress}>
            Ejercicio {currentExerciseIndex + 1} de {session.exercises.length}
          </Text>
        </View>
        
        <TouchableOpacity onPress={togglePause} style={styles.pauseButton}>
          <Ionicons 
            name={isPaused ? "play" : "pause"} 
            size={24} 
            color="white" 
          />
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Estado Principal */}
        <Card style={styles.mainStateCard}>
          <View style={styles.stateHeader}>
            <Text style={styles.exerciseName}>{currentExercise.exercise.name}</Text>
            <Text style={styles.stateMessage}>{getStateMessage()}</Text>
          </View>

          {/* Timer Principal - Solo cuando es necesario */}
          {isPreparation && (
            <View style={styles.mainTimerContainer}>
              <View style={[styles.timerCard, { backgroundColor: '#FF9800' }]}>
                <Text style={styles.timerTitle}>Preparación</Text>
                <Text style={styles.timerText}>
                  {Math.floor(preparationTimeRemaining / 60).toString().padStart(2, '0')}:
                  {(preparationTimeRemaining % 60).toString().padStart(2, '0')}
                </Text>
                <Text style={styles.timerStatus}>¡Prepárate para comenzar!</Text>
              </View>
              <TouchableOpacity 
                style={styles.skipButton} 
                onPress={() => {
                  console.log('Saltando preparación');
                  setIsPreparation(false);
                  setTimerActive(false);
                  setTimerType('exercise');
                  setPreparationTimeRemaining(0);
                }}
              >
                <Text style={styles.skipButtonText}>Comenzar Ahora</Text>
              </TouchableOpacity>
            </View>
          )}
          
          {isResting && (
            <View style={styles.mainTimerContainer}>
              <AdvancedTimer
                key={`rest-${restTimeRemaining}`}
                exercise={convertToRoutineExercise(currentExercise)}
                isActive={timerActive}
                isPaused={isPaused}
                onTimerComplete={handleTimerComplete}
                onTimerUpdate={handleTimerWarning}
                notificationOptions={notificationOptions}
                timerType="rest"
                initialTime={restTimeRemaining}
              />
              <TouchableOpacity 
                style={styles.skipButton} 
                onPress={skipRest}
              >
                <Text style={styles.skipButtonText}>Terminar Descanso</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Progreso del Ejercicio */}
          {!isPreparation && (
            <View style={styles.exerciseProgressContainer}>
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Series:</Text>
                <View style={styles.setsProgress}>
                  {[...Array(currentExercise.targetSets)].map((_, index) => (
                    <View 
                      key={index} 
                      style={[
                        styles.setIndicator,
                        index < currentExercise.completedSets.length 
                          ? styles.setCompleted 
                          : styles.setPending
                      ]}
                    >
                      <Text style={[
                        styles.setIndicatorText,
                        index < currentExercise.completedSets.length 
                          ? styles.setCompletedText 
                          : styles.setPendingText
                      ]}>
                        {index + 1}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
              
              <Text style={styles.setsCounter}>
                {currentExercise.completedSets.length} de {currentExercise.targetSets} series completadas
              </Text>
            </View>
          )}
        </Card>

        {/* Acción Principal */}
        {!isPreparation && !isResting && !isExerciseCompleted && (
          <Card style={styles.actionCard}>
            <Text style={styles.actionTitle}>
              Serie {currentExercise.completedSets.length + 1}: ¿Cuántas repeticiones hiciste?
            </Text>
            <Text style={styles.actionSubtitle}>
              Objetivo: {currentExercise.targetReps} repeticiones
            </Text>
            
            <View style={styles.repButtonsGrid}>
              {[...Array(Math.min(currentExercise.targetReps + 8, 20))].map((_, i) => {
                const reps = i + 1;
                const isTarget = reps === currentExercise.targetReps;
                return (
                  <TouchableOpacity
                    key={i}
                    style={[
                      styles.repButton,
                      isTarget && styles.targetRepButton
                    ]}
                    onPress={() => handleCompleteSet(reps)}
                  >
                    <Text style={[
                      styles.repButtonText,
                      isTarget && styles.targetRepButtonText
                    ]}>
                      {reps}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Card>
        )}

        {/* Ejercicio Completado */}
        {isExerciseCompleted && (
          <Card style={styles.completedCard}>
            <Ionicons name="checkmark-circle" size={48} color="#4CAF50" />
            <Text style={styles.completedTitle}>¡Ejercicio Completado!</Text>
            <Text style={styles.completedMessage}>
              Has completado todas las series de {currentExercise.exercise.name}
            </Text>
            
            {currentExerciseIndex < session.exercises.length - 1 ? (
              <TouchableOpacity 
                style={styles.nextButton}
                onPress={() => {
                  setCurrentExerciseIndex(prev => prev + 1);
                  setIsPreparation(true);
                  setTimerType('preparation');
                  setTimerActive(true);
                }}
              >
                <Text style={styles.nextButtonText}>Siguiente Ejercicio</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity 
                style={styles.finishButton}
                onPress={() => completeWorkout({
                  ...session,
                  isActive: false,
                  totalDuration: sessionDuration,
                })}
              >
                <Text style={styles.finishButtonText}>Finalizar Entrenamiento</Text>
              </TouchableOpacity>
            )}
          </Card>
        )}

        {/* Historial de Series (Colapsado) */}
        {currentExercise.completedSets.length > 0 && (
          <Card style={styles.historyCard}>
            <Text style={styles.historyTitle}>Series Realizadas</Text>
            <View style={styles.historyList}>
              {currentExercise.completedSets.map((set, index) => (
                <View key={index} style={styles.historyItem}>
                  <Text style={styles.historyText}>
                    Serie {index + 1}: {set.reps} reps
                  </Text>
                  <Ionicons name="checkmark" size={16} color="#4CAF50" />
                </View>
              ))}
            </View>
          </Card>
        )}

        {/* Información del Ejercicio */}
        <Card style={styles.infoCard}>
          <Text style={styles.infoTitle}>Información del Ejercicio</Text>
          <Text style={styles.infoTarget}>Músculo objetivo: {currentExercise.exercise.target}</Text>
          <Text style={styles.infoRest}>Descanso recomendado: {currentExercise.restTime} segundos</Text>
          
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsTitle}>Cómo realizar el ejercicio:</Text>
            {currentExercise.exercise.instructions.slice(0, 3).map((instruction, index) => (
              <Text key={index} style={styles.instructionText}>
                {index + 1}. {instruction}
              </Text>
            ))}
          </View>
        </Card>
        
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  routineName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  exerciseProgress: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 2,
  },
  pauseButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  
  // Estado Principal
  mainStateCard: {
    marginBottom: 20,
    padding: 24,
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  stateHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  exerciseName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  stateMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  
  // Timer Principal
  mainTimerContainer: {
    alignItems: 'center',
  },
  
  // Progreso del Ejercicio
  exerciseProgressContainer: {
    marginTop: 20,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginRight: 12,
  },
  setsProgress: {
    flexDirection: 'row',
    flex: 1,
  },
  setIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  setCompleted: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  setPending: {
    backgroundColor: 'transparent',
    borderColor: '#ddd',
  },
  setIndicatorText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  setCompletedText: {
    color: 'white',
  },
  setPendingText: {
    color: '#999',
  },
  setsCounter: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  
  // Acción Principal
  actionCard: {
    marginBottom: 20,
    padding: 24,
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  actionSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  repButtonsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  repButton: {
    backgroundColor: '#f0f0f0',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ddd',
  },
  targetRepButton: {
    backgroundColor: '#667eea',
    borderColor: '#667eea',
  },
  repButtonText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
  },
  targetRepButtonText: {
    color: 'white',
  },
  
  // Botones de Acción
  skipButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 16,
  },
  skipButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
  
  // Ejercicio Completado
  completedCard: {
    marginBottom: 20,
    padding: 32,
    backgroundColor: 'white',
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  completedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginTop: 16,
    marginBottom: 8,
  },
  completedMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  nextButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
  },
  nextButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  finishButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
  },
  finishButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  
  // Historial
  historyCard: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  historyList: {
    gap: 8,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  historyText: {
    fontSize: 14,
    color: '#666',
  },
  
  // Información del Ejercicio
  infoCard: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  infoTarget: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  infoRest: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  instructionsContainer: {
    marginTop: 12,
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
    lineHeight: 18,
  },
  
  // Timer
  timerCard: {
    marginBottom: 20,
    padding: 20,
    alignItems: 'center',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  timerStatus: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  
  // Espaciado
  bottomSpacer: {
    height: 100,
  },
});
