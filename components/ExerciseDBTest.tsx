import { exerciseDBService } from '@/services/exerciseDBService';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';

export default function ExerciseDBTest() {
  const [exercises, setExercises] = useState<any[]>([]);
  const [bodyParts, setBodyParts] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<string[]>([]);

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${result}`]);
  };

  const testAPI = async () => {
    setLoading(true);
    setTestResults([]);
    addTestResult('🚀 Probando ExerciseDB V2 API...');

    try {
      // Probar API V2 directamente
      addTestResult('🆕 Probando ExerciseDB V2 API...');
      
      const v2Urls = [
        'https://v2.exercisedb.dev/exercises',
        'https://v2.exercisedb.dev/api/exercises',
        'https://api.v2.exercisedb.dev/exercises',
        'https://exercisedb-v2.vercel.app/api/exercises'
      ];
      
      for (const url of v2Urls) {
        try {
          addTestResult(`🔍 Probando V2: ${url}`);
          const response = await fetch(url);
          
          if (response.ok) {
            const data = await response.json();
            console.log(`🆕 Datos V2 de ${url}:`, JSON.stringify(data, null, 2));
            
            if (Array.isArray(data) && data.length > 0) {
              const exercise = data[0];
              addTestResult(`✅ V2 API funciona: ${data.length} ejercicios`);
              addTestResult(`📝 Estructura V2: ${Object.keys(exercise).join(', ')}`);
              
              // Verificar si tiene imageUrl y videoUrl
              if (exercise.imageUrl) {
                addTestResult(`🖼️ imageUrl: ${exercise.imageUrl}`);
                // Probar diferentes bases para construir URL completa
                const possibleBases = [
                  'https://v2.exercisedb.dev/images/',
                  'https://cdn.exercisedb.dev/images/',
                  'https://assets.exercisedb.dev/',
                  'https://v2.exercisedb.dev/'
                ];
                
                for (const base of possibleBases) {
                  const fullUrl = base + exercise.imageUrl;
                  addTestResult(`🔗 Probando: ${fullUrl}`);
                }
              }
              
              if (exercise.videoUrl) {
                addTestResult(`🎥 videoUrl: ${exercise.videoUrl}`);
              }
              
              addTestResult(`🎯 Ejercicio V2: ${exercise.name}`);
              addTestResult(`🆔 ID V2: ${exercise.exerciseId}`);
              
              // Si encontramos la estructura correcta, salir
              if (exercise.imageUrl || exercise.videoUrl) {
                addTestResult(`🎉 ¡Encontrada estructura V2 con medios!`);
                break;
              }
            }
          } else {
            addTestResult(`❌ V2 ${url}: Error ${response.status}`);
          }
        } catch (error) {
          addTestResult(`❌ V2 ${url}: Error de conexión`);
        }
      }
      // Probar diferentes URLs de ExerciseDB
      const urlsToTest = [
        'https://exercisedb-api.vercel.app/api/v1/exercises',
        'https://v2.exercisedb.dev/api/exercises', 
        'https://api.exercisedb.dev/v1/exercises',
        'https://exercisedb.p.rapidapi.com/exercises?limit=5'
      ];
      
      for (const url of urlsToTest) {
        try {
          addTestResult(`🔍 Probando: ${url}`);
          
          const headers: any = { 'Content-Type': 'application/json' };
          if (url.includes('rapidapi')) {
            headers['X-RapidAPI-Key'] = 'b8577d4b5emsh8b2f3c8c0b5a0b2p1c0e5ejsn123456789abc';
            headers['X-RapidAPI-Host'] = 'exercisedb.p.rapidapi.com';
          }
          
          const response = await fetch(url, {
            method: 'GET',
            headers
          });
          
          if (response.ok) {
            const data = await response.json();
            console.log(`📊 Datos de ${url}:`, JSON.stringify(data[0] || data, null, 2));
            
            if (Array.isArray(data) && data.length > 0) {
              addTestResult(`✅ ${url}: ${data.length} ejercicios`);
              addTestResult(`📝 Estructura: ${Object.keys(data[0]).join(', ')}`);
              
              // Buscar propiedades de imagen
              const imageProps = Object.keys(data[0]).filter(key => 
                key.toLowerCase().includes('gif') || 
                key.toLowerCase().includes('image') || 
                key.toLowerCase().includes('url') ||
                key.toLowerCase().includes('video') ||
                key.toLowerCase().includes('media')
              );
              addTestResult(`🖼️ Props imagen: ${imageProps.join(', ') || 'NINGUNA'}`);
              
              // Mostrar valores de propiedades de imagen
              imageProps.forEach(prop => {
                if (data[0][prop]) {
                  addTestResult(`  ${prop}: ${data[0][prop]}`);
                }
              });
              
              // Mostrar primer ejercicio
              const firstExercise = data[0];
              addTestResult(`🎯 Ejercicio: ${firstExercise.name || firstExercise.title || 'Sin nombre'}`);
              
              // Si encontramos datos válidos, salir del loop
              if (imageProps.length > 0) {
                addTestResult(`🎉 ¡Encontrada API con imágenes!`);
                break;
              }
            } else {
              addTestResult(`✅ ${url}: Respuesta válida pero no es array`);
              console.log(`📊 Respuesta completa de ${url}:`, JSON.stringify(data, null, 2));
              
              // Analizar la estructura de la respuesta
              if (typeof data === 'object' && data !== null) {
                const keys = Object.keys(data);
                addTestResult(`🔑 Claves principales: ${keys.join(', ')}`);
                
                // Buscar si hay un array dentro del objeto
                keys.forEach(key => {
                  if (Array.isArray(data[key])) {
                    addTestResult(`📊 Array encontrado en '${key}': ${data[key].length} elementos`);
                    if (data[key].length > 0) {
                      addTestResult(`📝 Estructura del primer elemento: ${Object.keys(data[key][0]).join(', ')}`);
                      
                      // Buscar propiedades de imagen en el primer elemento
                      const imageProps = Object.keys(data[key][0]).filter(prop => 
                        prop.toLowerCase().includes('gif') || 
                        prop.toLowerCase().includes('image') || 
                        prop.toLowerCase().includes('url') ||
                        prop.toLowerCase().includes('video') ||
                        prop.toLowerCase().includes('media')
                      );
                      
                      if (imageProps.length > 0) {
                        addTestResult(`🎉 ¡Props de imagen encontradas en '${key}': ${imageProps.join(', ')}!`);
                        imageProps.forEach(prop => {
                          if (data[key][0][prop]) {
                            addTestResult(`  ${prop}: ${data[key][0][prop]}`);
                          }
                        });
                      }
                    }
                  }
                });
              }
            }
          } else {
            addTestResult(`❌ ${url}: Error ${response.status}`);
          }
        } catch (error) {
          addTestResult(`❌ ${url}: Error de conexión`);
        }
      }
      
      // Probar endpoints específicos de la API de Vercel que funcionó
      addTestResult('🔍 Probando endpoints de Vercel API...');
      const vercelEndpoints = [
        'https://exercisedb-api.vercel.app/api/v1/exercises?limit=5',
        'https://exercisedb-api.vercel.app/api/v1/exercises/1',
        'https://exercisedb-api.vercel.app/api/v1/bodyparts',
        'https://exercisedb-api.vercel.app/api/v1/equipment'
      ];
      
      for (const endpoint of vercelEndpoints) {
        try {
          addTestResult(`🔍 Probando: ${endpoint}`);
          const response = await fetch(endpoint);
          
          if (response.ok) {
            const data = await response.json();
            console.log(`📊 Datos de ${endpoint}:`, JSON.stringify(data, null, 2));
            
            const isArray = Array.isArray(data);
            addTestResult(`✅ ${endpoint}: ${isArray ? data.length + ' items' : 'Object'}`);
            
            if (isArray && data.length > 0) {
              addTestResult(`📝 Estructura: ${Object.keys(data[0]).join(', ')}`);
              
              // Buscar propiedades de imagen
              const imageProps = Object.keys(data[0]).filter(prop => 
                prop.toLowerCase().includes('gif') || 
                prop.toLowerCase().includes('image') || 
                prop.toLowerCase().includes('url') ||
                prop.toLowerCase().includes('video') ||
                prop.toLowerCase().includes('media')
              );
              
              if (imageProps.length > 0) {
                addTestResult(`🎉 ¡Props de imagen: ${imageProps.join(', ')}!`);
                imageProps.forEach(prop => {
                  if (data[0][prop]) {
                    addTestResult(`  ${prop}: ${data[0][prop]}`);
                  }
                });
              }
            }
          } else {
            addTestResult(`❌ ${endpoint}: Error ${response.status}`);
          }
        } catch (error) {
          addTestResult(`❌ ${endpoint}: Error de conexión`);
        }
      }
      
      // Test 1: Get exercises
      addTestResult('📋 Probando obtener ejercicios...');
      const exercisesData = await exerciseDBService.getAllExercises(10);
      setExercises(exercisesData);
      addTestResult(`✅ Ejercicios obtenidos: ${exercisesData.length}`);
      
      // Debug: Log first exercise data
      if (exercisesData.length > 0) {
        console.log('🔍 Primer ejercicio completo:', JSON.stringify(exercisesData[0], null, 2));
        addTestResult(`🔍 GIF URL construida: ${(exercisesData[0] as any).gifUrl || 'NO gifUrl'}`);
        addTestResult(`🔍 Image URL: ${(exercisesData[0] as any).imageUrl || 'NO imageUrl'}`);
        addTestResult(`🔍 ID del ejercicio: ${(exercisesData[0] as any).exerciseDbId || 'NO ID'}`);
        addTestResult(`🔍 Todas las propiedades: ${Object.keys(exercisesData[0]).join(', ')}`);
      }

      // Test 2: Get body parts
      addTestResult('💪 Probando obtener partes del cuerpo...');
      const bodyPartsData = await exerciseDBService.getBodyPartsList();
      setBodyParts(bodyPartsData);
      addTestResult(`✅ Partes del cuerpo: ${bodyPartsData.length}`);

      // Test 3: Get equipment
      addTestResult('🏋️ Probando obtener equipos...');
      const equipment = await exerciseDBService.getEquipmentList();
      addTestResult(`✅ Equipos disponibles: ${equipment.length}`);

      // Test 4: Get specific exercise
      if (exercisesData.length > 0) {
        addTestResult('🎯 Probando obtener ejercicio específico...');
        const specificExercise = await exerciseDBService.getExerciseById((exercisesData[0] as any).exerciseDbId);
        addTestResult(`✅ Ejercicio específico: ${specificExercise.name}`);
      }

      addTestResult('🎉 ¡Todas las pruebas completadas exitosamente!');
      
    } catch (error) {
      addTestResult(`❌ Error: ${error}`);
      Alert.alert('Error', `No se pudo conectar con ExerciseDB API: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>ExerciseDB API Test</Text>
      
      <TouchableOpacity 
        style={[styles.button, loading && styles.buttonDisabled]} 
        onPress={testAPI}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Probando API...' : 'Probar ExerciseDB API'}
        </Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#667eea" />
          <Text style={styles.loadingText}>Conectando con ExerciseDB...</Text>
        </View>
      )}

      {/* Test Results */}
      {testResults.length > 0 && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>Resultados de las pruebas:</Text>
          {testResults.map((result, index) => (
            <Text key={index} style={styles.resultText}>{result}</Text>
          ))}
        </View>
      )}

      {/* Sample Exercises */}
      {exercises.length > 0 && (
        <View style={styles.exercisesContainer}>
          <Text style={styles.sectionTitle}>Ejercicios de muestra:</Text>
          {exercises.slice(0, 5).map((exercise, index) => (
            <View key={index} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <Text style={styles.exerciseDetails}>
                    Músculo: {exercise.bodyPart} | Equipo: {exercise.equipment}
                  </Text>
                  <Text style={styles.exerciseDetails}>Músculo: {exercise.category} | Equipo: {exercise.equipment.join(', ')}</Text>
                  <Text style={styles.exerciseTarget}>Objetivo: {exercise.muscleGroups[0]}</Text>
                </View>
                {(exercise.gifUrl || exercise.exerciseDbId) && (
                  <Image 
                    source={{ uri: `https://v2.exercisedb.io/image/${exercise.exerciseDbId}` }}
                    style={styles.exerciseGif}
                    onError={() => console.log(`Error cargando imagen: ${exercise.exerciseDbId}`)}
                  />
                )}
              </View>
              {exercise.instructions && exercise.instructions.length > 0 && (
                <View style={styles.instructionsContainer}>
                  <Text style={styles.instructionsTitle}>Instrucciones:</Text>
                  {exercise.instructions.slice(0, 3).map((instruction: string, idx: number) => (
                    <Text key={idx} style={styles.instructionText}>• {instruction}</Text>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Body Parts */}
      {bodyParts.length > 0 && (
        <View style={styles.bodyPartsContainer}>
          <Text style={styles.sectionTitle}>Partes del cuerpo disponibles:</Text>
          <View style={styles.tagsContainer}>
            {bodyParts.map((part, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{part}</Text>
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
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  button: {
    backgroundColor: '#667eea',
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
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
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
    marginBottom: 10,
    color: '#333',
  },
  resultText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#555',
  },
  exercisesContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  exerciseCard: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  exerciseInfo: {
    flex: 1,
    marginRight: 15,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  exerciseDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  exerciseTarget: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
  },
  exerciseGif: {
    width: 120,
    height: 120,
    borderRadius: 8,
    backgroundColor: '#e9ecef',
  },
  instructionsContainer: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#dee2e6',
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
    marginBottom: 5,
  },
  instructionText: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 2,
    lineHeight: 16,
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
    gap: 8,
  },
  tag: {
    backgroundColor: '#667eea',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  tagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
});
