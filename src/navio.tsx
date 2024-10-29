import {Navio} from 'rn-navio';
import {useAppearance} from '@app/utils/hooks';
import {
  screenDefaultOptions,
  tabScreenDefaultOptions,
  drawerScreenDefaultOptions,
} from '@app/utils/designSystem';
import {AuthLogin} from './screens/auth/login';
import {Welcome} from './screens/welcome/index';

// NAVIO
export const navio = Navio.build({
  screens: {
    Welcome,
    // for auth flow
    AuthLogin : {
      component: AuthLogin,
      options: {
        headerTitle: 'Login',
        statusBarTranslucent: true,
        statusBarColor: 'transparent'
      }
    },    
  },
  stacks: {
    AuthStack: {
      screens: ['AuthLogin','Welcome'],
      navigatorProps: {
        screenOptions: {
          headerShown: false,
          statusBarTranslucent: true,
          statusBarColor: 'transparent'
        }
      }
    },

    // for auth flow
    AuthFlow: ['AuthLogin'],
  },
  
  hooks: [useAppearance],
  defaultOptions: {
    stacks: {
      screen: screenDefaultOptions,
    },
    tabs: {
      screen: tabScreenDefaultOptions,
    },
    drawers: {
      screen: drawerScreenDefaultOptions,
    },
  },
});

export const getNavio = () => navio;
export const NavioApp = navio.App;
