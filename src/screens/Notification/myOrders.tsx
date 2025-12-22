import React, { useEffect, useMemo } from 'react';
import { Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { randomStr } from '@app/utils/help';
import { FlashList } from '@shopify/flash-list';
import { Image } from 'expo-image';
import { StatusBar, TouchableOpacity } from 'react-native';
import { appColors } from '@app/constants/colors';
import { styles } from './style';
import { Ionicons } from '@expo/vector-icons';

export const MyOrders: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { navio, t } = useServices();
    const navigation = navio.useN();

    // State

    const DATA: any[] = useMemo(
        () =>
            Array.from({ length: 10 }).map((v, ndx) => ({
                key: `${ndx}`,
                title: `Item ${ndx}`,
                image: `https://picsum.photos/200?image=${ndx + 1}`,
                description: randomStr(300),
                pics: [
                    `https://picsum.photos/200?image=${ndx * 69}`,
                    `https://picsum.photos/200?image=${ndx * 99}`,
                ],
            })),
        [],
    );

    // UI Methods
    const configureUI = () => {
        navigation.setOptions({});
    };

    // Methods

    // Start
    useEffect(() => {
        configureUI();
    }, []);


    return (
        <View flex bg-bgColor>
            <StatusBar backgroundColor={'#fff'} />

            <View>
                <Text center marginB-10 style={styles.header}>
                    Aktuell
                </Text>
            </View>

            <FlashList
                contentInsetAdjustmentBehavior="always"
                data={DATA}
                renderItem={({ item }) => <ListItem item={item} />}
                estimatedItemSize={300}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
});

const ListItem = ({ item }: { item: any }) => {
    useAppearance();

    return (
        <View style={[styles.listWrp]}>
            <View row spread centerV padding-10 style={{ backgroundColor: appColors.primary }}>
                <View row centerV gap-2>
                    <Image
                        style={{ height: 16, width: 16, tintColor: appColors.secondary }}
                        contentFit="cover"
                        source={require('../../../assets/images/icons/Paw.png')} />
                </View>
                <View row centerV gap-2>
                    <Image
                        style={{ height: 14, width: 14, tintColor: appColors.secondary }}
                        contentFit="cover"
                        source={require('../../../assets/images/icons/Calendar.png')} />
                    <Text style={[styles.listItemText]}>Heute</Text>
                </View>
                <View row centerV gap-2>
                    <Image
                        style={{ height: 14, width: 14, tintColor: appColors.secondary }}
                        contentFit="cover"
                        source={require('../../../assets/images/icons/Clock.png')} />
                    <Text style={[styles.listItemText]}>09:30</Text>
                </View>
                <View row centerV gap-2>
                    <Text style={[styles.listItemText]}>200€</Text>
                </View>
                <View row centerV gap-2>
                    <Image
                        style={{ height: 14, width: 14, tintColor: appColors.secondary }}
                        contentFit="cover"
                        source={require('../../../assets/images/icons/man.png')} />
                    <Text style={[styles.listItemText]}>1</Text>
                </View>
            </View>
            <View row centerV gap-10 paddingR-10 spread>
                <View style={[styles.listImgBox]}>
                    <Image
                        style={[styles.listImg]}
                        source={require('../../../assets/images/profileBG.png')}
                        contentFit="cover"
                        contentPosition={'center'}
                    />
                </View>
                <View>
                    <Text style={[styles.listBoxText, { maxWidth: '75%' }]}>
                        Neues Waschbecken muss installiert und angeschlossen werden.
                    </Text>
                </View>
                <View>
                    <TouchableOpacity>
                        <Ionicons name="notifications-outline" size={26} color={appColors.primary} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};
