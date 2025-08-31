import WorkoutSession from '@/components/workout/WorkoutSession';
import { Routine } from '@/types/fitness';
import React, { useState } from 'react';
import CreateRoutineForm from './CreateRoutineForm';
import EditRoutineForm from './EditRoutineForm';
import RoutinesList from './RoutinesList';

interface RoutineManagerProps {
  onBack: () => void;
}

type ScreenType = 'list' | 'create' | 'edit' | 'workout';

export default function RoutineManager({ onBack }: RoutineManagerProps) {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('list');
  const [selectedRoutine, setSelectedRoutine] = useState<Routine | null>(null);

  const handleCreateRoutine = () => {
    setCurrentScreen('create');
  };

  const handleEditRoutine = (routine: Routine) => {
    setSelectedRoutine(routine);
    setCurrentScreen('edit');
  };

  const handleStartWorkout = (routine: Routine) => {
    setSelectedRoutine(routine);
    setCurrentScreen('workout');
  };

  const handleBackToList = () => {
    setCurrentScreen('list');
    setSelectedRoutine(null);
  };

  const handleRoutineCreated = (routine: Routine) => {
    setCurrentScreen('list');
    setSelectedRoutine(null);
  };

  const handleRoutineUpdated = (routine: Routine) => {
    setCurrentScreen('list');
    setSelectedRoutine(null);
  };

  const handleWorkoutComplete = (session: any) => {
    // TODO: Save workout session to database
    console.log('Workout completed:', session);
    setCurrentScreen('list');
    setSelectedRoutine(null);
  };

  switch (currentScreen) {
    case 'list':
      return (
        <RoutinesList
          onCreateRoutine={handleCreateRoutine}
          onEditRoutine={handleEditRoutine}
          onStartWorkout={handleStartWorkout}
          onBack={onBack}
        />
      );

    case 'create':
      return (
        <CreateRoutineForm
          onBack={handleBackToList}
          onSuccess={handleRoutineCreated}
        />
      );

    case 'edit':
      return selectedRoutine ? (
        <EditRoutineForm
          routine={selectedRoutine}
          onBack={handleBackToList}
          onSuccess={handleRoutineUpdated}
        />
      ) : (
        <RoutinesList
          onCreateRoutine={handleCreateRoutine}
          onEditRoutine={handleEditRoutine}
          onStartWorkout={handleStartWorkout}
          onBack={onBack}
        />
      );

    case 'workout':
      return selectedRoutine ? (
        <WorkoutSession
          routine={selectedRoutine}
          onBack={handleBackToList}
          onBackToDashboard={onBack}
          onComplete={handleWorkoutComplete}
        />
      ) : (
        <RoutinesList
          onCreateRoutine={handleCreateRoutine}
          onEditRoutine={handleEditRoutine}
          onStartWorkout={handleStartWorkout}
          onBack={onBack}
        />
      );

    default:
      return (
        <RoutinesList
          onCreateRoutine={handleCreateRoutine}
          onEditRoutine={handleEditRoutine}
          onStartWorkout={handleStartWorkout}
          onBack={onBack}
        />
      );
  }
}
