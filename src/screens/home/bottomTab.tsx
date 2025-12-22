import React, { useState } from 'react';
import { ActionBar, FloatingButton, Incubator, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { appColors } from '@app/constants/colors';
import { Image } from 'expo-image';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

type BottomTabScreenNavigationProp = StackNavigationProp<RootStackParamList>;

export const BottomTab: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<BottomTabScreenNavigationProp>();

    const [homeState, setHomeState] = useState(false);

    const handleHomeClick = () => {
        setHomeState(!homeState);
    }

    // Navigation Handler
    const handleProfileClick = () => {
        navigation.navigate('ExternalViewProfileWorker');
    }
    
    const handleNotificationClick = () => {
        navigation.navigate('NotificationHome');
    }
    
    const handleCreateWorkClick = () => {
        navigation.navigate('CreateNewWork');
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
                    onPress: () => handleCreateWorkClick(),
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