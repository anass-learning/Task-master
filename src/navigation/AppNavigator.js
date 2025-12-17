import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';

// Navigation conditionnelle principale
const AppNavigator = () => {
  const { isAuthenticated } = useAuth();

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        // Zone privée - utilisateur connecté
        <MainTabNavigator />
      ) : (
        // Zone publique - utilisateur non connecté
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;
