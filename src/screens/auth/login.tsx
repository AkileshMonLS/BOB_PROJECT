import React, { createRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, TouchableOpacity } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { View, Text } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useStores } from '@app/stores';
import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { styles } from './style';
import { appColors } from '@app/constants/colors';
import ApiCaller from '@app/services/api/general';
import Toast from 'react-native-toast-message';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';
import Entypo from '@expo/vector-icons/Entypo';
import { RootStackParamList } from '@app/types/navigation';

type AuthLoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'AuthLogin'>;
type AuthLoginScreenRouteProp = RouteProp<RootStackParamList, 'AuthLogin'>;

export const AuthLogin: React.FC = observer(() => {
  useAppearance(); // for Dark Mode
  const { t } = useServices();
  const { auth } = useStores();
  const navigation = useNavigation<AuthLoginScreenNavigationProp>();
  const route = useRoute<AuthLoginScreenRouteProp>();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [hasAttemptedLogin, setHasAttemptedLogin] = useState(false); // Track login attempts
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Create a ref for the password input
  const passwordInputRef = createRef<TextInput>();

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Update validation messages as the user types
  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (hasAttemptedLogin) {
      if (!text) {
        setEmailError('Email is required');
      } else if (!validateEmail(text)) {
        setEmailError('Enter a valid email');
      } else {
        setEmailError('');
      }
    }
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (hasAttemptedLogin) {
      if (!text) {
        setPasswordError('Password is required');
      } else if (text.length < 6) {
        setPasswordError('Password must be at least 6 characters');
      } else {
        setPasswordError('');
      }
    }
  };

  // Function to handle submission of email
  const handleEmailSubmit = () => {
    // Move focus to the password input
    if (passwordInputRef.current) {
      passwordInputRef.current.focus();
    }
  };

  /**
   * Checks if the form is valid
   * @returns bool true if form valid
   */
  const isFormValid = () => {
    // Clear previous errors
    setEmailError('');
    setPasswordError('');
    setHasAttemptedLogin(true); // Mark that the user has attempted to log in
    let isValid = true;

    // Validate email
    if (!email) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Enter a valid email');
      isValid = false;
    }

    // Validate password
    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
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
        email: email,
        password: password,
        method: 'email',
        token: '',
      };
      const apiCaller = new ApiCaller('user/login');

      apiCaller.postData(postData)
        .then((data) => {
          if (data.success && data.data.token) {
            const user = data.data;
            auth.setMany({
              email: user?.email,
              token: user?.token,
              language: user?.language
            });
            // if (user?.registrationCompleted) {
              // Replace the entire stack with HomeStack
              navigation.reset({
                index: 0,
                routes: [{ name: 'HomePage' }],
              });
            // } else {
            //   navigation.navigate('RequestPhoneNumber', { type: 'push' });
            // }
          } else {
            setEmailError(data.message || "Something went wrong!.");
          }
        })
        .catch((e) => {
          Toast.show({
            type: 'error',
            text1: 'Something went wrong!',
            text2: 'Please try again after sometime.',
            position: 'top',
            visibilityTime: 5000,
          });
        })
        .finally(() => setIsSubmitting(false))
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Adjust behavior based on platform
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0} // Adjust offset for iOS
    >
      <SafeAreaView style={styles.container}>
        <FullScreenLoader textColor={'#000'} isLoading={isSubmitting} loadingTxt='Logging you in...' />
        <View>
          <Text style={styles.title}>{t.do('login')}</Text>

          <TextInput
            style={[styles.input, { marginBottom: 15 }]}
            placeholder={t.do('email_address')}
            value={email}
            onChangeText={handleEmailChange}
            placeholderTextColor={appColors.lightGray}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next" // Show "next" on the keyboard
            onSubmitEditing={handleEmailSubmit}
          />
          {emailError ? <Text style={styles.error}>{emailError}</Text> : null}

          <View style={styles.passwordInputContainer}>
            <TextInput
              ref={passwordInputRef}
              style={styles.passowrdInput}
              placeholder={t.do('password')}
              value={password}
              onChangeText={handlePasswordChange}
              placeholderTextColor={appColors.lightGray}
              secureTextEntry={!isPasswordVisible}
              onSubmitEditing={onSubmit}
            />
            <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)} style={styles.icon}>
              <Entypo
                name={isPasswordVisible ? "eye-with-line" : "eye"}
                size={24}
                color={appColors.lightGray}
              />
            </TouchableOpacity>
          </View>
          {passwordError ? <Text style={styles.error}>{passwordError}</Text> : null}

          {/* <Text style={styles.dividerText}>oder</Text>
          <Image
            source={require('../../../assets/images/fbLogin.png')}
            style={{
              width: "100%",
              height: 50

            }}
            resizeMode='contain'
          /> */}

        </View>
        <View style={styles.authButtonWrp}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.authButtonStyle}>{t.do('back')}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            disabled={emailError !== '' || passwordError !== ''}
            onPress={() => onSubmit()}>
            <Text style={styles.authButtonStyle}>{t.do('next')}</Text>
          </TouchableOpacity>

        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
});