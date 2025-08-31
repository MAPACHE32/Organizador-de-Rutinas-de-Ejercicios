import { addDoc, collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../config/firebase';
import { authService } from '../services/authService';

export default function FirebaseTest() {
  const [connectionStatus, setConnectionStatus] = useState('Verificando...');
  const [authStatus, setAuthStatus] = useState('No autenticado');
  const [firestoreStatus, setFirestoreStatus] = useState('Verificando...');

  useEffect(() => {
    testFirebaseConnection();
  }, []);

  const testFirebaseConnection = async () => {
    try {
      // Test 1: Verificar inicialización de Firebase
      if (auth && db) {
        setConnectionStatus('✅ Firebase inicializado correctamente');
      } else {
        setConnectionStatus('❌ Error en inicialización');
        return;
      }

      // Test 2: Verificar Firestore
      try {
        const testCollection = collection(db, 'test');
        await getDocs(testCollection);
        setFirestoreStatus('✅ Firestore conectado');
      } catch (error) {
        setFirestoreStatus('❌ Error en Firestore: ' + (error as Error).message);
      }

      // Test 3: Verificar Auth
      const unsubscribe = authService.onAuthStateChange((user) => {
        if (user) {
          setAuthStatus(`✅ Usuario: ${user.email}`);
        } else {
          setAuthStatus('⚠️ No hay usuario autenticado');
        }
      });

      return () => unsubscribe();
    } catch (error) {
      setConnectionStatus('❌ Error: ' + (error as Error).message);
    }
  };

  const testFirestoreWrite = async () => {
    try {
      const testDoc = await addDoc(collection(db, 'test'), {
        message: 'Test de conexión',
        timestamp: new Date(),
        from: 'FitnesProyecto'
      });
      
      Alert.alert('✅ Éxito', `Documento creado con ID: ${testDoc.id}`);
    } catch (error) {
      Alert.alert('❌ Error', (error as Error).message);
    }
  };

  const testAuth = async () => {
    try {
      // Crear usuario de prueba
      const testEmail = `test${Date.now()}@test.com`;
      const testPassword = 'test123456';
      
      await authService.register(testEmail, testPassword, 'Usuario Test');
      Alert.alert('✅ Éxito', 'Usuario de prueba creado');
    } catch (error) {
      Alert.alert('❌ Error', (error as Error).message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔥 Test de Conexión Firebase</Text>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>{connectionStatus}</Text>
        <Text style={styles.statusText}>{firestoreStatus}</Text>
        <Text style={styles.statusText}>{authStatus}</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={testFirestoreWrite}>
          <Text style={styles.buttonText}>Test Firestore Write</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={testAuth}>
          <Text style={styles.buttonText}>Test Authentication</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={testFirebaseConnection}>
          <Text style={styles.buttonText}>Verificar Conexión</Text>
        </TouchableOpacity>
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
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statusText: {
    fontSize: 16,
    marginBottom: 10,
    lineHeight: 24,
  },
  buttonContainer: {
    gap: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
