import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { routineService } from '@/services/routineService';
import { Routine } from '@/types/fitness';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Button from '../ui/Button';
import Card from '../ui/Card';
import ConfirmationModal from '../ui/ConfirmationModal';

interface RoutinesListProps {
  onCreateRoutine: () => void;
  onEditRoutine: (routine: Routine) => void;
  onStartWorkout: (routine: Routine) => void;
  onBack: () => void;
}

export default function RoutinesList({ 
  onCreateRoutine, 
  onEditRoutine, 
  onStartWorkout, 
  onBack 
}: RoutinesListProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [routineToDelete, setRoutineToDelete] = useState<Routine | null>(null);

  useEffect(() => {
    loadRoutines();
  }, []);

  const loadRoutines = async () => {
    try {
      setLoading(true);
      const userRoutines = await routineService.getUserRoutines();
      setRoutines(userRoutines);
    } catch (error) {
      console.error('Error loading routines:', error);
      Alert.alert('Error', 'No se pudieron cargar las rutinas');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRoutine = (routine: Routine) => {
    console.log('🗑️ DELETE BUTTON CLICKED - Routine:', routine.name, 'ID:', routine.id);
    setRoutineToDelete(routine);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!routineToDelete) return;
    
    console.log('🔄 USER CONFIRMED DELETE - Starting deletion process...');
    
    try {
      console.log('📞 Calling routineService.deleteRoutine with ID:', routineToDelete.id);
      const success = await routineService.deleteRoutine(routineToDelete.id);
      console.log('✅ Delete service returned:', success);
      
      if (success) {
        console.log('🔄 Updating local state - removing routine from list');
        setRoutines(prev => {
          const newList = prev.filter(r => r.id !== routineToDelete.id);
          console.log('📋 Old count:', prev.length, 'New count:', newList.length);
          return newList;
        });
        console.log('✅ Local state updated successfully');
      } else {
        console.log('❌ Delete failed - showing error');
        Alert.alert('Error', 'No se pudo eliminar la rutina');
      }
    } catch (error) {
      console.error('❌ Exception during delete:', error);
      Alert.alert('Error', 'No se pudo eliminar la rutina');
    } finally {
      setShowDeleteModal(false);
      setRoutineToDelete(null);
    }
  };

  const cancelDelete = () => {
    console.log('❌ User cancelled deletion');
    setShowDeleteModal(false);
    setRoutineToDelete(null);
  };

  const getDifficultyColor = (difficulty: Routine['difficulty']) => {
    switch (difficulty) {
      case 'beginner':
        return '#27ae60';
      case 'intermediate':
        return '#f39c12';
      case 'advanced':
        return '#e74c3c';
      default:
        return colors.primary;
    }
  };

  const getDifficultyLabel = (difficulty: Routine['difficulty']) => {
    switch (difficulty) {
      case 'beginner':
        return 'Principiante';
      case 'intermediate':
        return 'Intermedio';
      case 'advanced':
        return 'Avanzado';
      default:
        return difficulty;
    }
  };

  const getCategoryIcon = (category: Routine['category']) => {
    switch (category) {
      case 'strength':
        return 'barbell';
      case 'cardio':
        return 'heart';
      case 'flexibility':
        return 'body';
      case 'mixed':
        return 'fitness';
      default:
        return 'fitness';
    }
  };

  if (loading) {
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
            <Text style={styles.headerTitle}>Mis Rutinas</Text>
            <View style={styles.placeholder} />
          </View>
        </LinearGradient>
        
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            Cargando rutinas...
          </Text>
        </View>
      </View>
    );
  }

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
          <Text style={styles.headerTitle}>Mis Rutinas</Text>
          <TouchableOpacity onPress={onCreateRoutine} style={styles.addButton}>
            <Ionicons name="add" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {routines.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="fitness-outline" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No tienes rutinas aún
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Crea tu primera rutina para comenzar a entrenar
            </Text>
            <Button
              title="Crear Primera Rutina"
              onPress={onCreateRoutine}
              style={styles.createButton}
            />
          </View>
        ) : (
          <View style={styles.routinesGrid}>
            {routines.map((routine) => (
              <TouchableOpacity
                key={routine.id}
                style={styles.routineCard}
                onPress={() => onStartWorkout(routine)}
                activeOpacity={0.8}
              >
                <Card variant="elevated" style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={styles.categoryContainer}>
                      <Ionicons
                        name={getCategoryIcon(routine.category)}
                        size={20}
                        color={colors.primary}
                      />
                    </View>
                    <View style={styles.cardActions}>
                      <TouchableOpacity
                        onPress={() => onEditRoutine(routine)}
                        style={styles.actionButton}
                      >
                        <Ionicons name="pencil" size={16} color={colors.textSecondary} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => handleDeleteRoutine(routine)}
                        style={styles.actionButton}
                      >
                        <Ionicons name="trash" size={16} color="#e74c3c" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <Text style={[styles.routineName, { color: colors.text }]}>
                    {routine.name}
                  </Text>

                  {routine.description && (
                    <Text style={[styles.routineDescription, { color: colors.textSecondary }]}>
                      {routine.description}
                    </Text>
                  )}

                  <View style={styles.routineStats}>
                    <View style={styles.statItem}>
                      <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                      <Text style={[styles.statText, { color: colors.textSecondary }]}>
                        {routine.estimatedDuration} min
                      </Text>
                    </View>
                    <View style={styles.statItem}>
                      <Ionicons name="list-outline" size={14} color={colors.textSecondary} />
                      <Text style={[styles.statText, { color: colors.textSecondary }]}>
                        {routine.exercises.length} ejercicios
                      </Text>
                    </View>
                  </View>

                  <View style={styles.difficultyContainer}>
                    <View
                      style={[
                        styles.difficultyBadge,
                        { backgroundColor: getDifficultyColor(routine.difficulty) }
                      ]}
                    >
                      <Text style={styles.difficultyText}>
                        {getDifficultyLabel(routine.difficulty)}
                      </Text>
                    </View>
                  </View>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
      
      <ConfirmationModal
        visible={showDeleteModal}
        title="Eliminar Rutina"
        message={routineToDelete ? `¿Estás seguro de que quieres eliminar "${routineToDelete.name}"? Esta acción no se puede deshacer.` : ''}
        confirmText="Eliminar"
        cancelText="Cancelar"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        type="danger"
        icon="trash"
      />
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
    addButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    placeholder: {
      width: 40,
    },
    content: {
      flex: 1,
      paddingHorizontal: 20,
      paddingTop: 20,
    },
    loadingContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    loadingText: {
      fontSize: 16,
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 60,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      marginTop: 16,
      marginBottom: 8,
    },
    emptySubtitle: {
      fontSize: 14,
      textAlign: 'center',
      marginBottom: 24,
    },
    createButton: {
      marginTop: 16,
    },
    routinesGrid: {
      paddingBottom: 20,
    },
    routineCard: {
      marginBottom: 16,
    },
    card: {
      padding: 16,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    categoryContainer: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: 'rgba(255, 107, 53, 0.1)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardActions: {
      flexDirection: 'row',
      gap: 8,
    },
    actionButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: 'rgba(0, 0, 0, 0.05)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    routineName: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    routineDescription: {
      fontSize: 14,
      marginBottom: 12,
      lineHeight: 20,
    },
    routineStats: {
      flexDirection: 'row',
      gap: 16,
      marginBottom: 12,
    },
    statItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    statText: {
      fontSize: 12,
    },
    difficultyContainer: {
      alignItems: 'flex-start',
    },
    difficultyBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    difficultyText: {
      fontSize: 10,
      fontWeight: '600',
      color: '#FFFFFF',
    },
  });
