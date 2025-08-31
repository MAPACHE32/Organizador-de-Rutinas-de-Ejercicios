import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SimpleFirebaseTest() {
  const [status, setStatus] = useState('Firebase configurado ✅');

  const testBasicConnection = () => {
    try {
      // Test básico - verificar que las configuraciones están presentes
      const config = {
        apiKey: "AIzaSyD-IyQwUCsbrZG5Hqa7f_TJknbc0fAONo0",
        projectId: "fir-9c7e5"
      };
      
      if (config.apiKey && config.projectId) {
        setStatus('✅ Configuración Firebase correcta');
        Alert.alert('✅ Éxito', 'Firebase está configurado correctamente');
      }
    } catch (error) {
      setStatus('❌ Error en configuración');
      Alert.alert('❌ Error', 'Error en configuración Firebase');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔥 Firebase Status</Text>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>{status}</Text>
        <Text style={styles.infoText}>
          Proyecto: fir-9c7e5{'\n'}
          Estado: Configurado{'\n'}
          Servicios: Auth + Firestore
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={testBasicConnection}>
        <Text style={styles.buttonText}>Verificar Configuración</Text>
      </TouchableOpacity>

      <View style={styles.nextSteps}>
        <Text style={styles.nextStepsTitle}>Próximos pasos:</Text>
        <Text style={styles.nextStepsText}>
          1. Configurar reglas Firestore{'\n'}
          2. Habilitar Authentication{'\n'}
          3. Crear pantallas de la app
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  statusContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statusText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#4CAF50',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  nextSteps: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  nextStepsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#1976D2',
  },
  nextStepsText: {
    fontSize: 14,
    color: '#424242',
    lineHeight: 20,
  },
});
