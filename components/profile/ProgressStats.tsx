import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from 'react-native';

export default function ProgressStats() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  // Datos ficticios pero realistas para las estadísticas
  const weightProgress = [
    { month: 'Ene', weight: 78.0, progress: 0 },
    { month: 'Feb', weight: 77.2, progress: 20 },
    { month: 'Mar', weight: 76.8, progress: 35 },
    { month: 'Abr', weight: 75.5, progress: 60 },
    { month: 'May', weight: 74.8, progress: 80 },
    { month: 'Jun', weight: 75.0, progress: 75 },
  ];

  const weeklyWorkouts = [
    { day: 'Lun', minutes: 45, completed: true },
    { day: 'Mar', minutes: 60, completed: true },
    { day: 'Mié', minutes: 0, completed: false },
    { day: 'Jue', minutes: 75, completed: true },
    { day: 'Vie', minutes: 90, completed: true },
    { day: 'Sáb', minutes: 30, completed: true },
    { day: 'Dom', minutes: 0, completed: false },
  ];

  const monthlyStats = [
    { label: 'Entrenamientos', value: '18', unit: 'sesiones', change: '+3', changeType: 'positive' },
    { label: 'Tiempo Total', value: '24', unit: 'horas', change: '+2.5h', changeType: 'positive' },
    { label: 'Calorías', value: '8,450', unit: 'kcal', change: '+650', changeType: 'positive' },
    { label: 'Peso Perdido', value: '3.0', unit: 'kg', change: '-0.5kg', changeType: 'positive' },
  ];

  const achievements = [
    { title: 'Racha de 7 días', description: 'Entrenaste 7 días seguidos', icon: '🔥', unlocked: true },
    { title: 'Meta de peso', description: 'Perdiste 3kg este mes', icon: '🎯', unlocked: true },
    { title: 'Constancia', description: '18 entrenamientos completados', icon: '💪', unlocked: true },
    { title: 'Resistencia', description: 'Nuevo récord: 90 min', icon: '⏱️', unlocked: false },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: isDark ? '#000000' : '#ffffff' }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: isDark ? '#ffffff' : '#000000' }]}>
          Estadísticas de Progreso
        </Text>
        <Text style={[styles.subtitle, { color: isDark ? '#cccccc' : '#666666' }]}>
          Tu progreso en los últimos 6 meses
        </Text>
      </View>

      {/* Estadísticas Mensuales */}
      <View style={[styles.section, { backgroundColor: isDark ? '#1e1e1e' : '#f8f9fa' }]}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#ffffff' : '#000000' }]}>
          Este Mes
        </Text>
        <View style={styles.statsGrid}>
          {monthlyStats.map((stat, index) => (
            <View key={index} style={[styles.statCard, { backgroundColor: isDark ? '#2a2a2a' : '#ffffff' }]}>
              <Text style={[styles.statValue, { color: isDark ? '#ffffff' : '#000000' }]}>
                {stat.value}
              </Text>
              <Text style={[styles.statUnit, { color: isDark ? '#cccccc' : '#666666' }]}>
                {stat.unit}
              </Text>
              <Text style={[styles.statLabel, { color: isDark ? '#cccccc' : '#666666' }]}>
                {stat.label}
              </Text>
              <Text style={[styles.statChange, { color: Colors.primary }]}>
                {stat.change}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Evolución del Peso */}
      <View style={[styles.section, { backgroundColor: isDark ? '#1e1e1e' : '#f8f9fa' }]}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#ffffff' : '#000000' }]}>
          Evolución del Peso
        </Text>
        <View style={styles.weightChart}>
          {weightProgress.map((item, index) => (
            <View key={index} style={styles.weightPoint}>
              <View style={[styles.weightBar, { backgroundColor: isDark ? '#3a3a3a' : '#e0e0e0' }]}>
                <View 
                  style={[
                    styles.weightBarFill, 
                    { 
                      backgroundColor: colors.primary, 
                      height: `${Math.max(item.progress, 10)}%` 
                    }
                  ]} 
                />
              </View>
              <Text style={[styles.weightMonth, { color: isDark ? '#cccccc' : '#666666' }]}>
                {item.month}
              </Text>
              <Text style={[styles.weightValue, { color: isDark ? '#ffffff' : '#000000' }]}>
                {item.weight}kg
              </Text>
            </View>
          ))}
        </View>
        <Text style={[styles.chartNote, { color: isDark ? '#cccccc' : '#666666' }]}>
          Progreso: -3.0 kg en 6 meses
        </Text>
      </View>

      {/* Entrenamientos Esta Semana */}
      <View style={[styles.section, { backgroundColor: isDark ? '#1e1e1e' : '#f8f9fa' }]}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#ffffff' : '#000000' }]}>
          Entrenamientos Esta Semana
        </Text>
        <View style={styles.workoutChart}>
          {weeklyWorkouts.map((workout, index) => (
            <View key={index} style={styles.workoutDay}>
              <View style={[
                styles.workoutBar,
                { backgroundColor: workout.completed ? colors.primary : (isDark ? '#3a3a3a' : '#e0e0e0') }
              ]}>
                <View 
                  style={[
                    styles.workoutBarFill,
                    { 
                      height: `${Math.max((workout.minutes / 90) * 100, 5)}%`,
                      backgroundColor: workout.completed ? '#ffffff' : 'transparent'
                    }
                  ]}
                />
              </View>
              <Text style={[styles.workoutDay, { color: isDark ? '#cccccc' : '#666666' }]}>
                {workout.day}
              </Text>
              <Text style={[styles.workoutMinutes, { color: isDark ? '#ffffff' : '#000000' }]}>
                {workout.minutes}min
              </Text>
            </View>
          ))}
        </View>
        <Text style={[styles.chartNote, { color: isDark ? '#cccccc' : '#666666' }]}>
          Tiempo total: 4.5 horas esta semana
        </Text>
      </View>

      {/* Logros */}
      <View style={[styles.section, { backgroundColor: isDark ? '#1e1e1e' : '#f8f9fa' }]}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#ffffff' : '#000000' }]}>
          Logros Recientes
        </Text>
        <View style={styles.achievementsContainer}>
          {achievements.map((achievement, index) => (
            <View key={index} style={[
              styles.achievementCard, 
              { 
                backgroundColor: isDark ? '#2a2a2a' : '#ffffff',
                opacity: achievement.unlocked ? 1 : 0.6
              }
            ]}>
              <View style={[
                styles.achievementIconContainer,
                { backgroundColor: achievement.unlocked ? colors.primary : (isDark ? '#3a3a3a' : '#e0e0e0') }
              ]}>
                <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              </View>
              <View style={styles.achievementContent}>
                <Text style={[styles.achievementTitle, { color: isDark ? '#ffffff' : '#000000' }]}>
                  {achievement.title}
                  {achievement.unlocked && <Text style={{ color: colors.primary }}> ✓</Text>}
                </Text>
                <Text style={[styles.achievementDescription, { color: isDark ? '#cccccc' : '#666666' }]}>
                  {achievement.description}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Resumen */}
      <View style={[styles.section, { backgroundColor: isDark ? '#1e1e1e' : '#f8f9fa' }]}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#ffffff' : '#000000' }]}>
          Resumen General
        </Text>
        <View style={styles.summaryContainer}>
          <View style={[styles.summaryCard, { backgroundColor: isDark ? '#2a2a2a' : '#ffffff' }]}>
            <Text style={[styles.summaryTitle, { color: isDark ? '#ffffff' : '#000000' }]}>
              Progreso Excelente
            </Text>
            <Text style={[styles.summaryText, { color: isDark ? '#cccccc' : '#666666' }]}>
              Has perdido 3kg y mantienes una rutina constante. ¡Sigue así!
            </Text>
            <View style={styles.progressIndicator}>
              <View style={[styles.progressBar, { backgroundColor: isDark ? '#3a3a3a' : '#e0e0e0' }]}>
                <View style={[styles.progressFill, { backgroundColor: colors.primary, width: '75%' }]} />
              </View>
              <Text style={[styles.progressText, { color: colors.primary }]}>75% del objetivo</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  section: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statUnit: {
    fontSize: 12,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  statChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  weightChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
    marginVertical: 16,
  },
  weightPoint: {
    alignItems: 'center',
    flex: 1,
  },
  weightBar: {
    width: 20,
    height: 100,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 8,
  },
  weightBarFill: {
    width: '100%',
    borderRadius: 10,
    position: 'absolute',
    bottom: 0,
  },
  weightMonth: {
    fontSize: 10,
    marginBottom: 2,
  },
  weightValue: {
    fontSize: 12,
    fontWeight: '600',
  },
  workoutChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    marginVertical: 16,
  },
  workoutDay: {
    alignItems: 'center',
    flex: 1,
  },
  workoutBar: {
    width: 25,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
    justifyContent: 'flex-end',
  },
  workoutBarFill: {
    width: '100%',
    borderRadius: 12,
  },
  workoutMinutes: {
    fontSize: 10,
    fontWeight: '600',
  },
  chartNote: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 8,
  },
  achievementsContainer: {
    gap: 12,
  },
  achievementCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  achievementIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  achievementIcon: {
    fontSize: 24,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
  },
  summaryContainer: {
    alignItems: 'center',
  },
  summaryCard: {
    width: '100%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  progressIndicator: {
    width: '100%',
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
