import React, { useState } from 'react';
import { ActionBar, FloatingButton, Incubator, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { appColors } from '@app/constants/colors';
import { Image } from 'expo-image';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { StyleSheet } from 'react-native';

export const BottomTab: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { navio, t } = useServices();
    const navigation = navio.useN();

    const [homeState, setHomeState] = useState(false);

    const handleHomeClick = () => {
        setHomeState(!homeState);
    }

    // Navigation Handler
    const handleProfileClick = () => {
        navio.push('ExternalViewProfileWorker');
    }
    const handleNotificationClick = () => {
        navio.push('NotificationHome');
    }
    return (
        <View marginT-5>
            <ActionBar
                actions={[
                    {
                        onPress: () => handleNotificationClick(),
                        iconSource: require('../../../assets/images/home-bottom-tab-icon/Vector.png'),
                        color: appColors.secondary,
                    },
                    {
                        onPress: () => handleHomeClick(),
                        iconSource: require('../../../assets/images/home-bottom-tab-icon/AppIcon.png'),
                        color: appColors.secondary,
                    },
                    {
                        onPress: () => handleProfileClick(),
                        iconSource: require('../../../assets/images/home-bottom-tab-icon/Group.png'),
                        color: appColors.secondary,
                    },
                ]}
                style={styles.actionBar}
            />
            <FloatingButton
                visible={homeState}
                button={{
                    iconSource: require('../../../assets/images/home-bottom-tab-icon/Plus.png'),
                    onPress: () => navio.push('CreateNewWork'),
                    backgroundColor: 'transparent',
                }}
                bottomMargin={85}
                hideBackgroundOverlay={true}
            />

        </View>
    );
});

const styles = StyleSheet.create({
    actionBar: {
        backgroundColor: appColors.primary,
        marginTop: 5,
        height: 72,
        borderRadius: 60,
    }
});