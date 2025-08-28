import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';
import { CompetitionIcon, MainIcon, ProfileIcon } from '../../assets/icons';
import { Colors } from '../constants/colors';
import { Routes } from '../constants/index';
import ProfileNavigator from './ProfileNavigator';
import MainNavigator from './MainNavigator';
import CompetitionNavigator from './CompetitionNavigator';
import { getFocusedRouteNameFromRoute, useNavigationState } from '@react-navigation/native';
import adjust from "../../utils/helpers/typography";
import { useModal } from '../modalContext';

const Tab = createBottomTabNavigator();

const tabBarStyle = StyleSheet.create({
  tabBar: {
    display: 'flex',
    paddingHorizontal: '8%',
    height: 75,
    borderTopWidth: 0,
    position: 'absolute',
    backgroundColor: Colors.WHITE,
  },
  tabBarBorder: {
    position: 'absolute',
    bottom: 95,
    left: '10%',
    right: '10%',
    height: 1,
    backgroundColor: Colors.DIVIDER,
    zIndex: 1,
  },
  label: {
    fontSize: adjust(14),
    fontFamily: 'Montserrat-Medium',
    lineHeight: adjust(20),
    textTransform: 'none',
    paddingVertical: 5,
  },
  icon: {
    width: 24,
    height: 24,
  },
});

const TabIcon = ({ isActive, color, type }: { isActive: boolean; color: string; type: 'main' | 'competition' | 'profile' }) => {
  switch (type) {
    case 'main':
      return <MainIcon color={isActive ? Colors.BUTTON_BG : color} />;
    case 'competition':
      return <CompetitionIcon color={isActive ? Colors.BUTTON_BG : color} />;
    case 'profile':
      return <ProfileIcon color={isActive ? Colors.BUTTON_BG : color} />;
    default:
      return null;
  }
};

export default function TabsNavigator() {
  const { isModalVisible } = useModal();

  const hideTabData = [
    'CompetitionCurrent',
    'CompetitionDetail',
    'CompetitionResult',
    'CompetitionRetry',
    'CompetitionWrongResult',
    'NewPassword',
    'ProfileChangePsw',
    'VideoPlay',
  ];

  const navigationState = useNavigationState(state => state);
  //@ts-ignore
  const currentRoute =
    navigationState.routes[navigationState.index]?.state?.routes[
      navigationState.routes[navigationState.index]?.state?.index
    ]?.name || '';

  const shouldHideTab = hideTabData.includes(currentRoute);
  const shouldShowBorder = shouldHideTab; // Если граница нужна только когда скрыт таб

  const screenOptions = ({ route }: any) => {
    const routeName = getFocusedRouteNameFromRoute(route) ?? '';

    const hideThisTab = hideTabData.includes(routeName);

    return {
      headerShown: false,
      tabBarHideOnKeyboard: false,
      tabBarStyle:
        isModalVisible || hideThisTab
          ? { display: 'none' as 'none' }
          : tabBarStyle.tabBar,
      tabBarLabelStyle: tabBarStyle.label,
      tabBarIconStyle: tabBarStyle.icon,
    };
  };

  return (
    <>
      <Tab.Navigator detachInactiveScreens={false} screenOptions={screenOptions} initialRouteName={Routes.MainTab}>
        <Tab.Screen
          name={Routes.CompetetionsTab}
          component={CompetitionNavigator}
          options={{
            tabBarShowLabel: false,
            tabBarIcon: ({ color, focused }) =>
              TabIcon({ isActive: focused, color, type: 'competition' }),
          }}
        />
        <Tab.Screen
          name={Routes.MainTab}
          component={MainNavigator}
          options={{
            tabBarShowLabel: false,
            tabBarIcon: ({ color, focused }) =>
              TabIcon({ isActive: focused, color, type: 'main' }),
          }}
        />
        <Tab.Screen
          name={Routes.ProfileTab}
          component={ProfileNavigator}
          options={{
            tabBarShowLabel: false,
            tabBarIcon: ({ color, focused }) =>
              TabIcon({ isActive: focused, color, type: 'profile' }),
          }}
        />
      </Tab.Navigator>

      {shouldShowBorder && <View style={tabBarStyle.tabBarBorder} />}
    </>
  );
}
