import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { View, Text, Button } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { styles } from './style';
import { appColors } from '@app/constants/colors';
import { OTPInput } from '@app/components/inputs/otp';
import ApiCaller from '@app/services/api/general';
import Toast from 'react-native-toast-message';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';
import { wp, hp } from '@app/constants/app-height-width';
import { RootStackParamList } from '@app/types/navigation';

type VerifyOTPScreenNavigationProp = StackNavigationProp<RootStackParamList, 'VerifyOTP'>;

export const VerifyOTP: React.FC = observer(() => {
  useAppearance(); // for Dark Mode
  const { t } = useServices();
  const navigation = useNavigation<VerifyOTPScreenNavigationProp>();
  
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Checks if the form is valid
   * @returns bool true if form valid
   */
  const isFormValid = () => {
    // Clear previous errors
    setOtpError('');
    let isValid = true;
    // Validate email
    if (!otp) {
      setOtpError('Code is required');
      isValid = false;
    } else if (otp.length < 4) {
      setOtpError('Please enter valid code');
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
        otp
      };
      const apiCaller = new ApiCaller('user/register/verify-phone');

      apiCaller.putData('', postData)
        .then((data) => {
          if (data.success) {
            // Navigate to MyProfile screen
            navigation.navigate('MyProfile', { type: 'push' });
          } else {
            setOtpError(data.message || "Something went wrong!.");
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
  const handleNumberChange = (code: string) => {
    setOtp(code);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <SafeAreaView style={styles.container}>
        <View>
          <FullScreenLoader textColor={'#000'} isLoading={isSubmitting} loadingTxt='Verifying OTP...' />
          <Text style={styles.title}>Verification</Text>
          <Text style={[styles.title, { marginTop: 65, textTransform: 'none' }]}>Code enter</Text>
          <OTPInput
            count={4}
            onComplete={(code) => handleNumberChange(code)} 
            isError={otpError !== ''}
            errorTxt={otpError} />

          <Text style={styles.infoText}>{t.do('please_enter_otp')}</Text>
        </View>
        <View style={styles.authButtonWrp}>
          <Button 
            label={t.do('cancel')}
            onPress={() => navigation.navigate('Welcome')}
            labelStyle={{ color: appColors.primary, fontWeight: '700', fontSize: wp(3.5), lineHeight: wp(4) }}
            size={Button.sizes.large}
            avoidMinWidth
            style={{ borderColor: appColors.primary, borderWidth: 1 }}
            backgroundColor={appColors.secondary}
          />
          <Button 
            label={t.do('proceed')}
            disabled={otp.length < 4}
            onPress={onSubmit}
            labelStyle={{ color: appColors.secondary, fontWeight: '700', fontSize: wp(3.5), lineHeight: wp(4) }}
            size={Button.sizes.large}
            avoidMinWidth
            backgroundColor={appColors.primary}
          />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
});