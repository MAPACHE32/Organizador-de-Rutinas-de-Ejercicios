import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { exerciseDBService } from '@/services/exerciseDBService';
import AutoTranslationService from '@/services/autoTranslationService';

interface TranslationComparison {
  original: string;
  localTranslation: string;
  autoTranslation: string;
}

export default function TranslationTest() {
  const [comparisons, setComparisons] = useState<TranslationComparison[]>([]);
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<string[]>([]);

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, result]);
  };

  const testTranslations = async () => {
    setLoading(true);
    setTestResults([]);
    setComparisons([]);
    
    try {
      addTestResult('🔄 Obteniendo ejercicios de la API...');
      
      // Obtener algunos ejercicios de prueba
      const allExercises = await exerciseDBService.getAllExercises(3);
      const exercises = allExercises.slice(0, 3).map(exercise => ({
        exerciseId: exercise.id,
        name: exercise.name,
        gifUrl: exercise.gifUrl,
        targetMuscles: [exercise.target],
        bodyParts: [exercise.bodyPart],
        equipments: [exercise.equipment],
        secondaryMuscles: exercise.secondaryMuscles,
        instructions: exercise.instructions
      }));
      
      if (exercises.length === 0) {
        addTestResult('❌ No se pudieron obtener ejercicios');
        return;
      }

      addTestResult(`✅ ${exercises.length} ejercicios obtenidos`);
      addTestResult('');
      addTestResult('🔄 Comparando traducciones...');

      const newComparisons: TranslationComparison[] = [];

      for (const exercise of exercises) {
        // Traducción local (actual)
        const localExercise = exerciseDBService.convertToAppExercise(exercise);
        
        // Traducción automática (nueva)
        const autoExercise = await exerciseDBService.convertToAppExerciseAsync(exercise);

        // Comparar nombres
        newComparisons.push({
          original: `Nombre: ${exercise.name}`,
          localTranslation: localExercise.name,
          autoTranslation: autoExercise.name
        });

        // Comparar primera instrucción
        if (exercise.instructions.length > 0) {
          newComparisons.push({
            original: `Instrucción: ${exercise.instructions[0]}`,
            localTranslation: localExercise.instructions[0] || 'Sin traducción',
            autoTranslation: autoExercise.instructions[0] || 'Sin traducción'
          });
        }

        // Pequeña pausa para no sobrecargar la API
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      setComparisons(newComparisons);
      addTestResult('✅ Comparación completada');
      
      // Mostrar estadísticas del cache
      const cacheStats = AutoTranslationService.getCacheStats();
      addTestResult(`📊 Cache: ${cacheStats.size} traducciones guardadas`);

    } catch (error) {
      addTestResult(`❌ Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const clearCache = () => {
    AutoTranslationService.clearCache();
    addTestResult('🗑️ Cache limpiado');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🌐 Prueba de Traducción Automática</Text>
        <Text style={styles.subtitle}>
          Compara la traducción local vs automática
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.testButton]} 
          onPress={testTranslations}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>🧪 Probar Traducciones</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.clearButton]} 
          onPress={clearCache}
        >
          <Text style={styles.buttonText}>🗑️ Limpiar Cache</Text>
        </TouchableOpacity>
      </View>

      {/* Resultados de la prueba */}
      {testResults.length > 0 && (
        <View style={styles.resultsContainer}>
          <Text style={styles.sectionTitle}>📋 Resultados:</Text>
          {testResults.map((result, index) => (
            <Text key={index} style={styles.resultText}>
              {result}
            </Text>
          ))}
        </View>
      )}

      {/* Comparaciones */}
      {comparisons.length > 0 && (
        <View style={styles.comparisonsContainer}>
          <Text style={styles.sectionTitle}>🔍 Comparaciones:</Text>
          {comparisons.map((comparison, index) => (
            <View key={index} style={styles.comparisonCard}>
              <Text style={styles.originalText}>
                📝 Original: {comparison.original}
              </Text>
              
              <View style={styles.translationRow}>
                <View style={styles.translationColumn}>
                  <Text style={styles.translationLabel}>🏠 Local:</Text>
                  <Text style={styles.localTranslation}>
                    {comparison.localTranslation}
                  </Text>
                </View>
                
                <View style={styles.translationColumn}>
                  <Text style={styles.translationLabel}>🤖 Auto:</Text>
                  <Text style={styles.autoTranslation}>
                    {comparison.autoTranslation}
                  </Text>
                </View>
              </View>
              
              {/* Indicador de mejora */}
              {comparison.autoTranslation !== comparison.localTranslation && (
                <View style={styles.improvementIndicator}>
                  <Text style={styles.improvementText}>
                    {comparison.autoTranslation.length > comparison.localTranslation.length ? 
                      '📈 Traducción más completa' : 
                      '🎯 Traducción más concisa'
                    }
                  </Text>
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>ℹ️ Información:</Text>
        <Text style={styles.infoText}>
          • La traducción automática usa LibreTranslate (gratuita)
        </Text>
        <Text style={styles.infoText}>
          • Fallback a diccionario local si falla la API
        </Text>
        <Text style={styles.infoText}>
          • Cache para evitar traducciones repetidas
        </Text>
        <Text style={styles.infoText}>
          • Pausa de 100ms entre traducciones para no sobrecargar
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  testButton: {
    backgroundColor: '#007AFF',
  },
  clearButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultsContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
    fontFamily: 'monospace',
  },
  comparisonsContainer: {
    marginBottom: 20,
  },
  comparisonCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  originalText: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  translationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  translationColumn: {
    flex: 1,
    marginHorizontal: 5,
  },
  translationLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  localTranslation: {
    fontSize: 14,
    color: '#007AFF',
    backgroundColor: '#F0F8FF',
    padding: 8,
    borderRadius: 5,
    minHeight: 40,
  },
  autoTranslation: {
    fontSize: 14,
    color: '#34C759',
    backgroundColor: '#F0FFF0',
    padding: 8,
    borderRadius: 5,
    minHeight: 40,
  },
  improvementIndicator: {
    marginTop: 10,
    padding: 8,
    backgroundColor: '#FFF3CD',
    borderRadius: 5,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  improvementText: {
    fontSize: 12,
    color: '#856404',
    fontStyle: 'italic',
  },
  infoContainer: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#1976D2',
    marginBottom: 5,
  },
});
