import React, { useState } from 'react';
import { Button, Text, TextArea, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { appColors } from '@app/constants/colors';
import { TextInput } from 'react-native-gesture-handler';
import { BottomTab } from '@app/screens/home/bottomTab';
import { styles } from './style';

import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

/* ---------------- Navigation Type ---------------- */
type ContactSupportNavigationProp = StackNavigationProp<RootStackParamList, 'ContactSupport'>;

export const ContactSupport: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<ContactSupportNavigationProp>();

    // State
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [message, setMessage] = useState('');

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

    // Navigation Handlers
    const handleBackClick = () => {
        navigation.goBack();
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={'#fff'} />
            <View left marginB-20>
                <TouchableOpacity onPress={() => { handleBackClick() }}>
                    <Ionicons name="chevron-back" size={21} color={appColors.primary} />
                </TouchableOpacity>
            </View>

            <View centerH marginB-10>
                <Text style={styles.pushNotficationsheader}>Support kontaktieren</Text>
            </View>

            <View marginT-10 paddingT-40 style={{ borderTopWidth: 2, borderTopColor: appColors.lightGray }}>
                <View>
                    <Text style={styles.fieldHeader}>Email</Text>
                    <TextInput
                        style={[styles.contactSupportEmailInput]}
                        value={email}
                        onChangeText={handleEmailChange}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        returnKeyType="next" // Show "next" on the keyboard
                        selectionColor={appColors.primary}
                    />
                    {emailError ? <Text style={styles.error}>{emailError}</Text> : null}
                </View>
            </View>

            <Text style={styles.fieldHeader}>Message</Text>
            <TextArea
                borderWidth={1}
                padding={10}
                borderRadius={10}
                value={message}
                onChangeText={(value: string) => { setMessage(value) }}
                selectionColor={appColors.primary}
                borderColor={appColors.black}
                color={appColors.black}
            />

            <View marginT-20>
                <Button label={'SEND'}
                    labelStyle={{ color: appColors.secondary, fontWeight: 700, fontSize: 16, lineHeight: 20 }}
                    size={Button.sizes.large}
                    avoidMinWidth
                    backgroundColor={appColors.primary}
                />
            </View>

            <View flex bottom>
                <BottomTab />
            </View>
        </SafeAreaView>
    );
});