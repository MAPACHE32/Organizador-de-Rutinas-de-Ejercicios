import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet } from 'react-native';
import { exerciseDBService } from '../services/exerciseDBService';

export default function VercelAPITest() {
  const [loading, setLoading] = useState(false);
  const [exercises, setExercises] = useState<any[]>([]);
  const [bodyParts, setBodyParts] = useState<string[]>([]);
  const [testResults, setTestResults] = useState<string[]>([]);

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${result}`]);
  };

  const testNewAPI = async () => {
    setLoading(true);
    setTestResults([]);
    setExercises([]);
    setBodyParts([]);

    try {
      addTestResult('🚀 Probando nueva API de Vercel...');

      // Test 1: Obtener ejercicios
      addTestResult('📋 Obteniendo ejercicios...');
      const exercisesList = await exerciseDBService.getAllExercises(5);
      setExercises(exercisesList);
      addTestResult(`✅ Ejercicios obtenidos: ${exercisesList.length}`);
      
      if (exercisesList.length > 0) {
        const firstExercise = exercisesList[0];
        addTestResult(`🎯 Primer ejercicio: ${firstExercise.name}`);
        addTestResult(`🖼️ URL del GIF: ${firstExercise.gifUrl}`);
        addTestResult(`💪 Músculos: ${firstExercise.muscleGroups.join(', ')}`);
      }

      // Test 2: Obtener partes del cuerpo
      addTestResult('🦴 Obteniendo partes del cuerpo...');
      const bodyPartsList = await exerciseDBService.getBodyPartsList();
      setBodyParts(bodyPartsList);
      addTestResult(`✅ Partes del cuerpo: ${bodyPartsList.length}`);
      addTestResult(`📝 Lista: ${bodyPartsList.join(', ')}`);

      addTestResult('🎉 ¡Todas las pruebas completadas exitosamente!');

    } catch (error) {
      addTestResult(`❌ Error: ${error}`);
      console.error('Error en test:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔬 Test API Vercel ExerciseDB</Text>
        <Text style={styles.subtitle}>Probando la nueva integración con GIFs válidos</Text>
      </View>

      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]} 
        onPress={testNewAPI}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? '⏳ Probando...' : '🚀 Probar Nueva API'}
        </Text>
      </TouchableOpacity>

      {/* Resultados del test */}
      {testResults.length > 0 && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>📊 Resultados:</Text>
          {testResults.map((result, index) => (
            <Text key={index} style={styles.resultText}>{result}</Text>
          ))}
        </View>
      )}

      {/* Mostrar ejercicios */}
      {exercises.length > 0 && (
        <View style={styles.exercisesContainer}>
          <Text style={styles.sectionTitle}>💪 Ejercicios Obtenidos:</Text>
          {exercises.map((exercise, index) => (
            <View key={index} style={styles.exerciseCard}>
              <Text style={styles.exerciseName}>{exercise.name}</Text>
              <Text style={styles.exerciseCategory}>📂 {exercise.category}</Text>
              <Text style={styles.exerciseMuscles}>💪 {exercise.muscleGroups.join(', ')}</Text>
              <Text style={styles.exerciseEquipment}>🏋️ {exercise.equipment.join(', ')}</Text>
              
              {/* Mostrar GIF */}
              <View style={styles.imageContainer}>
                <Text style={styles.imageLabel}>🎬 GIF del ejercicio:</Text>
                <Image 
                  source={{ uri: exercise.gifUrl }}
                  style={styles.exerciseImage}
                  onError={() => console.log('Error cargando GIF:', exercise.gifUrl)}
                  onLoad={() => console.log('GIF cargado exitosamente:', exercise.gifUrl)}
                />
                <Text style={styles.imageUrl}>{exercise.gifUrl}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Mostrar partes del cuerpo */}
      {bodyParts.length > 0 && (
        <View style={styles.bodyPartsContainer}>
          <Text style={styles.sectionTitle}>🦴 Partes del Cuerpo:</Text>
          <View style={styles.tagsContainer}>
            {bodyParts.map((bodyPart, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{bodyPart}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultsContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 12,
    color: '#34495e',
    marginBottom: 2,
    fontFamily: 'monospace',
  },
  exercisesContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  exerciseCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  exerciseCategory: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 3,
  },
  exerciseMuscles: {
    fontSize: 14,
    color: '#e74c3c',
    marginBottom: 3,
  },
  exerciseEquipment: {
    fontSize: 14,
    color: '#f39c12',
    marginBottom: 10,
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  imageLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  exerciseImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    backgroundColor: '#ecf0f1',
  },
  imageUrl: {
    fontSize: 10,
    color: '#95a5a6',
    marginTop: 5,
    textAlign: 'center',
  },
  bodyPartsContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#3498db',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    margin: 2,
  },
  tagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
