import React from 'react';
import { Button, Dialog, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { styles } from './style';
import { appColors } from '@app/constants/colors';

interface TwentyFourHoursDialogProps {
    twentyFourHoursDialog: boolean;
    setTwentyFourHoursDialog: (value: boolean) => void;
}

export const TwentyFourHoursDialog: React.FC<TwentyFourHoursDialogProps> = observer(({ twentyFourHoursDialog = false, setTwentyFourHoursDialog = () => { } }) => {
    useAppearance(); // for Dark Mode

    const { navio, t } = useServices();
    const navigation = navio.useN();

    return (
        <Dialog
            visible={twentyFourHoursDialog}
            onDismiss={() => setTwentyFourHoursDialog(false)}
            overlayBackgroundColor='#00000099'
        >
            <View marginB-50 style={styles.twentyFourHoursDialogCard}>
                <Text style={styles.twentyFourHoursDialogText}>
                    Um 24h über neue Aufträge informiert zu werden aktiviere bitte die Push-Nachrichten für Neue Aufträge und stelle sicher, dass Bob dir auch Nachts Nachrichten schicken kann.
                </Text>
            </View>
            <Button label={'UZU DEN EINSTELLUNGEN'}
                onPress={() => { setTwentyFourHoursDialog(false) }}
                labelStyle={{ color: appColors.secondary, fontWeight: 500, fontSize: 20, lineHeight: 24 }}
                size={Button.sizes.large}
                avoidMinWidth
                backgroundColor={appColors.primary}
            />
        </Dialog>
    );
});