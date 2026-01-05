import React from 'react';
import { Button, Dialog, Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { styles } from './style';
import { Image } from 'expo-image';
import { appColors } from '@app/constants/colors';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

interface InviteDialogProps {
    feedBackDialog: boolean;
    setFeedBackDialog: (value: boolean) => void;
}

/* ---------------- Navigation Type ---------------- */
type FeedBackNavigationProp = StackNavigationProp<RootStackParamList, 'Settings'>;

export const FeedBackDialog: React.FC<InviteDialogProps> = observer(({ feedBackDialog = false, setFeedBackDialog = () => { } }) => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<FeedBackNavigationProp>();

    // Navogation Handlers
    const handleContactSupportClick = () => {
        setFeedBackDialog(false);
        navigation.navigate('ContactSupport');
    }

    return (
        <Dialog
            visible={feedBackDialog}
            onDismiss={() => setFeedBackDialog(false)}
            overlayBackgroundColor='#000000CC'
        >
            <View padding-10 center style={styles.upgradeCards}>
                <Text center style={styles.inviteText}>Wenn dir BOB gefällt, würden wir uns über ein Feedback freuen.</Text>
            </View>

            <View marginT-50>
                <Button label={'ZUR BEWERTUNG'}
                    onPress={() => { handleContactSupportClick() }}
                    labelStyle={{ color: appColors.secondary, fontWeight: '500', fontSize: 20, lineHeight: 24 }}
                    size={Button.sizes.large}
                    avoidMinWidth
                    backgroundColor={appColors.primary}
                />
            </View>
        </Dialog>
    );
}
);
