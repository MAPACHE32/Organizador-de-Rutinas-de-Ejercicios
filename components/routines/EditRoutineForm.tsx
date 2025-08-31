import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { routineService } from '@/services/routineService';
import { Exercise, Routine, RoutineExercise } from '@/types/fitness';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Alert, Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Picker from '../ui/Picker';

interface EditRoutineFormProps {
  routine: Routine;
  onBack: () => void;
  onSuccess: (routine: Routine) => void;
}

interface FormData {
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: 'strength' | 'cardio' | 'flexibility' | 'mixed';
  estimatedDuration: string;
}

interface FormErrors {
  name?: string;
  difficulty?: string;
  category?: string;
  estimatedDuration?: string;
}

export default function EditRoutineForm({ routine, onBack, onSuccess }: EditRoutineFormProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [formData, setFormData] = useState<FormData>({
    name: routine.name,
    description: routine.description || '',
    difficulty: routine.difficulty,
    category: routine.category,
    estimatedDuration: routine.estimatedDuration.toString(),
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [exercises, setExercises] = useState<RoutineExercise[]>(routine.exercises);
  const [availableExercises, setAvailableExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAvailableExercises();
  }, []);

  const loadAvailableExercises = async () => {
    try {
      const exerciseList = await routineService.getAvailableExercises();
      setAvailableExercises(exerciseList);
    } catch (error) {
      console.error('Error loading exercises:', error);
    }
  };

  const difficultyOptions = [
    { label: 'Principiante', value: 'beginner' },
    { label: 'Intermedio', value: 'intermediate' },
    { label: 'Avanzado', value: 'advanced' },
  ];

  const categoryOptions = [
    { label: 'Fuerza', value: 'strength' },
    { label: 'Cardio', value: 'cardio' },
    { label: 'Flexibilidad', value: 'flexibility' },
    { label: 'Mixto', value: 'mixed' },
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.difficulty) {
      newErrors.difficulty = 'La dificultad es requerida';
    }

    if (!formData.category) {
      newErrors.category = 'La categoría es requerida';
    }

    if (!formData.estimatedDuration.trim()) {
      newErrors.estimatedDuration = 'La duración estimada es requerida';
    } else if (isNaN(Number(formData.estimatedDuration)) || Number(formData.estimatedDuration) <= 0) {
      newErrors.estimatedDuration = 'Ingresa un número válido de minutos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddExercise = () => {
    if (availableExercises.length === 0) {
      Alert.alert('Sin ejercicios', 'No hay ejercicios disponibles para agregar');
      return;
    }

    const firstExercise = availableExercises[0];
    const newExercise: RoutineExercise = {
      exerciseId: firstExercise.id,
      exercise: firstExercise,
      sets: 3,
      reps: 12,
      restTime: 60,
    };

    setExercises([...exercises, newExercise]);
  };

  const handleRemoveExercise = (index: number) => {
    Alert.alert(
      'Eliminar Ejercicio',
      '¿Estás seguro de que quieres eliminar este ejercicio?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            const updatedExercises = exercises.filter((_, i) => i !== index);
            setExercises(updatedExercises);
          },
        },
      ]
    );
  };

  const handleExerciseChange = (index: number, field: keyof RoutineExercise, value: any) => {
    const updatedExercises = [...exercises];
    updatedExercises[index] = { ...updatedExercises[index], [field]: value };
    setExercises(updatedExercises);
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    if (exercises.length === 0) {
      Alert.alert('Sin ejercicios', 'La rutina debe tener al menos un ejercicio');
      return;
    }

    try {
      setLoading(true);
      
      const updates = {
        name: formData.name.trim(),
        description: formData.description.trim() || undefined,
        difficulty: formData.difficulty,
        category: formData.category,
        estimatedDuration: Number(formData.estimatedDuration),
        exercises,
      };

      const updatedRoutine = await routineService.updateRoutine(routine.id, updates);
      if (updatedRoutine) {
        onSuccess(updatedRoutine);
      } else {
        Alert.alert('Error', 'No se pudo actualizar la rutina');
      }
    } catch (error) {
      console.error('Error updating routine:', error);
      Alert.alert('Error', 'No se pudo actualizar la rutina. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar Rutina',
      `¿Estás seguro de que quieres eliminar "${routine.name}"? Esta acción no se puede deshacer.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              const success = await routineService.deleteRoutine(routine.id);
              
              if (success) {
                onBack(); // Go back to list after deletion
              } else {
                Alert.alert('Error', 'No se pudo eliminar la rutina');
              }
            } catch {
              Alert.alert('Error', 'No se pudo eliminar la rutina');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Editar Rutina</Text>
          <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
            <Ionicons name="trash" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.formCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Información Básica
          </Text>

          <Input
            label="Nombre de la rutina"
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholder="Ej: Pecho y Tríceps"
            error={errors.name}
            required
            icon="fitness"
          />

          <Input
            label="Descripción (opcional)"
            value={formData.description}
            onChangeText={(text) => setFormData({ ...formData, description: text })}
            placeholder="Describe tu rutina..."
            multiline
            numberOfLines={3}
            icon="document-text"
          />

          <Picker
            label="Dificultad"
            value={formData.difficulty}
            options={difficultyOptions}
            onValueChange={(value) => setFormData({ ...formData, difficulty: value as any })}
            error={errors.difficulty}
            required
          />

          <Picker
            label="Categoría"
            value={formData.category}
            options={categoryOptions}
            onValueChange={(value) => setFormData({ ...formData, category: value as any })}
            error={errors.category}
            required
          />

          <Input
            label="Duración estimada (minutos)"
            value={formData.estimatedDuration}
            onChangeText={(text) => setFormData({ ...formData, estimatedDuration: text })}
            placeholder="45"
            keyboardType="numeric"
            error={errors.estimatedDuration}
            required
            icon="time"
          />
        </Card>

        <Card style={styles.exercisesCard}>
          <View style={styles.exercisesHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Ejercicios ({exercises.length})
            </Text>
            <TouchableOpacity
              onPress={handleAddExercise}
              style={[styles.addButton, { backgroundColor: colors.primary }]}
            >
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {exercises.length === 0 ? (
            <View style={styles.emptyExercises}>
              <Ionicons name="barbell-outline" size={48} color={colors.textSecondary} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No hay ejercicios en esta rutina
              </Text>
              <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                Toca el botón + para agregar ejercicios
              </Text>
            </View>
          ) : (
            exercises.map((exercise, index) => (
              <Card key={index} style={styles.exerciseCard} variant="outlined">
                <View style={styles.exerciseHeader}>
                  <Text style={[styles.exerciseName, { color: colors.text }]}>
                    {exercise.exercise.name}
                  </Text>
                  <TouchableOpacity
                    onPress={() => handleRemoveExercise(index)}
                    style={styles.removeButton}
                  >
                    <Ionicons name="trash" size={16} color="#e74c3c" />
                  </TouchableOpacity>
                </View>

                <View style={styles.exerciseInputs}>
                  <View style={styles.inputRow}>
                    <Input
                      label="Series"
                      value={exercise.sets.toString()}
                      onChangeText={(text) => handleExerciseChange(index, 'sets', Number(text) || 0)}
                      keyboardType="numeric"
                      style={styles.smallInput}
                    />
                    <Input
                      label="Repeticiones"
                      value={exercise.reps.toString()}
                      onChangeText={(text) => handleExerciseChange(index, 'reps', Number(text) || 0)}
                      keyboardType="numeric"
                      style={styles.smallInput}
                    />
                  </View>
                  <Input
                    label="Descanso (segundos)"
                    value={exercise.restTime.toString()}
                    onChangeText={(text) => handleExerciseChange(index, 'restTime', Number(text) || 0)}
                    keyboardType="numeric"
                  />
                </View>
              </Card>
            ))
          )}
        </Card>

        <View style={styles.actions}>
          <Button
            title="Cancelar"
            onPress={onBack}
            variant="outline"
            style={styles.cancelButton}
          />
          <Button
            title={loading ? "Guardando..." : "Guardar Cambios"}
            onPress={handleSubmit}
            loading={loading}
            style={styles.submitButton}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(231, 76, 60, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  formCard: {
    marginBottom: 20,
    padding: 20,
  },
  exercisesCard: {
    marginBottom: 20,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  exercisesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyExercises: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 4,
  },
  exerciseCard: {
    marginBottom: 12,
    padding: 16,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  removeButton: {
    padding: 4,
  },
  exerciseInputs: {
    gap: 8,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  smallInput: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 40,
  },
  cancelButton: {
    flex: 1,
  },
  submitButton: {
    flex: 2,
  },
});
