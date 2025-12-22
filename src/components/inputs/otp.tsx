import { appColors } from '@app/constants/colors';
import React, { useRef } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { View, Text } from 'react-native-ui-lib';

type Props = {
    count: number;
    onComplete: (otp: string) => void;
    isError?: boolean;
    errorTxt?: string;
    helperTxt?: string;
};

export const OTPInput: React.FC<Props> = ({ count = 4, isError = false, errorTxt = "", helperTxt = '', onComplete }) => {
    const [otp, setOtp] = React.useState(Array(count).fill(''));
    const inputRefs = useRef<(TextInput | null)[]>([]);

    const handleInputChange = (text: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        // Move to the next input field if the current one is filled
        if (text && index < count - 1) {
            inputRefs.current[index + 1]?.focus();
        }

        // If the OTP is fully entered, call the onComplete function
        if (newOtp.every((digit) => digit)) {
            onComplete(newOtp.join(''));
        }
    };

    const handleBackspace = (index: number) => {
        if (otp[index] === '') {
            if (index > 0) {
                inputRefs.current[index - 1]?.focus();
                const newOtp = [...otp];
                newOtp[index - 1] = ''; // Clear previous input
                setOtp(newOtp);
            }
        } else {
            const newOtp = [...otp];
            newOtp[index] = '';
            setOtp(newOtp);
        }
    };

    return (
        <View style={styles.inputContainer}>
            <View style={styles.otpContainer}>
                {otp.map((value, index) => (
                    <TextInput
                        key={index}
                        style={styles.input}
                        value={value}
                        ref={(ref) => (inputRefs.current[index] = ref)}
                        onChangeText={(text) => handleInputChange(text, index)}
                        onKeyPress={({ nativeEvent }) => {
                            if (nativeEvent.key === 'Backspace') {
                                handleBackspace(index);
                            }
                        }}
                        keyboardType="numeric"
                        maxLength={1} // Limit to 1 character
                    />
                ))}
            </View>
            {isError && errorTxt ? (
                <Text style={styles.errText}>{errorTxt}</Text>
            ) : helperTxt ? (
                <Text style={styles.helpText}>{helperTxt}</Text>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingTop: 10,
    },
    input: {
        borderBottomColor: appColors.lightGray,
        borderBottomWidth: 1,
        fontSize: 30,
        fontWeight: '700',
        width: 60,
        height: 60,
        textAlign: 'center',
        color: appColors.primary,
    },
    helpText: {
        color: appColors.black1C,
        textAlign: 'right',
        paddingTop: 10,
        paddingBottom: 25,
        fontSize: 12,
        fontWeight: '400',
        textTransform: 'none',
    },
    errText: {
        color: appColors.errorTxt,
        textAlign: 'right',
        paddingTop: 10,
        paddingBottom: 25,
        fontSize: 12,
        fontWeight: '400',
        textTransform: 'none',
    },
});
