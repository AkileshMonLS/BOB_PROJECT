import React, { useState } from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { appColors } from '@app/constants/colors';
import { Image } from 'expo-image';
import { TextInput } from 'react-native-gesture-handler';
import { BottomTab } from '@app/screens/home/bottomTab';
import { styles } from './style';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

/* ---------------- Navigation Type ---------------- */
type EditProfileNavigationProp = StackNavigationProp<RootStackParamList, 'EditProfile'>;

export const EditProfile: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<EditProfileNavigationProp>();

    // State
    const [avatar, setAvatar] = useState<any>(null);
    const [firstName, setFirstName] = useState("");
    const [firstNameError, setFirstNameError] = useState('');
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState('');
    const [phoneNumberError, setPhoneNumberError] = useState('');
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Pick Avatar and Cover-photo
    const pickPicture = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });
        if (!result.canceled) {
            setAvatar(result.assets[0]);
        }
    };

    // Phone Number Validator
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

    // Field Change Handlers 
    const handleNumberChange = (text: string) => {
        setPhoneNumber(text);
        isFormValid();
    };
    const handleFirstNameChange = (text: string) => {
        setFirstName(text);
        if (!text) {
            setFirstNameError('First Name is required');
        } else {
            setFirstNameError('');
        }
    };
    const handleEmailChange = (text: string) => {
        setEmail(text);
        if (!text) {
            setEmailError('Email is required');
        } else if (!validateEmail(text)) {
            setEmailError('Enter a valid email');
        } else {
            setEmailError('');
        }
    };

    // Email Validator
    const validateEmail = (email: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    // Navigation Handler
    const handleBackClick = () => {
        navigation.goBack();
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={'#fff'} />
            <FullScreenLoader textColor={'#000'} isLoading={isLoading} loadingTxt='Loading...' />
            <View row gap-10 spread marginB-20>
                <View>
                    <Button label={'ZURüCK'}
                        onPress={() => { handleBackClick() }}
                        labelStyle={{ color: appColors.deepGrey, fontWeight: '500', fontSize: 16, lineHeight: 24 }}
                        size={Button.sizes.small}
                        avoidMinWidth
                        backgroundColor={'none'}
                    />
                </View>
                <View>
                    <Button label={'SPEICHERN'}
                        labelStyle={{ color: appColors.deepGrey, fontWeight: '500', fontSize: 16, lineHeight: 24 }}
                        size={Button.sizes.small}
                        avoidMinWidth
                        backgroundColor={'none'}
                    />
                </View>
            </View>
            <View centerH marginB-10>
                <View style={{ borderWidth: 1, borderColor: appColors.primary }}>
                    <Image
                        source={avatar ? { uri: avatar?.uri } : require('../../../assets/images/profileBG.png')}
                        style={styles.profileImage}
                    />
                </View>
            </View>

            <View centerH marginB-10>
                <TouchableOpacity onPress={() => { pickPicture() }}>
                    <Text style={{ fontSize: 16, fontWeight: '500', lineHeight: 24, color: appColors.deepGrey }}>ändern</Text>
                </TouchableOpacity>
            </View>

            <View>
                <View row gap-20>
                    <View flexG-1>
                        <TextInput
                            style={[styles.input]}
                            placeholder={'First name'}
                            value={firstName}
                            onChangeText={(text) => { handleFirstNameChange(text) }}
                            placeholderTextColor={appColors.primary}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            returnKeyType="next" // Show "next" on the keyboard
                            selectionColor={appColors.primary}
                        />
                    </View>
                    <View flexG-1>
                        <TextInput
                            placeholder={'Last name'}
                            style={styles.input}
                            value={lastName}
                            onChangeText={(text) => { setLastName(text) }}
                            placeholderTextColor={appColors.primary}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            returnKeyType="next" // Show "next" on the keyboard
                            selectionColor={appColors.primary}
                        />
                    </View>
                </View>
                {firstNameError ? <Text style={styles.error}>{firstNameError}</Text> : null}
            </View>
            <View>
                <TextInput
                    style={[styles.input]}
                    placeholder={t.do('phone_number')}
                    value={phoneNumber}
                    onChangeText={handleNumberChange}
                    placeholderTextColor={appColors.primary}
                    keyboardType="phone-pad"
                    autoCapitalize="none"
                    returnKeyType="next" // Show "next" on the keyboard
                    selectionColor={appColors.primary}
                />
                {phoneNumberError ? <Text style={styles.error}>{phoneNumberError}</Text> : null}
            </View>

            <View>
                <TextInput
                    style={[styles.input]}
                    placeholder={t.do('email_address')}
                    value={email}
                    onChangeText={handleEmailChange}
                    placeholderTextColor={appColors.primary}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    returnKeyType="next" // Show "next" on the keyboard
                    selectionColor={appColors.primary}
                />
                {emailError ? <Text style={styles.error}>{emailError}</Text> : null}
            </View>

            <View flex bottom>
                <BottomTab />
            </View>
        </SafeAreaView>
    );
});