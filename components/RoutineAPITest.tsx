import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image } from 'react-native';
import { routineService } from '@/services/routineService';
import { exerciseDBService } from '@/services/exerciseDBService';
import { Exercise } from '@/types/fitness';

export default function RoutineAPITest() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<string[]>([]);

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, result]);
  };

  const testRoutineAPI = async () => {
    setLoading(true);
    setTestResults([]);
    addTestResult('🧪 Iniciando prueba de Routine API...');
    addTestResult('👀 Revisa la consola del navegador para logs detallados');

    try {
      // Test 0: Direct ExerciseDB API Test
      addTestResult('🔧 Probando exerciseDBService directamente...');
      try {
        const directAPIExercises = await exerciseDBService.getAllExercises(10);
        addTestResult(`✅ API directa: ${directAPIExercises.length} ejercicios`);
        if (directAPIExercises.length > 0) {
          addTestResult(`🎯 Primer ejercicio API: ${directAPIExercises[0].name}`);
          addTestResult(`🖼️ GIF directo: ${directAPIExercises[0].gifUrl || 'VACÍA'}`);
        }
      } catch (apiError) {
        addTestResult(`❌ Error en API directa: ${apiError}`);
      }

      // Test 1: Get Available Exercises
      addTestResult('📋 Probando getAvailableExercises()...');
      const availableExercises = await routineService.getAvailableExercises();
      addTestResult(`✅ ${availableExercises.length} ejercicios obtenidos`);
      
      // Check if we got real API data or mock data
      if (availableExercises.length === 18) {
        addTestResult('⚠️ DETECTADO: Usando datos MOCK (18 ejercicios)');
      } else if (availableExercises.length >= 200) {
        addTestResult('🎉 DETECTADO: Usando datos de API REAL!');
      } else {
        addTestResult(`🤔 DETECTADO: ${availableExercises.length} ejercicios - origen incierto`);
      }
      
      if (availableExercises.length > 0) {
        const firstExercise = availableExercises[0];
        addTestResult(`🎯 Primer ejercicio: ${firstExercise.name}`);
        addTestResult(`🖼️ GIF URL: ${firstExercise.gifUrl || 'VACÍA'}`);
        addTestResult(`💪 Músculo: ${firstExercise.target}`);
        addTestResult(`🏋️ Equipo: ${firstExercise.equipment}`);
        
        // Test if GIF URL is real (not empty)
        if (firstExercise.gifUrl && firstExercise.gifUrl !== '') {
          addTestResult('✅ GIF URL válida encontrada!');
          if (firstExercise.gifUrl.includes('static.exercisedb.dev')) {
            addTestResult('🎯 CONFIRMADO: URL de ExerciseDB API!');
          }
        } else {
          addTestResult('❌ GIF URL vacía - usando datos mock');
        }
      }

      // Test 2: Search Exercises
      addTestResult('🔍 Probando searchExercises("push")...');
      const searchResults = await routineService.searchExercises('push');
      addTestResult(`✅ ${searchResults.length} ejercicios encontrados con "push"`);

      // Test 3: Get Body Parts
      addTestResult('🎯 Probando getBodyParts()...');
      const bodyParts = await routineService.getBodyParts();
      addTestResult(`✅ ${bodyParts.length} partes del cuerpo: ${bodyParts.slice(0, 3).join(', ')}...`);

      // Test 4: Get Equipment Types
      addTestResult('🏋️ Probando getEquipmentTypes()...');
      const equipmentTypes = await routineService.getEquipmentTypes();
      addTestResult(`✅ ${equipmentTypes.length} tipos de equipo: ${equipmentTypes.slice(0, 3).join(', ')}...`);

      setExercises(availableExercises.slice(0, 5)); // Show first 5 exercises
      addTestResult('🎉 ¡Prueba completada!');

    } catch (error) {
      addTestResult(`❌ Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧪 Prueba de Routine API</Text>
      
      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]} 
        onPress={testRoutineAPI}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? '⏳ Probando...' : '🚀 Probar Routine API'}
        </Text>
      </TouchableOpacity>

      <ScrollView style={styles.results}>
        {testResults.map((result, index) => (
          <Text key={index} style={styles.resultText}>
            {result}
          </Text>
        ))}
      </ScrollView>

      {exercises.length > 0 && (
        <View style={styles.exercisesSection}>
          <Text style={styles.sectionTitle}>📋 Primeros 5 Ejercicios:</Text>
          {exercises.map((exercise, index) => (
            <View key={index} style={styles.exerciseCard}>
              <Text style={styles.exerciseName}>{exercise.name}</Text>
              <Text style={styles.exerciseDetails}>
                💪 {exercise.target} | 🏋️ {exercise.equipment}
              </Text>
              {exercise.gifUrl && exercise.gifUrl !== '' ? (
                <View style={styles.gifContainer}>
                  <Image 
                    source={{ uri: exercise.gifUrl }} 
                    style={styles.gif}
                    onError={() => console.log('Error loading GIF')}
                  />
                  <Text style={styles.gifUrl}>🔗 {exercise.gifUrl}</Text>
                </View>
              ) : (
                <Text style={styles.noGif}>❌ Sin GIF (datos mock)</Text>
              )}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  results: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    maxHeight: 200,
    marginBottom: 20,
  },
  resultText: {
    fontSize: 14,
    marginBottom: 5,
    fontFamily: 'monospace',
  },
  exercisesSection: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  exerciseCard: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 10,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  exerciseDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  gifContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  gif: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  gifUrl: {
    fontSize: 10,
    color: '#007AFF',
    marginTop: 5,
    textAlign: 'center',
  },
  noGif: {
    fontSize: 12,
    color: '#ff6b6b',
    fontStyle: 'italic',
  },
});
