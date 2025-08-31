import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Exercise } from '@/types/fitness';
import { exerciseDBService } from '@/services/exerciseDBService';
import Card from '@/components/ui/Card';
import Picker from '@/components/ui/Picker';
import ExerciseDetailModal from './ExerciseDetailModal';

interface ExerciseLibraryProps {
  onBack: () => void;
  onSelectExercise?: (exercise: Exercise) => void;
  selectionMode?: boolean;
}

export default function ExerciseLibrary({ 
  onBack, 
  onSelectExercise, 
  selectionMode = false 
}: ExerciseLibraryProps) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [filteredExercises, setFilteredExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBodyPart, setSelectedBodyPart] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState('');
  const [bodyParts, setBodyParts] = useState<string[]>([]);
  const [equipmentTypes, setEquipmentTypes] = useState<string[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = [...exercises];

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(exercise => {
        const name = exercise.name.toLowerCase();
        const bodyPart = exercise.bodyPart.toLowerCase();
        const target = exercise.target.toLowerCase();
        const equipment = exercise.equipment.toLowerCase();
        const secondaryMuscles = exercise.secondaryMuscles.join(' ').toLowerCase();
        
        return name.includes(query) ||
               bodyPart.includes(query) ||
               target.includes(query) ||
               equipment.includes(query) ||
               secondaryMuscles.includes(query);
      });
    }

    // Apply body part filter
    if (selectedBodyPart) {
      filtered = filtered.filter(exercise =>
        exercise.bodyPart.toLowerCase() === selectedBodyPart.toLowerCase()
      );
    }

    // Apply equipment filter
    if (selectedEquipment) {
      filtered = filtered.filter(exercise =>
        exercise.equipment.toLowerCase() === selectedEquipment.toLowerCase()
      );
    }

    setFilteredExercises(filtered);
  }, [exercises, searchQuery, selectedBodyPart, selectedEquipment]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Usar la nueva API de ExerciseDB con 1500 ejercicios
      const [exercisesData, bodyPartsData] = await Promise.all([
        exerciseDBService.getAllExercises(100), // Cargar 100 ejercicios inicialmente
        exerciseDBService.getBodyPartsList(),
      ]);

      setExercises(exercisesData);
      setBodyParts(bodyPartsData);
      
      // Extraer tipos de equipo de los ejercicios cargados
      const equipmentSet = new Set<string>();
      exercisesData.forEach(exercise => {
        equipmentSet.add(exercise.equipment);
      });
      setEquipmentTypes(Array.from(equipmentSet));
      
    } catch (error) {
      console.error('Error loading exercises:', error);
      console.error('No se pudieron cargar los ejercicios desde ExerciseDB');
    } finally {
      setLoading(false);
    }
  };



  const clearFilters = () => {
    setSearchQuery('');
    setSelectedBodyPart('');
    setSelectedEquipment('');
  };

  const handleExercisePress = (exercise: Exercise) => {
    if (selectionMode && onSelectExercise) {
      onSelectExercise(exercise);
    } else {
      // Show exercise details in modal
      setSelectedExercise(exercise);
      setModalVisible(true);
    }
  };

  const getBodyPartIcon = (bodyPart: string) => {
    const icons: { [key: string]: string } = {
      chest: 'body-outline',
      legs: 'walk-outline',
      back: 'fitness-outline',
      shoulders: 'body-outline',
      arms: 'barbell-outline',
      core: 'body-outline',
      cardio: 'heart-outline',
    };
    return icons[bodyPart] || 'fitness-outline';
  };

  const getBodyPartColor = (bodyPart: string) => {
    const colors: { [key: string]: string[] } = {
      chest: ['#FF6B6B', '#FF8E8E'],
      legs: ['#4ECDC4', '#44A08D'],
      back: ['#45B7D1', '#96C93D'],
      shoulders: ['#FFA726', '#FFB74D'],
      arms: ['#AB47BC', '#CE93D8'],
      core: ['#66BB6A', '#81C784'],
      cardio: ['#EF5350', '#E57373'],
    };
    return colors[bodyPart] || ['#9E9E9E', '#BDBDBD'];
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.header}
        >
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Biblioteca de Ejercicios</Text>
        </LinearGradient>
        
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#667eea" />
          <Text style={styles.loadingText}>Cargando ejercicios...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {selectionMode ? 'Seleccionar Ejercicio' : 'Biblioteca de Ejercicios'}
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar ejercicios..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <View style={styles.filterRow}>
            <View style={styles.filterItem}>
              <Picker
                label="Grupo Muscular"
                value={selectedBodyPart}
                onValueChange={setSelectedBodyPart}
                options={[
                  { label: 'Todos', value: '' },
                  ...bodyParts.map(bp => ({ 
                    label: bp.charAt(0).toUpperCase() + bp.slice(1), 
                    value: bp 
                  }))
                ]}
              />
            </View>
            <View style={styles.filterItem}>
              <Picker
                label="Equipamiento"
                value={selectedEquipment}
                onValueChange={setSelectedEquipment}
                options={[
                  { label: 'Todos', value: '' },
                  ...equipmentTypes.map(eq => ({ 
                    label: eq.charAt(0).toUpperCase() + eq.slice(1), 
                    value: eq 
                  }))
                ]}
              />
            </View>
          </View>
          
          {(searchQuery || selectedBodyPart || selectedEquipment) && (
            <TouchableOpacity style={styles.clearFiltersButton} onPress={clearFilters}>
              <Ionicons name="refresh" size={16} color="#667eea" />
              <Text style={styles.clearFiltersText}>Limpiar Filtros</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Results Count */}
        <Text style={styles.resultsCount}>
          {filteredExercises.length} ejercicio{filteredExercises.length !== 1 ? 's' : ''} encontrado{filteredExercises.length !== 1 ? 's' : ''}
        </Text>

        {/* Exercise List */}
        <ScrollView style={styles.exercisesList} showsVerticalScrollIndicator={false}>
          {filteredExercises.map((exercise) => (
            <TouchableOpacity
              key={exercise.id}
              onPress={() => handleExercisePress(exercise)}
              activeOpacity={0.7}
            >
              <Card style={styles.exerciseCard}>
                <View style={styles.exerciseHeader}>
                  <LinearGradient
                    colors={getBodyPartColor(exercise.bodyPart)}
                    style={styles.exerciseIcon}
                  >
                    <Ionicons 
                      name={getBodyPartIcon(exercise.bodyPart) as any} 
                      size={24} 
                      color="white" 
                    />
                  </LinearGradient>
                  <View style={styles.exerciseInfo}>
                    <Text style={styles.exerciseName}>{exercise.name}</Text>
                    <Text style={styles.exerciseTarget}>{exercise.target}</Text>
                  </View>
                  {selectionMode && (
                    <Ionicons name="add-circle" size={24} color="#667eea" />
                  )}
                </View>
                
                <View style={styles.exerciseDetails}>
                  <View style={styles.exerciseTag}>
                    <Text style={styles.exerciseTagText}>
                      {exercise.bodyPart.charAt(0).toUpperCase() + exercise.bodyPart.slice(1)}
                    </Text>
                  </View>
                  <View style={styles.exerciseTag}>
                    <Text style={styles.exerciseTagText}>
                      {exercise.equipment.charAt(0).toUpperCase() + exercise.equipment.slice(1)}
                    </Text>
                  </View>
                </View>

                {exercise.secondaryMuscles.length > 0 && (
                  <Text style={styles.secondaryMuscles}>
                    Músculos secundarios: {exercise.secondaryMuscles.join(', ')}
                  </Text>
                )}
              </Card>
            </TouchableOpacity>
          ))}
          
          {filteredExercises.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="search" size={64} color="#ccc" />
              <Text style={styles.emptyStateTitle}>No se encontraron ejercicios</Text>
              <Text style={styles.emptyStateText}>
                Intenta ajustar los filtros o cambiar el término de búsqueda
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Exercise Detail Modal */}
      <ExerciseDetailModal
        exercise={selectedExercise}
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setSelectedExercise(null);
        }}
      />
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
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  filtersContainer: {
    marginBottom: 20,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
  },
  filterItem: {
    flex: 1,
  },
  clearFiltersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingVertical: 8,
  },
  clearFiltersText: {
    marginLeft: 5,
    color: '#667eea',
    fontWeight: '500',
  },
  resultsCount: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  exercisesList: {
    flex: 1,
  },
  exerciseCard: {
    marginBottom: 15,
    padding: 15,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  exerciseIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  exerciseTarget: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  exerciseDetails: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  exerciseTag: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  exerciseTagText: {
    fontSize: 12,
    color: '#666',
    textTransform: 'capitalize',
  },
  secondaryMuscles: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 15,
    marginBottom: 5,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
