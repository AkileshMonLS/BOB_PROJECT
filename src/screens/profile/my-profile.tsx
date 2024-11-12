import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, TextInput, TouchableOpacity } from 'react-native';
import { Button, Image, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { NavioScreen } from 'rn-navio';
import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { styles } from './style';
import { appColors } from '@app/constants/colors';
import { hp, wp } from '@app/constants/app-height-width';
import ApiCaller from '@app/services/api/general';
import Toast from 'react-native-toast-message';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';
import * as ImagePicker from 'expo-image-picker';

export type Params = {
  type?: 'push' | 'show';
};

export const MyProfile: NavioScreen = observer(() => {
  useAppearance(); // for Dark Mode
  const { t, navio } = useServices();
  const navigation = navio.useN();

  // State
  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState('');
  const [lastName, setLastName] = useState("");
  const [avatar, setAvatar] = useState<any>(null);
  const [coverPhoto, setCoverPhoto] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasAttemptedLogin, setHasAttemptedLogin] = useState(false); // Track login attempts

  // Methods

  // Start
  useEffect(() => {
    configureUI();
  }, []);

  // UI Methods
  const configureUI = () => {
    navigation.setOptions({});
  };

  // Pick Avatar and Cover-photo
  const pickPicture = async (status: string) => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      if (status === 'avatar') {
        setAvatar(result.assets[0]);
      }
      if (status === 'cover-photo') {
        setCoverPhoto(result.assets[0]);
      }
    }
  };

  // First name change handler
  const handleFirstNameChange = (text: string) => {
    setFirstName(text);
    if (hasAttemptedLogin) {
      if (!text) {
        setFirstNameError('First Name is required');
      } else {
        setFirstNameError('');
      }
    }
  };

  /**
   * Checks if the form is valid
   * @returns bool true if form valid
   */
  const isFormValid = () => {
    // Clear previous errors
    setFirstNameError('');
    setHasAttemptedLogin(true); // Mark that the user has attempted to log in
    let isValid = true;

    // Validate email
    if (firstName === "") {
      setFirstNameError('First name is required');
      isValid = false;
    }
    return isValid;
  }

  /**
  * On form submit
  */
  const onSubmit = async () => {
    const isValid = isFormValid();
    if (isValid) {
      setIsSubmitting(true);
      const postData = new FormData();

      postData.append('firstname', firstName);
      postData.append('lastname', lastName);

      // // Handle Avatar image
      // if (avatar) {
      //   const response = await fetch(avatar.uri);  // Fetch the image from the URI
      //   const blob = await response.blob();        // Convert the response to a Blob
      //   postData.append('avatar', blob, avatar.fileName);  // Append the Blob and file name
      // }

      // // Handle Cover Photo image
      // if (coverPhoto) {
      //   const response = await fetch(coverPhoto.uri);  // Fetch the image from the URI
      //   const blob = await response.blob();        // Convert the response to a Blob
      //   postData.append('coverphoto', blob, coverPhoto.fileName);  // Append the Blob and file name
      // }
      
      const apiCaller = new ApiCaller('user/register/complete');
      apiCaller.patchData('', postData).then((data) => {
        navio.stacks.setRoot('HomeStack');
      }).catch((e) => {
        Toast.show({
          type: 'error',
          text1: 'Something went wrong!',
          text2: 'Please try again after sometime.',
          position: 'top',
          visibilityTime: 5000,
        });
      }).finally(() => setIsSubmitting(false))
    }
  }

  return (
    <SafeAreaView
      style={[styles.container, { paddingLeft: 0, paddingRight: 0, paddingTop: 0 }]}
    // behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Adjust behavior based on platform
    // keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0} // Adjust offset for iOS
    >
      <FullScreenLoader textColor={'#000'} isLoading={isSubmitting} loadingTxt='Registering...' />
      <View style={{ height: hp(25), backgroundColor: appColors.primary }}>
        <Image
          source={{ uri: coverPhoto ? coverPhoto?.uri : null }}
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
            <TouchableOpacity onPress={() => { pickPicture('cover-photo') }}>
              <Text style={styles.bannerTitle}>My profile</Text>
            </TouchableOpacity>
            <View style={styles.profileImgBox}>
              <Image
                source={avatar ? { uri: avatar?.uri } : require('../../../assets/images/profile-avatar.png')}
                style={[styles.profileImage, { width: hp(12), height: hp(12), borderRadius: hp(6) }]}
                resizeMode='cover'
              />
            </View>
            <TouchableOpacity onPress={() => { pickPicture('avatar') }}>
              <Text style={styles.userName}>change</Text>
            </TouchableOpacity>
          </View>
          <View style={{ paddingTop: 30 }}>
            <TextInput
              style={[styles.input, { marginBottom: 15 }]}
              placeholder={'First name'}
              value={firstName}
              onChangeText={(text) => { handleFirstNameChange(text) }}
              placeholderTextColor={appColors.primary}
              // placeholderTextColor={appColors.lightGray}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next" // Show "next" on the keyboard
            // onSubmitEditing={handleEmailSubmit}
            />
            {firstNameError ? <Text style={styles.error}>{firstNameError}</Text> : null}
            <TextInput
              placeholder={'Last name'}
              style={styles.input}
              value={lastName}
              onChangeText={(text) => { setLastName(text) }}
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
            onPress={() => onSubmit()}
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


