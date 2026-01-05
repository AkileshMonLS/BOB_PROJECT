import React, { useState } from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { appColors } from '@app/constants/colors';
import { BottomTab } from '@app/screens/home/bottomTab';
import { styles } from './style';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';
import { FlashList } from '@shopify/flash-list';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

/* ---------------- Navigation Type ---------------- */
type PushNotificationsNavigationProp = StackNavigationProp<RootStackParamList, 'PushNotifications'>;

// Render Notifications list
const ListItem = ({ item }: { item: any; }) => {
    useAppearance();
    return (
        <View style={styles.pushNotficationsCard}>
            <View row gap-20 centerV spread>
                <View>
                    <Text style={styles.pushNotificationsNameText}>{item?.name}</Text>
                </View>
                <View row centerV gap-20>
                    <View>
                        <TouchableOpacity>
                            <Text style={styles.pushNotificationsSuccessText}>An</Text>
                        </TouchableOpacity>
                    </View>
                    <View>
                        <TouchableOpacity>
                            <Text style={styles.pushNotificationsGreyText}>Aus</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

export const PushNotifications: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<PushNotificationsNavigationProp>();

    // State
    const [notfications, setNotifications] = useState([{
        name: 'Neuer Auftrag',
    },
    {
        name: 'Neue Nachricht',
    },
    {
        name: 'Auftrag gewonnen',
    }])
    const [isLoading, setIsLoading] = useState(false);

    // Navigation Handler
    const handleBackClick = () => {
        navigation.goBack();
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={'#fff'} />
            <FullScreenLoader textColor={'#000'} isLoading={isLoading} loadingTxt='Loading...' />
            <View row gap-10 spread marginB-20>
                <View>
                    <Button label={'ZURüCK'}
                        onPress={() => { handleBackClick() }}
                        labelStyle={{ color: appColors.deepGrey, fontWeight: '500', fontSize: 16, lineHeight: 24 }}
                        size={Button.sizes.small}
                        avoidMinWidth
                        backgroundColor={'none'}
                    />
                </View>
                <View>
                    <Button label={'SPEICHERN'}
                        labelStyle={{ color: appColors.deepGrey, fontWeight: '500', fontSize: 16, lineHeight: 24 }}
                        size={Button.sizes.small}
                        avoidMinWidth
                        backgroundColor={'none'}
                    />
                </View>
            </View>

            <View centerH marginB-20>
                <Text style={styles.pushNotficationsheader}>Push Mitteilungen</Text>
            </View>

            <View flexG-10>
                <FlashList
                    contentInsetAdjustmentBehavior="always"
                    data={notfications}
                    renderItem={({ item }) => (<ListItem item={item} />)}
                    estimatedItemSize={300}
                    showsVerticalScrollIndicator={false}
                // ListEmptyComponent={
                //   <View style={[styles.ListEmpty]}>
                //     <Text>No Data...</Text>
                //   </View>
                // }
                />
            </View>

            <View flex bottom>
                <BottomTab />
            </View>
        </SafeAreaView>
    );
});