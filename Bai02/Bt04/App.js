
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6C63FF',
          },

          headerTintColor: '#FFFFFF',

          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },

          headerTitleAlign: 'center',

          headerBackTitleVisible: false,

          animation: 'slide_from_right',
        }}
      >

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'BOOK STORE',
            headerBackVisible: false,
          }}
        />

        <Stack.Screen
          name="List"
          component={ListScreen}
          options={{
            title: 'Danh sách sách',
          }}
        />

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            title: 'Chi tiết sản phẩm',
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
