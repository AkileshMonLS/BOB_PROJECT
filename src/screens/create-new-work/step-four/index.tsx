import React, { useState } from 'react';
import { Dimensions, View } from 'react-native';
import { Button, Dialog, PanningProvider, Text, TouchableOpacity } from 'react-native-ui-lib';
import { styles } from './style';
import { appColors } from '@app/constants/colors';
import { wp } from '@app/constants/app-height-width';
import { Image } from 'expo-image';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import SwiperFlatList from 'react-native-swiper-flatlist';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Video } from 'expo-av';

export const StepFour: React.FC<any> = ({
    PaymentMethodDialog,
    setPaymentMethodDialog,
    paymentMethod,
    setPaymentMethod,
    onsubmit,
    handleCancel,
    mediaImages,
    mediaVideos,
    stepTwoDescription,
    personsRequired,
    selectedTime,
    budget,
}) => {

    useAppearance(); // for Dark Mode
    const { t, navio } = useServices();

    const { width, height } = Dimensions.get('window'); // Window size

    const [currentSlideIndex, setCurrentSlideIndex] = useState(0); // State to track for swiper index
    const [isPlaying, setIsPlaying] = useState(false); // State to track if the video is playing

    // Dialog Open,Close Handler
    const paymentDialogHandler = () => {
        setPaymentMethodDialog(!PaymentMethodDialog);
    }

    // Payment Select Handler
    const paymentSelectHandler = (method: string) => {
        setPaymentMethod(method);
    }

    // Video toggle play/pause
    const togglePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    // Render Images and videos
    const renderMediaItem = (uri: any, index: number) => {
        const isVideo = uri.endsWith('.mp4');
        return (isVideo ? (
            <View>
                <Video
                    source={{ uri }}
                    style={styles.renderVideoStyle}
                    shouldPlay={isPlaying} // Control playback with state
                    isLooping={false}
                />
                <TouchableOpacity style={styles.renderVideoPlayPauseIcon} onPress={() => { togglePlayPause() }}>
                    {isPlaying ? (
                        <AntDesign name="pause" size={40} color={appColors.primary} />
                    ) : (
                        <AntDesign name="playcircleo" size={40} color={appColors.primary} />
                    )}
                </TouchableOpacity>
            </View>
        ) : (
            <View>
                <Image source={{ uri }} style={styles.renderImageStyle} />
            </View>
        )
        )
    }

    // Format time in the desired format
    const formatTime = (time: any) => {
        if (!time) return "Uhrzeit"; // Return placeholder if no time is selected
        return new Intl.DateTimeFormat('en-US', {
            hour: 'numeric',
            minute: 'numeric',
            hour12: true,
        }).format(time);
    };

    return (
        <View style={styles.container}>
            <View style={styles.boxContainer}>
                <SwiperFlatList
                    index={currentSlideIndex}
                    showPagination
                    data={[...mediaImages, ...mediaVideos]}
                    onChangeIndex={({ index }) => setCurrentSlideIndex(index)}
                    paginationActiveColor={appColors.primary}
                    paginationDefaultColor={appColors.secondary}
                    paginationStyle={{ marginBottom: 70 }}
                    paginationStyleItem={styles.paginationDot}
                    renderItem={({ item, index }) => (
                        <View>
                            {renderMediaItem(item, index)}
                        </View>
                    )}
                />
                <View style={styles.boxIconsFlex}>
                    <View style={styles.ChildBoxIconsFlex}>
                        <Image
                            style={{
                                height: 20,
                                width: 20,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Support.png')}
                        />
                        <View style={{ display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center' }}>
                            <Image
                                style={{
                                    height: 20,
                                    width: 20,
                                    tintColor: appColors.secondary,
                                }}
                                contentFit="cover"
                                source={require('../../../../assets/images/icons/Calendar.png')}
                            />
                            <Text style={{ color: appColors.secondary }}>Heute</Text>
                        </View>
                    </View>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center' }}>
                        <Image
                            style={{
                                height: 20,
                                width: 20,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Clock.png')}
                        />
                        <Text style={{ color: appColors.secondary }}>{formatTime(selectedTime)}</Text>
                    </View>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center' }}>
                        <Text style={{ fontWeight: 'bold', color: appColors.secondary }}>€</Text>
                        <Text style={{ color: appColors.secondary }}>{budget}€</Text>
                    </View>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 5, alignItems: 'center' }}>
                        <Image
                            style={{
                                height: 20,
                                width: 20,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/man.png')}
                        />
                        <Text style={{ color: appColors.secondary }}>{personsRequired}</Text>
                    </View>
                </View>
            </View>
            <Text style={styles.descriptionTextStyle}>{stepTwoDescription}</Text>
            <View style={styles.paymentAndSavetoDraftFlex}>
                <TouchableOpacity onPress={() => { paymentDialogHandler() }}>
                    {paymentMethod === "cash" && (
                        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                            <Image
                                style={{
                                    height: 20,
                                    width: 20,
                                }}
                                contentFit="contain"
                                source={require('../../../../assets/images/payment/Euro.png')}
                            />
                            <Text style={{ fontWeight: 'bold' }}>Bar</Text>
                        </View>)}
                    {paymentMethod === "paypal" && (
                        <Image
                            style={{
                                height: 30,
                                width: 81,
                            }}
                            contentFit="contain"
                            source={require('../../../../assets/images/payment/paypal.png')}
                        />
                    )}
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text style={styles.dialogDraftText}>Save as draft</Text>
                </TouchableOpacity>
            </View>
            <Dialog
                visible={PaymentMethodDialog}
                onDismiss={() => setPaymentMethodDialog(false)}
                panDirection={PanningProvider.Directions.DOWN}
                containerStyle={{ height: height }}
                overlayBackgroundColor="#FFFFFF8A"
            >

                <View style={styles.dialogContainer}>
                    <Text style={styles.dialogTitleFont}>Wie möchtest du den Auftragnehmer bezahlen?</Text>

                    <Button
                        label={"BAR"}
                        labelStyle={{ color: appColors.secondary, fontSize: wp(3.5), lineHeight: wp(4) }}
                        size={Button.sizes.large}
                        style={{ height: 54, marginBottom: 25, borderWidth: paymentMethod === "cash" ? 2 : 0, borderColor: paymentMethod === "cash" ? appColors.secondary : "" }}
                        avoidMinWidth
                        backgroundColor={appColors.primary}
                        onPress={() => { paymentSelectHandler("cash") }}
                    />

                    <Button
                        labelStyle={{ color: appColors.primary, lineHeight: 0 }}
                        size={Button.sizes.large}
                        style={{
                            borderWidth: 2,
                            borderColor: paymentMethod === "paypal" ? appColors.deepGrey : appColors.primary,
                            height: 54,
                            marginBottom: 25,
                        }}
                        avoidMinWidth
                        backgroundColor={appColors.secondary}
                        onPress={() => { paymentSelectHandler("paypal") }}
                    >
                        {/* Image Icon */}
                        <Image
                            style={{
                                height: 30,
                                width: 81,
                            }}
                            contentFit="contain"
                            source={require('../../../../assets/images/payment/paypal.png')}
                        />
                    </Button>

                    <Text style={styles.dialogBottomFont}>Du Kannst auch beides ankreuzen.</Text>

                    <TouchableOpacity>
                        <Text style={styles.dialogDraftText}>Save as draft</Text>
                    </TouchableOpacity>
                </View>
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
                        avoidMinWidth
                        backgroundColor={appColors.primary}
                    />
                </View>

            </Dialog>
        </View>
    );
};