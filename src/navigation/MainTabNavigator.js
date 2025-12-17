import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';
import TasksStackNavigator from './TasksStackNavigator';
import { ProfileScreen } from '../screens';
import { useAuth } from '../context/AuthContext';

const Tab = createBottomTabNavigator();

// Icône personnalisée pour les onglets
const TabIcon = ({ icon, focused, label }) => (
  <View style={styles.tabIconContainer}>
    <Text style={[styles.tabIcon, focused ? styles.tabIconFocused : null]}>
      {icon}
    </Text>
    <Text style={[styles.tabLabel, focused ? styles.tabLabelFocused : null]}>
      {label}
    </Text>
  </View>
);

// Bottom Tab Navigator pour la zone principale
const MainTabNavigator = () => {
  const { user } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Tasks" 
        component={TasksStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📋" focused={focused} label="Tâches" />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        initialParams={{ userId: user?.userId }}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="👤" focused={focused} label="Profil" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    paddingBottom: 10,
    paddingTop: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 10,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 24,
  },
  tabIconFocused: {
    transform: [{ scale: 1.2 }],
  },
  tabLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  tabLabelFocused: {
    color: '#4A90E2',
    fontWeight: '600',
  },
});

export default MainTabNavigator;
