import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Card from '../ui/Card';

interface QuickAction {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  colors: string[];
  onPress: () => void;
}

interface QuickActionsProps {
  onViewChange: (view: 'dashboard' | 'routines' | 'exercises' | 'progress' | 'workout') => void;
}

export default function QuickActions({ onViewChange }: QuickActionsProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const handleStartWorkout = () => {
    onViewChange('workout');
  };

  const handleViewRoutines = () => {
    onViewChange('routines');
  };

  const handleBrowseExercises = () => {
    onViewChange('exercises');
  };

  const handleViewProgress = () => {
    onViewChange('progress');
  };

  const quickActions: QuickAction[] = [
    {
      id: 'start-workout',
      title: 'Entrenar Ahora',
      subtitle: 'Comenzar rutina',
      icon: 'play-circle',
      colors: [colors.gradientStart, colors.gradientEnd],
      onPress: handleStartWorkout,
    },
    {
      id: 'routines',
      title: 'Mis Rutinas',
      subtitle: 'Ver y editar',
      icon: 'list',
      colors: ['#667eea', '#764ba2'],
      onPress: handleViewRoutines,
    },
    {
      id: 'exercises',
      title: 'Ejercicios',
      subtitle: 'Explorar biblioteca',
      icon: 'barbell',
      colors: ['#f093fb', '#f5576c'],
      onPress: handleBrowseExercises,
    },
    {
      id: 'progress',
      title: 'Mi Progreso',
      subtitle: 'Ver estadísticas',
      icon: 'trending-up',
      colors: ['#4facfe', '#00f2fe'],
      onPress: handleViewProgress,
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Acciones Rápidas
      </Text>
      
      <View style={styles.actionsGrid}>
        {quickActions.map((action, index) => (
          <TouchableOpacity
            key={action.id}
            style={[
              styles.actionButton,
              index % 2 === 0 ? styles.leftAction : styles.rightAction,
            ]}
            onPress={action.onPress}
            activeOpacity={0.8}
          >
            <Card variant="elevated" padding={0} style={styles.actionCard}>
              <LinearGradient
                colors={action.colors}
                style={styles.actionGradient}
              >
                <View style={styles.actionContent}>
                  <Ionicons 
                    name={action.icon} 
                    size={32} 
                    color="#FFFFFF" 
                    style={styles.actionIcon}
                  />
                  <View style={styles.actionText}>
                    <Text style={styles.actionTitle}>{action.title}</Text>
                    <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                  </View>
                </View>
              </LinearGradient>
            </Card>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    marginBottom: 12,
  },
  leftAction: {
    marginRight: '2%',
  },
  rightAction: {
    marginLeft: '2%',
  },
  actionCard: {
    overflow: 'hidden',
  },
  actionGradient: {
    padding: 16,
    minHeight: 100,
    justifyContent: 'center',
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    marginRight: 12,
  },
  actionText: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
});
