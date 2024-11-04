import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { View, Text, Button } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { NavioScreen } from 'rn-navio';


import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { styles } from './style';
import { appColors } from '@app/constants/colors';
import ApiCaller from '@app/services/api/general';
import Toast from 'react-native-toast-message';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';
import { hp, wp } from '@app/constants/app-height-width';



export const RequestPhoneNumber: NavioScreen = observer(() => {
  useAppearance(); // for Dark Mode
  const { t, navio } = useServices();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneNumberError, setPhoneNumberError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);


  /**
   * Checks if the form is valid
   * @returns bool true if form valid
   */
  const isFormValid = () => {
    // Clear previous errors
    setPhoneNumberError('');
    let isValid = true;
    // Validate email
    if (!phoneNumber) {
      setPhoneNumberError('Phone number is required');
      isValid = false;
    } else if (phoneNumber.length < 4) {
      setPhoneNumberError('please enter valid phone number');
      isValid = false;
    }
    return isValid;
  }

  /**
   * On form submit
   */
  const onSubmit = () => {
    const isValid = isFormValid();
    if (isValid) {
      setIsSubmitting(true);
      const postData = {
        phoneNumber: phoneNumber
      };
      const apiCaller = new ApiCaller('user/register/update-phone');

      apiCaller.patchData('', postData)
        .then((data) => {
          if (data.success) {
            navio.push('VerifyOTP', { type: 'push' });
          } else {
            setPhoneNumberError(data.message || "Something went wrong!.");
          }
        })
        .catch((e) => {
          Toast.show({
            type: 'error',
            text1: 'Something went wrong!',
            text2: e.error?.message || 'Please try again after sometime.',
            position: 'top',
            visibilityTime: 5000,
          });
        })
        .finally(() => setIsSubmitting(false))
    }
  };

  // Update validation messages as the user types
  const handleNumberChange = (text: string) => {
    setPhoneNumber(text);
    isFormValid();
  };


  // Function to handle submission of phone number
  const handleNumberSubmit = () => {
    if (isFormValid()) {
      onSubmit();
    }
  };


  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Adjust behavior based on platform
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0} // Adjust offset for iOS
    >
      <SafeAreaView style={styles.container}>
        <View>
          <FullScreenLoader textColor={'#000'} isLoading={isSubmitting} loadingTxt='Requesting OTP...' />
          <Text style={styles.title}>{t.do('register')}</Text>

          <TextInput
            style={[styles.input, { marginBottom: 15 }]}
            placeholder="Phone number"
            value={phoneNumber}
            onChangeText={handleNumberChange}
            placeholderTextColor={appColors.lightGray}
            keyboardType="phone-pad"
            autoCapitalize="none"
            returnKeyType="next" // Show "next" on the keyboard
            onSubmitEditing={handleNumberSubmit}
          />
          {phoneNumberError ? <Text style={styles.error}>{phoneNumberError}</Text> : null}



          <Text style={styles.dividerText}>{t.do('phone_number')}</Text>
          <Text style={styles.dividerText}>{t.do('otp_request_message')}</Text>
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
            disabled={phoneNumber.length < 5}
            onPress={onSubmit}
            labelStyle={{ color: appColors.secondary, fontWeight: 700, fontSize: wp(3.5), lineHeight: wp(4) }}
            size={Button.sizes.large}
            style={{ height: hp(4) }}
            avoidMinWidth
            backgroundColor={appColors.primary}
          />


        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
});
