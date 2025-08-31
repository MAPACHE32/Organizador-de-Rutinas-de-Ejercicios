import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Card from '../ui/Card';

interface WorkoutActivity {
  id: string;
  name: string;
  date: string;
  duration: string;
  exercises: number;
  calories: number;
  type: 'strength' | 'cardio' | 'flexibility';
}

interface RecentActivityProps {
  onViewAll: () => void;
}

export default function RecentActivity({ onViewAll }: RecentActivityProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  // Mock data - in real app this would come from Firebase
  const recentWorkouts: WorkoutActivity[] = [
    {
      id: '1',
      name: 'Pecho y Tríceps',
      date: 'Hoy',
      duration: '45 min',
      exercises: 6,
      calories: 320,
      type: 'strength',
    },
    {
      id: '2',
      name: 'Cardio HIIT',
      date: 'Ayer',
      duration: '30 min',
      exercises: 8,
      calories: 280,
      type: 'cardio',
    },
    {
      id: '3',
      name: 'Espalda y Bíceps',
      date: '2 días',
      duration: '50 min',
      exercises: 7,
      calories: 350,
      type: 'strength',
    },
  ];

  const getWorkoutIcon = (type: WorkoutActivity['type']) => {
    switch (type) {
      case 'strength':
        return 'barbell';
      case 'cardio':
        return 'heart';
      case 'flexibility':
        return 'body';
      default:
        return 'fitness';
    }
  };

  const getWorkoutColor = (type: WorkoutActivity['type']) => {
    switch (type) {
      case 'strength':
        return colors.primary;
      case 'cardio':
        return '#e74c3c';
      case 'flexibility':
        return '#9b59b6';
      default:
        return colors.primary;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Actividad Reciente
        </Text>
        <TouchableOpacity onPress={onViewAll}>
          <Text style={[styles.viewAllText, { color: colors.primary }]}>
            Ver todo
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {recentWorkouts.map((workout) => (
          <TouchableOpacity key={workout.id} style={styles.workoutCard}>
            <Card variant="elevated" style={styles.card}>
              <View style={styles.workoutHeader}>
                <View 
                  style={[
                    styles.workoutIcon, 
                    { backgroundColor: getWorkoutColor(workout.type) }
                  ]}
                >
                  <Ionicons 
                    name={getWorkoutIcon(workout.type)} 
                    size={20} 
                    color="#FFFFFF" 
                  />
                </View>
                <Text style={[styles.workoutDate, { color: colors.textSecondary }]}>
                  {workout.date}
                </Text>
              </View>
              
              <Text style={[styles.workoutName, { color: colors.text }]}>
                {workout.name}
              </Text>
              
              <View style={styles.workoutStats}>
                <View style={styles.statRow}>
                  <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                  <Text style={[styles.statText, { color: colors.textSecondary }]}>
                    {workout.duration}
                  </Text>
                </View>
                <View style={styles.statRow}>
                  <Ionicons name="list-outline" size={14} color={colors.textSecondary} />
                  <Text style={[styles.statText, { color: colors.textSecondary }]}>
                    {workout.exercises} ejercicios
                  </Text>
                </View>
                <View style={styles.statRow}>
                  <Ionicons name="flame-outline" size={14} color={colors.textSecondary} />
                  <Text style={[styles.statText, { color: colors.textSecondary }]}>
                    {workout.calories} cal
                  </Text>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  scrollContent: {
    paddingRight: 20,
  },
  workoutCard: {
    marginRight: 16,
    width: 200,
  },
  card: {
    padding: 16,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  workoutIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  workoutDate: {
    fontSize: 12,
    fontWeight: '500',
  },
  workoutName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  workoutStats: {
    gap: 6,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 12,
  },
});
