import React, { useEffect } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, TextInput } from 'react-native';
import { Button, Image, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { NavioScreen } from 'rn-navio';

import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { styles } from './style';
import { appColors } from '@app/constants/colors';
import { hp, wp } from '@app/constants/app-height-width';

export type Params = {
  type?: 'push' | 'show';
};

export const MyProfile: NavioScreen = observer(() => {
  useAppearance(); // for Dark Mode
  const { t, navio } = useServices();
  const navigation = navio.useN();

  // State

  // Methods

  // Start
  useEffect(() => {
    configureUI();
  }, []);

  // UI Methods
  const configureUI = () => {
    navigation.setOptions({});
  };

  // UI Methods

  return (   

    <SafeAreaView
      style={[styles.container, { paddingLeft: 0, paddingRight: 0, paddingTop: 0 }]}
      // behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Adjust behavior based on platform
      // keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0} // Adjust offset for iOS
    >
      <View style={{height: hp(25) }}>
        <Image
          source={require('../../../assets/images/profileBG.png')}
          style={{
            width: "100%",
            height: '100%',
          }}
          resizeMode='cover'
        />

      </View>
      <View style={[styles.container, { paddingTop: 0 }]}>

        <View>
          <View style={[styles.profileBannerWrp, { marginTop: hp(-13.5) }]}>
            <Text style={styles.bannerTitle}>My profile</Text>
            <View style={styles.profileImgBox}>
              <Image
                source={require('../../../assets/images/app-icon.png')}
                style={[styles.profileImage, { width: hp(12), height: hp(12)}]}
                resizeMode='contain'
              />
            </View>
            <Text style={styles.userName}>test name</Text>
          </View>
          <View style={{ paddingTop: 30 }}>
            <TextInput
              style={[styles.input, { marginBottom: 15 }]}
              placeholder="name"
              value={'John'}
              placeholderTextColor={appColors.primary}
              // onChangeText={handleEmailChange}
              // placeholderTextColor={appColors.lightGray}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next" // Show "next" on the keyboard
            // onSubmitEditing={handleEmailSubmit}
            />

            <TextInput
              placeholder="name"
              value={'John'}
              style={styles.input}
              // onChangeText={handleEmailChange}
              placeholderTextColor={appColors.primary}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next" // Show "next" on the keyboard
            // onSubmitEditing={handleEmailSubmit}
            />





          </View>

          
        </View>
        <View style={styles.authButtonWrp}>
          <Button label={t.do('cancel')}
            onPress={() => navio.push('Welcome')}
            labelStyle={{ color: appColors.primary, fontWeight: 700, fontSize: wp(3.5), lineHeight: wp(4) }}
            size={Button.sizes.large}
            avoidMinWidth
            style={{ borderColor: appColors.primary, borderWidth: 1, height: hp(4) }}
            backgroundColor={appColors.secondary}
          />
          <Button label={t.do('proceed')}
            onPress={()=>navio.stacks.setRoot('HomeStack')}
            labelStyle={{ color: appColors.secondary, fontWeight: 700, fontSize: wp(3.5), lineHeight: wp(4) }}
            size={Button.sizes.large}
            avoidMinWidth
            style={{ height: hp(4) }}
            backgroundColor={appColors.primary}
          />

        </View>
      </View>
    </SafeAreaView >

  );
});


