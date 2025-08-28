import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CompetitionScreen from '../screens/competition/CompetitionScreen';
import { StackParamList } from '../services/types/navigation';


const CompetitionStack = createNativeStackNavigator<StackParamList>();

export default function CompetitionNavigator() {
  return (
    <CompetitionStack.Navigator>
      <CompetitionStack.Screen
        name="Competition"
        component={CompetitionScreen}
        options={{ headerShown: false }}
      />

    </CompetitionStack.Navigator>
  );
}

