import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from './src/context/AuthContext';

import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { SendMoneyScreen } from './src/screens/SendMoneyScreen';
import { ReceiveMoneyScreen } from './src/screens/ReceiveMoneyScreen';
import { ScanQRScreen } from './src/screens/ScanQRScreen';
import { TopUpScreen } from './src/screens/TopUpScreen';
import { WithdrawScreen } from './src/screens/WithdrawScreen';
import { TransactionHistoryScreen } from './src/screens/TransactionHistoryScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="HomeTab"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="SendMoney"
      component={SendMoneyScreen}
      options={{ title: 'Send Money' }}
    />
    <Stack.Screen
      name="ReceiveQR"
      component={ReceiveMoneyScreen}
      options={{ title: 'Receive Money' }}
    />
    <Stack.Screen
      name="ScanQR"
      component={ScanQRScreen}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="TopUp"
      component={TopUpScreen}
      options={{ title: 'Add Money' }}
    />
    <Stack.Screen
      name="Withdraw"
      component={WithdrawScreen}
      options={{ title: 'Withdraw' }}
    />
  </Stack.Navigator>
);

const TransactionsStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="TransactionsTab"
      component={TransactionHistoryScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="ProfileTab"
      component={ProfileScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const AppStack = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#007AFF',
      tabBarInactiveTintColor: '#999'
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeStack}
      options={{
        tabBarLabel: 'Home',
        tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>🏠</Text>
      }}
    />
    <Tab.Screen
      name="Transactions"
      component={TransactionsStack}
      options={{
        tabBarLabel: 'History',
        tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>📜</Text>
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileStack}
      options={{
        tabBarLabel: 'Profile',
        tabBarIcon: ({ color, size }) => <Text style={{ fontSize: size, color }}>👤</Text>
      }}
    />
  </Tab.Navigator>
);

const { Text } = require('react-native');

export default function Navigation() {
  const { token, bootstrapAsync, loading } = useAuth();

  useEffect(() => {
    bootstrapAsync();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token ? (
          <Stack.Screen name="App" component={AppStack} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
