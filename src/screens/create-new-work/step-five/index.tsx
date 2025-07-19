import React, { useState } from 'react';
import { View } from 'react-native';
import { styles } from './style';
import { Button, Text } from 'react-native-ui-lib';
import { Image } from 'expo-image';
import { appColors } from '@app/constants/colors';
import { wp } from '@app/constants/app-height-width';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';

export const StepFive: React.FC<any> = ({
    stepTwoDescription,
    personsRequired,
    selectedTime,
    budget,
    mediaImages,
    onsubmit
}) => {
    useAppearance(); // for Dark Mode
    const { t, navio } = useServices();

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
            <Text style={styles.Gluckwunsch}>Gluckwunsch!</Text>
            <Text style={styles.Dein}>Dein Auftrag ist online.</Text>

            <View style={[styles.listWrp]}>
                <View style={[styles.listOverlay]}>
                    <View style={[styles.eachListItems]}>
                        <Image
                            style={{ height: 16, width: 16 }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Kg.png')} />
                    </View>
                    <View style={[styles.eachListItems]}>
                        <Image
                            style={{ height: 16, width: 16 }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Calendar.png')} />
                        <Text style={[styles.listItemText]}>Heute</Text>
                    </View>
                    <View style={[styles.eachListItems]}>
                        <Image
                            style={{ height: 16, width: 16 }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Clock.png')} />
                        <Text style={[styles.listItemText]}>{formatTime(selectedTime)}</Text>
                    </View>
                    <View style={[styles.eachListItems]}>
                        <Text style={[styles.listItemEuroText]}>€</Text>
                        <Text style={[styles.listItemText]}>{budget}€</Text>
                    </View>
                    <View style={[styles.eachListItems]}>
                        <Image
                            style={{ height: 16, width: 16 }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/man.png')} />
                        <Text style={[styles.listItemText]}>{personsRequired}</Text>
                    </View>
                </View>
                <View style={[styles.listImgBox]}>
                    <Image
                        style={[styles.listImg, { width: '100%', height: '100%', }]}
                        source={{ uri: mediaImages[0] }}
                        contentFit="cover"
                        contentPosition={'center'}
                    />
                </View>
            </View>
            <View style={[styles.listBoxContent]}>
                <Text style={[styles.listBoxText]}>{stepTwoDescription}</Text>
            </View>

            <Button label={t.do('to_my_orders')}
                onPress={() => { onsubmit() }}
                labelStyle={{ color: appColors.secondary, fontWeight: 600, fontSize: wp(5), lineHeight: 24 }}
                size={Button.sizes.large}
                avoidMinWidth
                backgroundColor={appColors.primary}
            />

        </View>
    );
};