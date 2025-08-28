import React from "react";
import { createStackNavigator } from '@react-navigation/stack';
import { StackParamList } from "../services/types/navigation";

import LoginScreen from "../screens/login/LoginScreen";
import CodeInputScreen from "../screens/login/CodeInputScreen";
import AcquaintanceScreen from "../screens/login/AcquaintanceScreen";
import TabsNavigator from "./TabsNavigator"


const Stack = createStackNavigator<StackParamList>();

export default function StackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen options={{headerShown: false}} name="Login" component={LoginScreen} />
      <Stack.Screen options={{headerShown: false}} name="CodeInput" component={CodeInputScreen} />
      <Stack.Screen options={{headerShown: false}} name="Acquaintance" component={AcquaintanceScreen} />
      <Stack.Screen options={{headerShown: false}} name="TabsNavigator" component={TabsNavigator} />

    </Stack.Navigator>
  );
}