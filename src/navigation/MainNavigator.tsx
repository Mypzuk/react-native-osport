import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StackParamList } from '../services/types/navigation.ts';
import MainScreen from '../screens/main/MainScreen.tsx';

const MainStack = createNativeStackNavigator<StackParamList>();

export default function MainNavigator() {
  return (
    <MainStack.Navigator initialRouteName='Main'>
      <MainStack.Screen
        name="Main"
        component={MainScreen}
        options={{ headerShown: false }}
      />

    </MainStack.Navigator>
  );
}
