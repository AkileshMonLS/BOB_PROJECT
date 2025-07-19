import { Navio } from 'rn-navio';
import { useAppearance } from '@app/utils/hooks';
import {
  screenDefaultOptions,
  tabScreenDefaultOptions,
  drawerScreenDefaultOptions,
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
import {ContactSupport} from './screens/large-profile-worker/contact-support';
import {NotificationHome} from './screens/Notification/home';

// NAVIO
export const navio = Navio.build({
  screens: {
    Welcome,
    AuthRegister,
    RequestPhoneNumber,
    VerifyOTP,
    MyProfile,
    // for auth flow
    AuthLogin: {
      component: AuthLogin,
      options: {
        headerTitle: 'Login',
        statusBarTranslucent: true,
        statusBarColor: 'transparent'
      }
    },
    HomePage,
    CreateNewWork,
    ExternalViewProfileWorker,
    Settings,
    SelectFiveCategory,
    EditProfile,
    PushNotifications,
    Help,
    Faq,
    ContactSupport,
    NotificationHome,
  },
  stacks: {
    AuthStack: {
      screens: ['Welcome', 'AuthLogin', 'AuthRegister', 'RequestPhoneNumber', 'VerifyOTP', 'MyProfile', 'HomePage', 'CreateNewWork', 'ExternalViewProfileWorker', 'Settings', 'SelectFiveCategory', 'EditProfile',
        'PushNotifications', 'Help', 'Faq','ContactSupport','NotificationHome'
      ],
      navigatorProps: {
        screenOptions: {
          headerShown: false,
          statusBarTranslucent: true,
          statusBarColor: 'transparent'
        }
      }
    },
    HomeStack: {
      screens: ['HomePage', 'CreateNewWork', 'ExternalViewProfileWorker', 'Settings', 'SelectFiveCategory', 'EditProfile', 'PushNotifications', 'Help', 'Faq','ContactSupport','NotificationHome'],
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
