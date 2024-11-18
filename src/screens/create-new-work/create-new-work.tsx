import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, Text, View } from 'react-native';
import { observer } from 'mobx-react';
import { NavioScreen } from 'rn-navio';
import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { CategoryList } from './category-list/category-list';
import { Image } from 'expo-image';
import StepIndicator from 'react-native-step-indicator';
import { appColors } from '@app/constants/colors';
import { Button } from 'react-native-ui-lib';
import Toast from 'react-native-toast-message';
import ApiCaller from '@app/services/api/general';
import { wp } from '@app/constants/app-height-width';
import { styles } from './style';

// Stepper style
const customStyles = {
    stepIndicatorSize: 35,
    currentStepIndicatorSize: 35,
    separatorStrokeWidth: 5,
    currentStepStrokeWidth: 2,
    stepStrokeCurrentColor: appColors.primary,
    stepStrokeWidth: 3,
    stepStrokeFinishedColor: appColors.primary,
    stepStrokeUnFinishedColor: appColors.lightGray,
    separatorFinishedColor: appColors.primary,
    separatorUnFinishedColor: appColors.lightGray,
    stepIndicatorFinishedColor: appColors.primary,
    stepIndicatorUnFinishedColor: '#D9D9D9',
    stepIndicatorCurrentColor: '#D9D9D9',
    stepIndicatorLabelFontSize: 13,
    currentStepIndicatorLabelFontSize: 13,
    stepIndicatorLabelCurrentColor: '#fe7013',
    stepIndicatorLabelFinishedColor: appColors.secondary,
    stepIndicatorLabelUnFinishedColor: appColors.lightGray,
    currentStepLabelColor: '#fe7013',
};

// Stepper icons
const renderStepIndicator = (params: any) => {
    const { position } = params;
    const icons = [
        require('../../../assets/images/stepper-icon/step-1.png'),
        require('../../../assets/images/stepper-icon/step-2.png'),
        require('../../../assets/images/stepper-icon/step-3.png'),
        require('../../../assets/images/stepper-icon/step-4.png'),
        require('../../../assets/images/stepper-icon/step-5.png'),
        require('../../../assets/images/stepper-icon/step-6.png'),
    ];
    return <Image source={icons[position]}
        style={{
            height: 15,
            width: 14,
            tintColor: appColors.secondary
        }} />;
};

export const CreateNewWork: NavioScreen = observer(() => {
    useAppearance(); // for Dark Mode
    const { t, navio } = useServices();
    const navigation = navio.useN();
    const [currentPosition, setCurrentPosition] = useState(0);

    // Step-1
    const [categoryId, setCategoryId] = useState([]);

    // Step-2

    // Step-3

    // Step-4

    // Step-5

    // Step-6


    // Start
    useEffect(() => {
        configureUI();
    }, []);

    // UI Methods
    const configureUI = () => {
        navigation.setOptions({});
    };

    /**
   * Checks if the form is valid
   * @returns bool true if form valid
   */
    //  Step-1
    const isStepOneValid = () => {
        let isValid = true;
        // Validate email
        if (categoryId.length === 0) {
            isValid = false;
        }
        return isValid;
    }

    /**
   * On form submit
   */
    const onsubmit = () => {
        // step-1
        if (currentPosition === 0) {
            const isValid = isStepOneValid();
            if (isValid) {

                const postDataStepOne = {
                    selectedCategory: categoryId,
                };

                const apiCaller = new ApiCaller('work/create/step1');

                apiCaller.postData(postDataStepOne).then((data) => {
                    if (data.success) {
                        setCurrentPosition(1);
                    }
                }).catch((e) => {
                    Toast.show({
                        type: 'error',
                        text1: 'Something went wrong!',
                        text2: e.error?.message || 'Please try again after sometime.',
                        position: 'top',
                        visibilityTime: 5000,
                    });
                })
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'Something went wrong!',
                    text2: "Missing required fields: selectedCategory and postedBy are required",
                    position: 'top',
                    visibilityTime: 5000,
                });
            }
        }

        // step-2
        if (currentPosition === 1) {

        }

        // step-3
        if (currentPosition === 2) {

        }
        // step-4
        if (currentPosition === 3) {

        }
        // step-5
        if (currentPosition === 4) {

        }
        // step-6
        if (currentPosition === 5) {

        }
    }

    /**
   * On Cancel
   */
    const handleCancel = () => {
        // step-1
        if (currentPosition === 0) {
            navio.push('HomePage');
        }

        // step-2
        if (currentPosition === 1) {
            setCurrentPosition(0);
        }
        // step-3
        if (currentPosition === 2) {

        }
        // step-4
        if (currentPosition === 3) {

        }
        // step-5
        if (currentPosition === 4) {

        }
        // step-6
        if (currentPosition === 5) {

        }
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
            <SafeAreaView style={styles.container}>
                <StepIndicator
                    customStyles={customStyles}
                    currentPosition={currentPosition}
                    stepCount={6}
                    renderStepIndicator={renderStepIndicator}
                />
                {currentPosition === 0 && (
                    <CategoryList setCategoryId={setCategoryId} categoryId={categoryId} />
                )}
                {/* {currentPosition === 2 && ()} */}
                {/* {currentPosition === 3 && ()} */}
                {/* {currentPosition === 4 && ()} */}
                {/* {currentPosition === 5 && ()} */}
                {/* {currentPosition === 6 && ()} */}
                <View style={styles.buttonWrp}>
                    <Button label={t.do('back_ward')}
                        onPress={() => { handleCancel() }}
                        labelStyle={{ color: appColors.primary, fontWeight: 700, fontSize: wp(3.5), lineHeight: wp(4) }}
                        size={Button.sizes.large}
                        avoidMinWidth
                        style={{ borderColor: appColors.primary, borderWidth: 1 }}
                        backgroundColor={appColors.secondary}
                    />
                    <Button label={t.do('further')}
                        onPress={() => { onsubmit() }}
                        labelStyle={{ color: appColors.secondary, fontWeight: 700, fontSize: wp(3.5), lineHeight: wp(4) }}
                        size={Button.sizes.large}
                        // style={{ height: hp(4) }}
                        avoidMinWidth
                        backgroundColor={appColors.primary}
                    />
                </View>
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
});

