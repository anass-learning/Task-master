import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TasksScreen, TaskDetailsScreen } from '../screens';

const Stack = createNativeStackNavigator();

// Stack Navigator pour les tâches
const TasksStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#4A90E2',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="TasksList" 
        component={TasksScreen}
        options={{
          headerShown: false, // Header personnalisé dans le composant
        }}
      />
      <Stack.Screen 
        name="TaskDetails" 
        component={TaskDetailsScreen}
        options={{
          title: 'Détails de la tâche',
        }}
      />
    </Stack.Navigator>
  );
};

export default TasksStackNavigator;
