import React from 'react';
import { Dialog, Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { styles } from './style';
import { Image } from 'expo-image';

interface InviteDialogProps {
    inviteDialog: boolean;
    setInviteDialog: (value: boolean) => void;
}

export const InviteDialog: React.FC<InviteDialogProps> = observer(({ inviteDialog = false, setInviteDialog = () => { } }) => {
    useAppearance(); // for Dark Mode

    const { navio, t } = useServices();

    return (
        <Dialog
            visible={inviteDialog}
            onDismiss={() => setInviteDialog(false)}
            overlayBackgroundColor='#000000CC'
        >
            <View gap-20>
                <View gap-20 center style={styles.upgradeCards}>
                    <Text style={styles.inviteText}>Lade Freunde ein</Text>
                    <View row gap-10 centerV marginT-20>
                        <TouchableOpacity>
                            <Image
                                source={require('../../../assets/images/share-icons/Share-1.png')}
                                style={{ height: 42, width: 42 }}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Image
                                source={require('../../../assets/images/share-icons/Share-2.png')}
                                style={{ height: 42, width: 42 }}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Image
                                source={require('../../../assets/images/share-icons/Share-3.png')}
                                style={{ height: 42, width: 42 }}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Dialog>
    );
}
);
