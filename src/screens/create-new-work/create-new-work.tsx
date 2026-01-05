import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, Text, View } from 'react-native';
import { observer } from 'mobx-react';
import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { CategoryList } from './category-list';
import { Image } from 'expo-image';
import StepIndicator from 'react-native-step-indicator';
import { appColors } from '@app/constants/colors';
import { Button } from 'react-native-ui-lib';
import Toast from 'react-native-toast-message';
import ApiCaller from '@app/services/api/general';
import { wp } from '@app/constants/app-height-width';
import { styles } from './style';
import { StepTwo } from './step-two';
import { Camera } from '@app/components/camera/camera';
import { StepThree } from './step-three';
import { StepFour } from './step-four';
import { StepFive } from './step-five';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

/* ---------------- Navigation Type ---------------- */
type CreateNewWorkNavigationProp = StackNavigationProp<RootStackParamList, 'CreateNewWork'>;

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

export const CreateNewWork: React.FC = observer(() => {
    useAppearance(); // for Dark Mode
    const { t } = useServices();
    const navigation = useNavigation<CreateNewWorkNavigationProp>();

    const [currentPosition, setCurrentPosition] = useState(0);

    const [workId, setWorkId] = useState(""); // WorkId

    // Step-1
    const [categoryId, setCategoryId] = useState([]);

    // Step-2

    // Camera open status
    const [cameraStatus, setCameraStatus] = useState(false);

    // State Urls
    const [mediaImages, setMediaImages] = useState([]);
    const [mediaVideos, setMediaVideos] = useState([]);

    // Description state
    const [stepTwoDescription, setStepTwoDescription] = useState("");

    // Step-3
    const [budget, setBudget] = useState('');
    const [frequency, setFrequency] = useState('');
    const [isEmergency, setIsEmergency] = useState(false);
    const [personsRequired, setPersonsRequired] = useState(1);
    const [selectedDate, setSelectedDate] = useState(''); // State to track selected date
    const [selectedTime, setSelectedTime] = useState(''); // State to track selected date
    const [selectedLocation, setSelectedLocation] = useState({ latitude: 50.1109, longitude: 8.6821 })

    // Step-4
    const [PaymentMethodDialog, setPaymentMethodDialog] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('paypal');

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

    // Step-2
    const isStepTwoValid = () => {
        let isValid = true;
        // Validate email
        if (mediaImages.length === 0 && mediaVideos.length === 0) {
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

            let postDataStepOne = {
                selectedCategory: categoryId,
            };

            let apiCaller = new ApiCaller('work/create/step1');

            apiCaller.postData(postDataStepOne).then((data) => {
                if (data?.success) {
                    Toast.show({
                        type: 'success',
                        text1: 'Success!',
                        text2: data?.message,
                        position: 'top',
                        visibilityTime: 5000,
                    });
                    setWorkId(data?.data?.work?._id);
                    setCurrentPosition(1);
                }
                if (!data?.success) {
                    Toast.show({
                        type: 'error',
                        text1: 'Something went wrong!',
                        text2: data?.message,
                        position: 'top',
                        visibilityTime: 5000,
                    });
                }
            }).catch((e) => {
                Toast.show({
                    type: 'error',
                    text1: 'Something went wrong!',
                    text2: e?.error?.message || 'Please try again after sometime.',
                    position: 'top',
                    visibilityTime: 5000,
                });
            })
        }

        // step-2
        if (currentPosition === 1) {
            let isValid = isStepTwoValid();
            if (isValid) {

                if (stepTwoDescription === "") {
                    Toast.show({
                        type: 'error',
                        text1: 'Something went wrong!',
                        text2: "Missing required fields: Description is required",
                        position: 'top',
                        visibilityTime: 5000,
                    });
                } else {

                    let postDataStepTwo = {
                        'workId': workId,
                        'description': stepTwoDescription,
                        'photos': mediaImages,
                        'videos': mediaVideos,
                    }

                    let apiCaller = new ApiCaller('work/create/step2');

                    apiCaller.patchData("", postDataStepTwo).then((data) => {
                        if (data.success) {
                            setCurrentPosition(2);
                        }
                        if (!data.success) {
                            Toast.show({
                                type: 'error',
                                text1: 'Something went wrong!',
                                text2: data?.message,
                                position: 'top',
                                visibilityTime: 5000,
                            });
                        }
                    }).catch((e) => {
                        Toast.show({
                            type: 'error',
                            text1: 'Something went wrong!',
                            text2: e?.error?.message || 'Please try again after sometime.',
                            position: 'top',
                            visibilityTime: 5000,
                        });
                    })
                }
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'Something went wrong!',
                    text2: "No media selected: Please select at least one image or video.",
                    position: 'top',
                    visibilityTime: 5000,
                });
            }
        }

        // step-3
        if (currentPosition === 2) {
            let updateDataStepThree = {
                workId: workId,
                dateTime: selectedDate ? selectedDate : new Date().toISOString(), // Ensure to use a default value if not set
                location: {
                    type: "Point",
                    coordinates: [selectedLocation?.latitude, selectedLocation?.longitude]
                },
                personsRequired: personsRequired || 1,
                budget: parseFloat(budget) || 0,
                frequency: frequency,
                isEmergency: isEmergency,
            };

            let apiCaller = new ApiCaller('work/create/step4');

            apiCaller.patchData("", updateDataStepThree).then((data) => {
                if (data.success) {
                    setCurrentPosition(3);
                }
                if (!data.success) {
                    Toast.show({
                        type: 'error',
                        text1: 'Something went wrong!',
                        text2: data?.message,
                        position: 'top',
                        visibilityTime: 5000,
                    });
                }
            }).catch((e) => {
                Toast.show({
                    type: 'error',
                    text1: 'Something went wrong!',
                    text2: e?.error?.message || 'Please try again after sometime.',
                    position: 'top',
                    visibilityTime: 5000,
                });
            })
        }
        // step-4
        if (currentPosition === 3) {
            let updateDataStepFour = {
                workId: workId,
                paymentMethod: paymentMethod,
            };
            let apiCaller = new ApiCaller('work/create/step5');

            apiCaller.patchData("", updateDataStepFour).then((data) => {
                if (data?.success) {
                    setPaymentMethodDialog(false);
                    setCurrentPosition(4);
                }
                if (!data?.success) {
                    Toast.show({
                        type: 'error',
                        text1: 'Something went wrong!',
                        text2: data?.message,
                        position: 'top',
                        visibilityTime: 5000,
                    });
                }
            }).catch((e) => {
                Toast.show({
                    type: 'error',
                    text1: 'Something went wrong!',
                    text2: e?.error?.message || 'Please try again after sometime.',
                    position: 'top',
                    visibilityTime: 5000,
                });
            })
        }
        // step-5
        if (currentPosition === 4) {
            setCurrentPosition(5);
        }
        // step-6
        if (currentPosition === 5) {
            let updateDataStepFinish = {
                workId: workId,
            };
            let apiCaller = new ApiCaller('work/create/finish');

            apiCaller.patchData("", updateDataStepFinish).then((data) => {
                if (data?.success) {
                    navigation.reset({ index: 0, routes: [{ name: 'HomeStack' }] });
                }
                if (!data?.success) {
                    Toast.show({
                        type: 'error',
                        text1: 'Something went wrong!',
                        text2: data?.message,
                        position: 'top',
                        visibilityTime: 5000,
                    });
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
        }
    }

    /**
   * On Cancel
   */
    const handleCancel = () => {
        // step-1
        if (currentPosition === 0) {
            navigation.navigate('HomePage');
        }

        // step-2
        if (currentPosition === 1) {
            setCurrentPosition(0);
        }
        // step-3
        if (currentPosition === 2) {
            setCurrentPosition(1);
        }
        // step-4
        if (currentPosition === 3) {
            setCurrentPosition(2);
        }
        // step-5
        if (currentPosition === 4) {
            setCurrentPosition(2);
        }
        // step-6
        if (currentPosition === 5) {
            setCurrentPosition(4)
        }
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
            <SafeAreaView style={styles.subContainer}>
                {!cameraStatus && (
                    <StepIndicator
                        customStyles={customStyles}
                        currentPosition={currentPosition}
                        stepCount={6}
                        renderStepIndicator={renderStepIndicator}
                    />
                )}

                {/* Step-1 */}
                {currentPosition === 0 && (
                    <CategoryList
                        setCategoryId={setCategoryId}
                        categoryId={categoryId} />
                )}

                {/* Step-2 */}
                {currentPosition === 1 && (
                    !cameraStatus ? (
                        <StepTwo
                            mediaImages={mediaImages}
                            setMediaImages={setMediaImages}
                            mediaVideos={mediaVideos}
                            setMediaVideos={setMediaVideos}
                            cameraStatus={cameraStatus}
                            setCameraStatus={setCameraStatus}
                            stepTwoDescription={stepTwoDescription}
                            setStepTwoDescription={setStepTwoDescription} />
                    ) : (
                        <View style={{ flex: 1 }}>
                            <Camera
                                mediaImages={mediaImages}
                                setMediaImages={setMediaImages}
                                mediaVideos={mediaVideos}
                                setMediaVideos={setMediaVideos}
                                setCameraStatus={setCameraStatus} />
                        </View>
                    ))}

                {/* Step-3 */}
                {currentPosition === 2 && (<StepThree
                    budget={budget}
                    setBudget={setBudget}
                    frequency={frequency}
                    setFrequency={setFrequency}
                    personsRequired={personsRequired}
                    setPersonsRequired={setPersonsRequired}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                    isEmergency={isEmergency}
                    setIsEmergency={setIsEmergency}
                    selectedLocation={selectedLocation}
                    setSelectedLocation={setSelectedLocation}
                    selectedTime={selectedTime}
                    setSelectedTime={setSelectedTime}
                />)}

                {currentPosition === 3 || currentPosition === 4 ? (<StepFour
                    PaymentMethodDialog={PaymentMethodDialog}
                    setPaymentMethodDialog={setPaymentMethodDialog}
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethod}
                    onsubmit={onsubmit}
                    handleCancel={handleCancel}
                    mediaImages={mediaImages}
                    mediaVideos={mediaVideos}
                    stepTwoDescription={stepTwoDescription}
                    personsRequired={personsRequired}
                    selectedTime={selectedTime}
                    budget={budget}
                />) : (null)}
                {currentPosition === 5 && (<StepFive
                    stepTwoDescription={stepTwoDescription}
                    personsRequired={personsRequired}
                    selectedTime={selectedTime}
                    budget={budget}
                    mediaImages={mediaImages}
                    onsubmit={onsubmit}
                />)}

                {!cameraStatus &&
                    <View style={styles.buttonWrp}>
                        <Button label={t.do('back_ward')}
                            onPress={() => { handleCancel() }}
                            labelStyle={{ color: appColors.primary, fontWeight: 700, fontSize: wp(3.5), lineHeight: wp(4) }}
                            size={Button.sizes.large}
                            avoidMinWidth
                            style={{ borderColor: appColors.primary, borderWidth: 1 }}
                            backgroundColor={appColors.secondary}
                        />
                        <Button label={t.do(currentPosition === 4 ? 'put_online' : 'further')}
                            onPress={() => { onsubmit() }}
                            labelStyle={{ color: appColors.secondary, fontWeight: 700, fontSize: wp(3.5), lineHeight: wp(4) }}
                            size={Button.sizes.large}
                            avoidMinWidth
                            backgroundColor={appColors.primary}
                        />
                    </View>
                }
            </SafeAreaView>
        </KeyboardAvoidingView>
    );
});

