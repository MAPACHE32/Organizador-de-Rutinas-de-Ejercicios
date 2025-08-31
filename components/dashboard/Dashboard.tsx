import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ExerciseDBTest from '../ExerciseDBTest';
import ExerciseLibrary from '../exercises/ExerciseLibrary';
import ProgressStats from '../profile/ProgressStats';
import RoutineManager from '../routines/RoutineManager';
import DashboardHeader from './DashboardHeader';
import QuickActions from './QuickActions';
import RecentActivity from './RecentActivity';
import WeightCard from './WeightCard';

interface DashboardProps {
  onLogout: () => void;
}

type ViewType = 'dashboard' | 'routines' | 'exercises' | 'progress' | 'workout' | 'apitest';

export default function Dashboard({ onLogout }: DashboardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  const handleViewProgress = () => {
    setCurrentView('progress');
  };

  const handleTestAPI = () => {
    setCurrentView('apitest');
  };

  const handleViewAllActivity = () => {
    Alert.alert(
      'Actividad Reciente',
      'Esta funcionalidad estará disponible próximamente.',
      [{ text: 'OK' }]
    );
  };

  // Show specific views based on current selection
  if (currentView === 'routines') {
    return <RoutineManager onBack={handleBackToDashboard} />;
  }

  if (currentView === 'exercises') {
    return <ExerciseLibrary onBack={handleBackToDashboard} />;
  }

  if (currentView === 'apitest') {
    return <ExerciseDBTest />;
  }

  if (currentView === 'workout') {
    return <RoutineManager onBack={handleBackToDashboard} />;
  }

  if (currentView === 'progress') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <DashboardHeader onLogout={onLogout} onBack={handleBackToDashboard} />
        <ProgressStats />
      </View>
    );
  }

  // Dashboard view
  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <DashboardHeader onLogout={onLogout} />
      
      <QuickActions onViewChange={handleViewChange} />
      
      {/* Tarjeta de Peso */}
      <WeightCard onPress={handleViewProgress} />
      
      {/* Temporary API Test Button */}
      <TouchableOpacity 
        style={styles.testButton} 
        onPress={handleTestAPI}
      >
        <Text style={styles.testButtonText}>🧪 Probar ExerciseDB API</Text>
      </TouchableOpacity>
      
      <RecentActivity onViewAll={handleViewAllActivity} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  testButton: {
    margin: 16,
    padding: 12,
    backgroundColor: '#007AFF20',
    borderRadius: 8,
    alignItems: 'center',
  },
  testButtonText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  comingSoon: {
    margin: 16,
    padding: 32,
    alignItems: 'center',
  },
  comingSoonText: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
  },
});
