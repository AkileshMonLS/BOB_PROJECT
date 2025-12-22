import 'expo-dev-client';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {LogBox} from 'react-native';

import * as Linking from 'expo-linking';
import {StatusBar} from 'expo-status-bar';
import * as ExpoSplashScreen from 'expo-splash-screen';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';

import {AppNavigator} from '@app/navio';
import {
  configureDesignSystem,
  getNavigationTheme,
  getStatusBarBGColor,
  getStatusBarStyle,
} from '@app/utils/designSystem';
import {hydrateStores} from '@app/stores';
import {initServices} from '@app/services';
import {AppProvider} from '@app/utils/providers';
import {useAppearance} from '@app/utils/hooks';
import { SplashScreen } from '@app/components/splash-screen';
import Toast from 'react-native-toast-message';

LogBox.ignoreLogs([
  'Require',
  'Found screens with the same name nested inside one another.',
]);

export default (): JSX.Element => {
  useAppearance();
  const [ready, setReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const onLaunch = useCallback(async () => {
    await ExpoSplashScreen.preventAutoHideAsync();

    await hydrateStores();
    configureDesignSystem();
    await initServices();

    setReady(true);
    await ExpoSplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    onLaunch();
  }, [onLaunch]);

  const linking = {
    prefixes: [Linking.createURL('/')],
    config: {
      screens: {
        AuthStack: {
          screens: {
            Welcome: 'welcome',
            AuthLogin: 'login',
            AuthRegister: 'register',
            RequestPhoneNumber: 'phone',
            VerifyOTP: 'verify',
          },
        },
        AppTabs: {
          screens: {
            Home: 'home',
            Profile: 'profile',
            Notifications: 'notifications',
          },
        },
      },
    },
  };

  const NotReady = useMemo(() => {
    return <SplashScreen />;
  }, [ready]);

  if (!ready) return NotReady;
  
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <AppProvider>
        <StatusBar style={getStatusBarStyle()} backgroundColor={getStatusBarBGColor()} />
        <NavigationContainer
          theme={getNavigationTheme()}
          linking={linking}
        >
          <AppNavigator isLoggedIn={isLoggedIn} />
        </NavigationContainer>
        <Toast />
      </AppProvider>
    </GestureHandlerRootView>
  );
};