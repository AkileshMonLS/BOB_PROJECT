import React from 'react';
import { Button, Dialog, Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { styles } from './style';
import { appColors } from '@app/constants/colors';

interface UpdateDialogProps {
    upgradeDialog: boolean;
    setUpgradeDialog: (value: boolean) => void;
}

export const UpgradeDialog: React.FC<UpdateDialogProps> = observer(({ upgradeDialog = false, setUpgradeDialog = () => { } }) => {
    useAppearance(); // for Dark Mode

    const { navio, t } = useServices();

    return (
        <Dialog
            visible={upgradeDialog}
            onDismiss={() => setUpgradeDialog(false)}
            overlayBackgroundColor='#000000CC'
        >
            <View gap-20>
                <TouchableOpacity>
                    <View gap-20 center style={styles.upgradeCards}>
                        <Text style={styles.upgradeText}>BOB-Free</Text>
                        <Text style={styles.upgradeText}>TBD</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity>
                    <View gap-20 center style={styles.upgradeCards}>
                        <Text style={styles.upgradeText}>BOB-pro</Text>
                        <Text style={styles.upgradeText}>TBD</Text>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity>
                    <View gap-20 center style={styles.upgradeCards}>
                        <Text style={styles.upgradeText}>BOB-unlimited</Text>
                        <Text style={styles.upgradeText}>TBD</Text>
                    </View>
                </TouchableOpacity>
            </View>

            <View marginT-50>
                <Button label={'Jetzt Upgraden'}
                    labelStyle={{ color: appColors.secondary, fontWeight: '500', fontSize: 20, lineHeight: 24 }}
                    size={Button.sizes.large}
                    avoidMinWidth
                    backgroundColor={appColors.primary}
                />
            </View>
        </Dialog>
    );
});