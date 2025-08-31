import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface WeightCardProps {
  onPress?: () => void;
}

export default function WeightCard({ onPress }: WeightCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Valores estáticos decorativos
  const currentWeight = 75;
  const targetWeight = 70;
  const bmi = 23.4;
  const progressPercentage = 60;

  return (
    <TouchableOpacity 
      style={[styles.container, { backgroundColor: colors.surface }]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <LinearGradient
        colors={[colors.primary + '15', colors.secondary + '15']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Mi Peso</Text>
          <Text style={[styles.bmi, { color: colors.textSecondary }]}>
            IMC: {bmi.toFixed(1)}
          </Text>
        </View>
        
        <View style={styles.weightInfo}>
          <View style={styles.weightItem}>
            <Text style={[styles.weightValue, { color: colors.primary }]}>
              {currentWeight}kg
            </Text>
            <Text style={[styles.weightLabel, { color: colors.textSecondary }]}>
              Actual
            </Text>
          </View>
          
          <View style={styles.arrow}>
            <Text style={[styles.arrowText, { color: colors.textSecondary }]}>→</Text>
          </View>
          
          <View style={styles.weightItem}>
            <Text style={[styles.weightValue, { color: colors.secondary }]}>
              {targetWeight}kg
            </Text>
            <Text style={[styles.weightLabel, { color: colors.textSecondary }]}>
              Objetivo
            </Text>
          </View>
        </View>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>
              Progreso
            </Text>
            <Text style={[styles.progressPercentage, { color: colors.primary }]}>
              {progressPercentage}%
            </Text>
          </View>
          
          <View style={[styles.progressBar, { backgroundColor: colors.outline }]}>
            <LinearGradient
              colors={[colors.primary, colors.secondary]}
              style={[styles.progressFill, { width: `${progressPercentage}%` }]}
            />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 8,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  gradient: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  bmi: {
    fontSize: 14,
  },
  weightInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  weightItem: {
    alignItems: 'center',
    flex: 1,
  },
  weightValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  weightLabel: {
    fontSize: 12,
  },
  arrow: {
    marginHorizontal: 16,
  },
  arrowText: {
    fontSize: 20,
  },
  progressContainer: {
    width: '100%',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
});
