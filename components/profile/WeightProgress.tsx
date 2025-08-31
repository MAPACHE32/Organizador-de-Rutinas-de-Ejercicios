import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function WeightProgress() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [editCurrentWeightModal, setEditCurrentWeightModal] = useState(false);
  const [editTargetWeightModal, setEditTargetWeightModal] = useState(false);
  const [currentWeightInput, setCurrentWeightInput] = useState('75');
  const [targetWeightInput, setTargetWeightInput] = useState('70');

  // Valores estáticos decorativos
  const currentWeight = 75;
  const targetWeight = 70;
  const bmi = 23.4;
  const bmiCategory = 'Normal';
  const dailyCalories = 2200;
  const progressPercentage = 60;
  const remaining = 5;
  const weeklyGoal = 0.5;

  const handleUpdateCurrentWeight = () => {
    const weight = parseFloat(currentWeightInput);
    if (isNaN(weight) || weight <= 0) {
      Alert.alert('Error', 'Por favor ingresa un peso válido');
      return;
    }
    setEditCurrentWeightModal(false);
    Alert.alert('Éxito', 'Peso actual actualizado correctamente (modo demo)');
  };

  const handleUpdateTargetWeight = () => {
    const weight = parseFloat(targetWeightInput);
    if (isNaN(weight) || weight <= 0) {
      Alert.alert('Error', 'Por favor ingresa un peso válido');
      return;
    }
    setEditTargetWeightModal(false);
    Alert.alert('Éxito', 'Peso objetivo actualizado correctamente (modo demo)');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Progreso de Peso</Text>
        <Ionicons name="fitness" size={24} color={colors.primary} />
      </View>

      <View style={styles.weightContainer}>
        <TouchableOpacity 
          style={[styles.weightCard, { backgroundColor: colors.surface, borderColor: colors.border }]} 
          onPress={() => setEditCurrentWeightModal(true)}
        >
          <Text style={[styles.weightLabel, { color: colors.textSecondary }]}>Peso Actual</Text>
          <Text style={[styles.weightValue, { color: colors.text }]}>{currentWeight} kg</Text>
          <Ionicons name="pencil" size={16} color={colors.textSecondary} />
        </TouchableOpacity>

        <View style={styles.progressContainer}>
          <Text style={[styles.progressText, { color: colors.textSecondary }]}>
            Faltan {remaining} kg para tu meta
          </Text>
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <LinearGradient
              colors={[colors.primary, colors.primaryLight]}
              style={[styles.progressFill, { width: `${progressPercentage}%` }]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          </View>
          <Text style={[styles.progressPercentage, { color: colors.text }]}>{progressPercentage}%</Text>
        </View>

        <TouchableOpacity 
          style={[styles.weightCard, { backgroundColor: colors.surface, borderColor: colors.border }]} 
          onPress={() => setEditTargetWeightModal(true)}
        >
          <Text style={[styles.weightLabel, { color: colors.textSecondary }]}>Peso Objetivo</Text>
          <Text style={[styles.weightValue, { color: colors.text }]}>{targetWeight} kg</Text>
          <Ionicons name="pencil" size={16} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.metricsContainer}>
        <View style={[styles.metricCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>IMC</Text>
          <Text style={[styles.metricValue, { color: colors.text }]}>{bmi.toFixed(1)}</Text>
          <Text style={[styles.metricCategory, { color: colors.primary }]}>{bmiCategory}</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Calorías Diarias</Text>
          <Text style={[styles.metricValue, { color: colors.text }]}>{dailyCalories}</Text>
          <Text style={[styles.metricCategory, { color: colors.textSecondary }]}>Recomendadas</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Meta Semanal</Text>
          <Text style={[styles.metricValue, { color: colors.text }]}>{weeklyGoal} kg</Text>
          <Text style={[styles.metricCategory, { color: colors.textSecondary }]}>Por semana</Text>
        </View>
      </View>

      {/* Modal para editar peso actual */}
      <Modal
        visible={editCurrentWeightModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setEditCurrentWeightModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Actualizar Peso Actual</Text>
            
            <TextInput
              style={[styles.modalInput, { borderColor: colors.border, color: colors.text }]}
              value={currentWeightInput}
              onChangeText={setCurrentWeightInput}
              placeholder="Ingresa tu peso en kg"
              keyboardType="numeric"
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={() => setEditCurrentWeightModal(false)}
              >
                <Text style={[styles.cancelButtonText, { color: colors.text }]}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton, { backgroundColor: colors.primary }]}
                onPress={handleUpdateCurrentWeight}
              >
                <Text style={styles.saveButtonText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal para editar peso objetivo */}
      <Modal
        visible={editTargetWeightModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setEditTargetWeightModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Actualizar Peso Objetivo</Text>
            
            <TextInput
              style={[styles.modalInput, { borderColor: colors.border, color: colors.text }]}
              value={targetWeightInput}
              onChangeText={setTargetWeightInput}
              placeholder="Ingresa tu peso objetivo en kg"
              keyboardType="numeric"
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={() => setEditTargetWeightModal(false)}
              >
                <Text style={[styles.cancelButtonText, { color: colors.text }]}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.saveButton, { backgroundColor: colors.primary }]}
                onPress={handleUpdateTargetWeight}
              >
                <Text style={styles.saveButtonText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  weightContainer: {
    marginBottom: 24,
  },
  weightCard: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
  },
  weightLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  weightValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  progressContainer: {
    marginVertical: 16,
    alignItems: 'center',
  },
  progressText: {
    fontSize: 14,
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
    width: '100%',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: '600',
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  metricCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  metricLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  metricCategory: {
    fontSize: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    borderRadius: 16,
    padding: 24,
    width: '80%',
    maxWidth: 300,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  cancelButton: {
    borderWidth: 1,
  },
  saveButton: {
    // backgroundColor will be set dynamically
  },
  cancelButtonText: {
    textAlign: 'center',
    fontWeight: '600',
  },
  saveButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});
