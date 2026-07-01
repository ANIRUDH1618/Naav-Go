import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider, AuthContext } from './src/shared/context/AuthContext';
import LoginScreen from './src/features/auth/screens/LoginScreen';
import RegisterScreen from './src/features/auth/screens/RegisterScreen';
import PassengerExplore from './src/features/passenger/dashboard/PassengerDashboardScreen';
import BoatmanDashboard from './src/features/boatman/dashboard/BoatmanDashboardScreen';
import PassengerProfile from './src/features/passenger/profile/PassengerProfile';
import BoatmanProfile from './src/features/boatman/profile/BoatmanProfile';
import { COLORS } from './src/shared/theme/theme';

const Tab = createBottomTabNavigator();

const PlaceholderScreen = () => <View style={{ flex: 1, backgroundColor: COLORS.surface }} />;

// --- Passenger Tab Navigation ---
// --- Passenger Tab Navigation ---
const PassengerNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: COLORS.primary, // Changed to vibrant orange
      tabBarInactiveTintColor: COLORS.onSurfaceVariant, // Darker gray for strong contrast
      tabBarLabelStyle: styles.tabLabel,
    }}
  >
    <Tab.Screen 
        name="Explore" 
        component={PassengerExplore} 
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="explore" size={24} color={color} /> }} 
    />
    <Tab.Screen 
        name="Bookings" 
        component={PlaceholderScreen} 
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="sailing" size={24} color={color} /> }} 
    />
    <Tab.Screen 
        name="Profile" 
        component={PassengerProfile} 
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="person" size={24} color={color} /> }} 
    />
  </Tab.Navigator>
);

// --- Boatman Tab Navigation ---
const BoatmanNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: COLORS.primary, // Changed to vibrant orange
      tabBarInactiveTintColor: COLORS.onSurfaceVariant, // Darker gray for strong contrast
      tabBarLabelStyle: styles.tabLabel,
    }}
  >
    <Tab.Screen 
        name="Explore" 
        component={BoatmanDashboard} 
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="explore" size={24} color={color} /> }} 
    />
    <Tab.Screen 
        name="Bookings" 
        component={PlaceholderScreen} 
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="sailing" size={24} color={color} /> }} 
    />
    <Tab.Screen 
        name="Earnings" 
        component={PlaceholderScreen} 
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="payments" size={24} color={color} /> }} 
    />
    <Tab.Screen 
        name="Profile" 
        component={BoatmanProfile} 
        options={{ tabBarIcon: ({ color }) => <MaterialIcons name="person" size={24} color={color} /> }} 
    />
  </Tab.Navigator>
);

const RootNavigator = () => {
  const { userRole, isLoading } = useContext(AuthContext);
  const [showLogin, setShowLogin] = useState(true);

  if (isLoading) {
    return (
      <View style={styles.centerContent}>
        <Text style={styles.mainTitle}>Naav-Go</Text>
        <Text style={styles.loadingText}>Loading navigation...</Text>
      </View>
    );
  }

  // Authentication Routing
  if (!userRole) {
    if (showLogin) {
      return <LoginScreen switchToRegister={() => setShowLogin(false)} />;
    } else {
      return <RegisterScreen switchToLogin={() => setShowLogin(true)} />;
    }
  }

  // Role-Based Dashboard Routing
  return (
    <NavigationContainer>
      {userRole === 'passenger' ? <PassengerNavigator /> : <BoatmanNavigator />}
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
    <View style={styles.mainContainer}>
      <StatusBar style="dark" backgroundColor={COLORS.background} />
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background, 
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  mainTitle: {
    fontSize: 40,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: -1,
  },
  loadingText: {
    fontSize: 14,
    color: COLORS.secondaryDark,
    fontWeight: '600',
    marginTop: 10,
  },
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceContainerLow,
    elevation: 30, // Forces the tab bar to the absolute top layer on Android
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.15, // Increased opacity for a stark, visible shadow
    shadowRadius: 20,
    height: 85,
    paddingBottom: 24,
    paddingTop: 12,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    position: 'absolute',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '900', // Maximum font weight for immediate readability
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 4,
  }
});