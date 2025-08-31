import { Colors } from '@/constants/Colors';
import { UserProfile } from '@/types/fitness';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Card from '../ui/Card';

interface UserProfileFormProps {
  profile?: UserProfile;
  onSave: (profile: UserProfile) => void;
  onCancel: () => void;
}

export default function UserProfileForm({ profile, onSave, onCancel }: UserProfileFormProps) {
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    currentWeight: profile?.currentWeight || 0,
    targetWeight: profile?.targetWeight || 0,
    height: profile?.height || 0,
    age: profile?.age || 0,
    gender: profile?.gender || 'other',
    activityLevel: profile?.activityLevel || 'moderate',
    goal: profile?.goal || 'maintain_weight',
    weeklyWeightGoal: profile?.weeklyWeightGoal || 0.5,
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.currentWeight || formData.currentWeight <= 0) {
      newErrors.currentWeight = 'Peso actual es requerido';
    }
    if (!formData.targetWeight || formData.targetWeight <= 0) {
      newErrors.targetWeight = 'Peso objetivo es requerido';
    }
    if (!formData.height || formData.height <= 0) {
      newErrors.height = 'Altura es requerida';
    }
    if (!formData.age || formData.age <= 0 || formData.age > 120) {
      newErrors.age = 'Edad debe estar entre 1 y 120 años';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      Alert.alert('Error', 'Por favor corrige los errores en el formulario');
      return;
    }

    const profileData: UserProfile = {
      currentWeight: formData.currentWeight!,
      targetWeight: formData.targetWeight!,
      height: formData.height!,
      age: formData.age!,
      gender: formData.gender!,
      activityLevel: formData.activityLevel!,
      goal: formData.goal!,
      weeklyWeightGoal: formData.weeklyWeightGoal!,
      updatedAt: new Date(),
    };

    onSave(profileData);
  };

  const calculateBMI = () => {
    if (formData.currentWeight && formData.height) {
      const heightInMeters = formData.height / 100;
      return (formData.currentWeight / (heightInMeters * heightInMeters)).toFixed(1);
    }
    return '0.0';
  };

  const getWeightDifference = () => {
    if (formData.currentWeight && formData.targetWeight) {
      return formData.targetWeight - formData.currentWeight;
    }
    return 0;
  };

  const getGoalText = () => {
    const diff = getWeightDifference();
    if (diff > 0) return `Ganar ${diff.toFixed(1)} kg`;
    if (diff < 0) return `Perder ${Math.abs(diff).toFixed(1)} kg`;
    return 'Mantener peso actual';
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.light.tint, Colors.light.tabIconSelected]}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <TouchableOpacity onPress={onCancel} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Mi Perfil</Text>
            <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
              <Ionicons name="checkmark" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Información Básica */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Información Básica</Text>
          
          <View style={styles.row}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Peso Actual (kg)</Text>
              <TextInput
                style={[styles.input, errors.currentWeight && styles.inputError]}
                value={formData.currentWeight?.toString() || ''}
                onChangeText={(text) => setFormData({...formData, currentWeight: parseFloat(text) || 0})}
                placeholder="70.0"
                keyboardType="numeric"
              />
              {errors.currentWeight && <Text style={styles.errorText}>{errors.currentWeight}</Text>}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Peso Objetivo (kg)</Text>
              <TextInput
                style={[styles.input, errors.targetWeight && styles.inputError]}
                value={formData.targetWeight?.toString() || ''}
                onChangeText={(text) => setFormData({...formData, targetWeight: parseFloat(text) || 0})}
                placeholder="65.0"
                keyboardType="numeric"
              />
              {errors.targetWeight && <Text style={styles.errorText}>{errors.targetWeight}</Text>}
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Altura (cm)</Text>
              <TextInput
                style={[styles.input, errors.height && styles.inputError]}
                value={formData.height?.toString() || ''}
                onChangeText={(text) => setFormData({...formData, height: parseFloat(text) || 0})}
                placeholder="170"
                keyboardType="numeric"
              />
              {errors.height && <Text style={styles.errorText}>{errors.height}</Text>}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Edad</Text>
              <TextInput
                style={[styles.input, errors.age && styles.inputError]}
                value={formData.age?.toString() || ''}
                onChangeText={(text) => setFormData({...formData, age: parseInt(text) || 0})}
                placeholder="25"
                keyboardType="numeric"
              />
              {errors.age && <Text style={styles.errorText}>{errors.age}</Text>}
            </View>
          </View>
        </Card>

        {/* Estadísticas */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Estadísticas</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>IMC</Text>
              <Text style={styles.statValue}>{calculateBMI()}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Objetivo</Text>
              <Text style={styles.statValue}>{getGoalText()}</Text>
            </View>
          </View>
        </Card>

        {/* Género */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Género</Text>
          <View style={styles.optionsContainer}>
            {[
              { key: 'male', label: 'Masculino', icon: 'man' },
              { key: 'female', label: 'Femenino', icon: 'woman' },
              { key: 'other', label: 'Otro', icon: 'person' }
            ].map((option) => (
              <TouchableOpacity
                key={option.key}
                style={[
                  styles.optionButton,
                  formData.gender === option.key && styles.optionButtonSelected
                ]}
                onPress={() => setFormData({...formData, gender: option.key as any})}
              >
                <Ionicons 
                  name={option.icon as any} 
                  size={20} 
                  color={formData.gender === option.key ? 'white' : Colors.light.tint} 
                />
                <Text style={[
                  styles.optionText,
                  formData.gender === option.key && styles.optionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Nivel de Actividad */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Nivel de Actividad</Text>
          <View style={styles.optionsContainer}>
            {[
              { key: 'sedentary', label: 'Sedentario' },
              { key: 'light', label: 'Ligero' },
              { key: 'moderate', label: 'Moderado' },
              { key: 'active', label: 'Activo' },
              { key: 'very_active', label: 'Muy Activo' }
            ].map((option) => (
              <TouchableOpacity
                key={option.key}
                style={[
                  styles.optionButton,
                  formData.activityLevel === option.key && styles.optionButtonSelected
                ]}
                onPress={() => setFormData({...formData, activityLevel: option.key as any})}
              >
                <Text style={[
                  styles.optionText,
                  formData.activityLevel === option.key && styles.optionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Objetivo */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Objetivo Principal</Text>
          <View style={styles.optionsContainer}>
            {[
              { key: 'lose_weight', label: 'Perder Peso', icon: 'trending-down' },
              { key: 'maintain_weight', label: 'Mantener Peso', icon: 'remove' },
              { key: 'gain_weight', label: 'Ganar Peso', icon: 'trending-up' },
              { key: 'build_muscle', label: 'Ganar Músculo', icon: 'fitness' }
            ].map((option) => (
              <TouchableOpacity
                key={option.key}
                style={[
                  styles.optionButton,
                  formData.goal === option.key && styles.optionButtonSelected
                ]}
                onPress={() => setFormData({...formData, goal: option.key as any})}
              >
                <Ionicons 
                  name={option.icon as any} 
                  size={20} 
                  color={formData.goal === option.key ? 'white' : Colors.light.tint} 
                />
                <Text style={[
                  styles.optionText,
                  formData.goal === option.key && styles.optionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Meta Semanal */}
        {formData.goal !== 'maintain_weight' && (
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Meta Semanal (kg/semana)</Text>
            <TextInput
              style={styles.input}
              value={formData.weeklyWeightGoal?.toString() || ''}
              onChangeText={(text) => setFormData({...formData, weeklyWeightGoal: parseFloat(text) || 0.5})}
              placeholder="0.5"
              keyboardType="numeric"
            />
            <Text style={styles.helperText}>
              Recomendado: 0.5-1.0 kg por semana para resultados saludables
            </Text>
          </Card>
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  saveButton: {
    padding: 8,
  },
  section: {
    margin: 16,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: Colors.light.text,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputContainer: {
    flex: 1,
    marginHorizontal: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: Colors.light.text,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.light.tint,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.light.tint,
    backgroundColor: 'white',
    marginBottom: 8,
  },
  optionButtonSelected: {
    backgroundColor: Colors.light.tint,
  },
  optionText: {
    marginLeft: 8,
    fontSize: 14,
    color: Colors.light.tint,
  },
  optionTextSelected: {
    color: 'white',
  },
  helperText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    fontStyle: 'italic',
  },
  bottomSpacing: {
    height: 20,
  },
});
