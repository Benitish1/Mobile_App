import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Login from './login';
import Home from './index';
import Services from './services';
import Explore from './exploring';

export type StackParamList = {
  Login: undefined;
  Home: undefined;
  Services: undefined;
  Explore: undefined;
};

const Stack = createStackNavigator<StackParamList>();

export default function StackLayout() {
  return (
    <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Services" component={Services} />
      <Stack.Screen name="Explore" component={Explore} />
    </Stack.Navigator>
  );
}
