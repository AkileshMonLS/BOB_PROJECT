import React, { useEffect } from 'react';
import { Image } from 'react-native';
import { Button, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { styles } from './style';
import { SafeAreaView } from 'react-native-safe-area-context';
import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';

// Define your navigation param types
type RootStackParamList = {
  AuthLogin: { type: string };
  AuthRegister: { type: string };
  HomePage: undefined;
  Welcome: undefined;
};

type WelcomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Welcome'>;

export const Welcome: React.FC = observer(() => {
  useAppearance(); // for Dark Mode
  const { t } = useServices();
  const navigation = useNavigation<WelcomeScreenNavigationProp>();

  // Start
  useEffect(() => {
    configureUI();
  }, []);

  // UI Methods
  const configureUI = () => {
    // Navigation options can be set in the navigator configuration
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoWrapper}>
        <Image
          source={require('../../../assets/images/app-icon.png')}
          style={{
            width: wp(60)
          }}
          resizeMode='center'
        />
      </View>
      <View style={styles.buttonWrap}>
        <Button 
          label={t.do('login')}
          onPress={() => navigation.navigate('AuthLogin', { type: 'push' })}
          labelStyle={{ color: appColors.primary, fontWeight: '600', fontSize: wp(4), lineHeight: wp(4) }}
          size={Button.sizes.large}
          avoidMinWidth
          style={{ width: wp(70), height: hp(5) }}
          backgroundColor={appColors.secondary}
        />

        <Button 
          label={t.do('register')}
          onPress={() => navigation.navigate('AuthRegister', { type: 'push' })}
          size={Button.sizes.large}
          labelStyle={{ color: appColors.secondary, fontSize: wp(4), lineHeight: wp(4) }}
          avoidMinWidth
          style={{ width: wp(70), height: hp(5), borderWidth: 1, borderColor: appColors.secondary }}
          backgroundColor={appColors.primary}
        />

        <Button 
          label={t.do('continue_as_guest')}
          size={Button.sizes.large}
          onPress={() => navigation.navigate('HomePage')}
          avoidMinWidth
          link
          labelStyle={{ color: appColors.secondary, fontWeight: '600', fontSize: wp(3.5), lineHeight: wp(4) }}
          linkColor={appColors.secondary}
          style={{ width: wp(70) }}
          backgroundColor={appColors.secondary} 
        />
      </View>
    </SafeAreaView>
  );
});