import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { useAppearance } from '@app/utils/hooks';
import {
  screenDefaultOptions,
  tabScreenDefaultOptions,
  getNavigationTheme,
} from '@app/utils/designSystem';
import { AuthLogin } from './screens/auth/login';
import { Welcome } from './screens/welcome/index';
import { AuthRegister } from './screens/auth/register';
import { VerifyOTP } from './screens/auth/otp-verification';
import { MyProfile } from './screens/profile/my-profile';
import { RequestPhoneNumber } from './screens/auth/phone-number';
import { HomePage } from './screens/home/home';
import { CreateNewWork } from './screens/create-new-work/create-new-work';
import { ExternalViewProfileWorker } from './screens/large-profile-worker/external-view-profile-worker';
import { Settings } from './screens/large-profile-worker/settings';
import { SelectFiveCategory } from './screens/large-profile-worker/select-five-category';
import { EditProfile } from './screens/large-profile-worker/edit-profile';
import { PushNotifications } from './screens/large-profile-worker/push-notfications';
import { Help } from './screens/large-profile-worker/help';
import { Faq } from './screens/large-profile-worker/faq';
import { ContactSupport } from './screens/large-profile-worker/contact-support';
import { NotificationHome } from './screens/Notification/home';
import React from 'react';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Stack Navigator
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      statusBarTranslucent: true,
      statusBarColor: 'transparent',
      ...screenDefaultOptions,
    }}
  >
    <Stack.Screen name="Welcome" component={Welcome} />
    <Stack.Screen 
      name="AuthLogin" 
      component={AuthLogin}
      options={{
        headerTitle: 'Login',
        statusBarTranslucent: true,
        statusBarColor: 'transparent'
      }}
    />
    <Stack.Screen name="AuthRegister" component={AuthRegister} />
    <Stack.Screen name="RequestPhoneNumber" component={RequestPhoneNumber} />
    <Stack.Screen name="VerifyOTP" component={VerifyOTP} />
    <Stack.Screen name="MyProfile" component={MyProfile} />
    <Stack.Screen name="HomePage" component={HomePage} />
    <Stack.Screen name="CreateNewWork" component={CreateNewWork} />
    <Stack.Screen name="ExternalViewProfileWorker" component={ExternalViewProfileWorker} />
    <Stack.Screen name="Settings" component={Settings} />
    <Stack.Screen name="SelectFiveCategory" component={SelectFiveCategory} />
    <Stack.Screen name="EditProfile" component={EditProfile} />
    <Stack.Screen name="PushNotifications" component={PushNotifications} />
    <Stack.Screen name="Help" component={Help} />
    <Stack.Screen name="Faq" component={Faq} />
    <Stack.Screen name="ContactSupport" component={ContactSupport} />
    <Stack.Screen name="NotificationHome" component={NotificationHome} />
  </Stack.Navigator>
);

// Home Stack Navigator
const HomeStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      statusBarTranslucent: true,
      statusBarColor: 'transparent',
      ...screenDefaultOptions,
    }}
  >
    <Stack.Screen name="HomePage" component={HomePage} />
    <Stack.Screen name="CreateNewWork" component={CreateNewWork} />
    <Stack.Screen name="ExternalViewProfileWorker" component={ExternalViewProfileWorker} />
    <Stack.Screen name="Settings" component={Settings} />
    <Stack.Screen name="SelectFiveCategory" component={SelectFiveCategory} />
    <Stack.Screen name="EditProfile" component={EditProfile} />
    <Stack.Screen name="PushNotifications" component={PushNotifications} />
    <Stack.Screen name="Help" component={Help} />
    <Stack.Screen name="Faq" component={Faq} />
    <Stack.Screen name="ContactSupport" component={ContactSupport} />
    <Stack.Screen name="NotificationHome" component={NotificationHome} />
  </Stack.Navigator>
);

// Tab Navigator
const AppTabs = () => (
  <Tab.Navigator screenOptions={tabScreenDefaultOptions}>
    <Tab.Screen name="Home" component={HomeStack} />
    <Tab.Screen name="Profile" component={MyProfile} />
    <Tab.Screen name="Notifications" component={NotificationHome} />
    {/* Add more tabs as needed */}
  </Tab.Navigator>
);

// Main Navigator Component
export const AppNavigator = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
  useAppearance();
  
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isLoggedIn ? (
        <Stack.Screen name="AppTabs" component={AppTabs} />
      ) : (
        <Stack.Screen name="AuthStack" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
};

// For backward compatibility
export const getNavio = () => ({
  App: ({ root }: { root: string }) => {
    const isLoggedIn = root === 'tabs.AppTabs';
    return <AppNavigator isLoggedIn={isLoggedIn} />;
  }
});

export const NavioApp = ({ root }: { root: string }) => {
  const isLoggedIn = root === 'tabs.AppTabs';
  return <AppNavigator isLoggedIn={isLoggedIn} />;
};