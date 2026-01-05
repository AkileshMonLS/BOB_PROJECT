import React, { useEffect, useState } from 'react';
import { ScrollBar, Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { BottomTab } from '../home/bottomTab';
import { Ionicons } from '@expo/vector-icons';
import { appColors } from '@app/constants/colors';
import { Image } from 'expo-image';
import ApiCaller from '@app/services/api/general';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';
import { styles } from './style';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

/* ---------------- Navigation Type ---------------- */
type ProfileNavigationProp = StackNavigationProp<RootStackParamList, 'ExternalViewProfileWorker'>;

/* ---------------- Category Item ---------------- */
const ListItem = ({ item }: { item: any }) => {
    useAppearance();

    return (
        <TouchableOpacity>
            <View
                marginR-5
                style={{
                    borderWidth: 1,
                    borderColor: appColors.primary,
                    borderRadius: 5,
                }}
            >
                <Image
                    style={{ height: 16, width: 15, tintColor: appColors.primary, margin: 2 }}
                    contentFit="cover"
                    source={{ uri: item?.imagePath?.url }}
                />
            </View>
        </TouchableOpacity>
    );
};

/* ---------------- Main Component ---------------- */
export const ExternalViewProfileWorker: React.FC<any> = observer(() => {
    useAppearance();

    const { t } = useServices();
    const navigation = useNavigation<ProfileNavigationProp>();

    const [CategoryList, setCategoryList] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    /* ---------------- API ---------------- */
    const getList = async () => {
        setIsLoading(true);
        try {
            const apiCallerCategory = new ApiCaller('category/getall');
            const response = await apiCallerCategory.getCustomList('', {
                query: '',
                limit: 10000,
                page: 1,
            });
            setCategoryList(response?.categories || []);
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getList();
    }, []);

    /* ---------------- Handlers ---------------- */
    const handleSettingsClick = () => {
        navigation.navigate('Settings');
    };

    /* ---------------- UI ---------------- */
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor="#fff" />

            <FullScreenLoader
                textColor="#000"
                isLoading={isLoading}
                loadingTxt="Loading..."
            />

            {/* Settings */}
            <View right marginB-20>
                <TouchableOpacity onPress={handleSettingsClick}>
                    <Ionicons name="settings-outline" size={21} color={appColors.primary} />
                </TouchableOpacity>
            </View>

            {/* Profile Image */}
            <View centerH marginB-20>
                <View style={{ borderWidth: 1, borderColor: appColors.primary }}>
                    <Image
                        source={require('../../../assets/images/profileBG.png')}
                        style={styles.profileImage}
                    />
                </View>
            </View>

            {/* Profile Info */}
            <View row gap-20 spread marginB-20>
                <View gap-15>
                    <Text style={{ fontSize: 16, fontWeight: '500', lineHeight: 24 }}>
                        Max Mustermann
                    </Text>

                    <Text style={{ fontSize: 12, fontWeight: '500' }}>Kategorien:</Text>

                    <View style={{ height: 30 }}>
                        <ScrollBar>
                            {CategoryList.map((item, index) => (
                                <ListItem key={index} item={item} />
                            ))}
                        </ScrollBar>
                    </View>
                </View>

                <View
                    gap-10
                    paddingL-20
                    style={{ borderLeftWidth: 1, borderLeftColor: appColors.black }}
                >
                    <View row gap-20>
                        <Image
                            source={require('../../../assets/images/profile/Frame.png')}
                            style={{ height: 24, width: 24, tintColor: appColors.black }}
                        />
                        <Text style={{ fontSize: 16, fontWeight: '500' }}>4,7/5</Text>
                    </View>

                    <Text style={{ fontSize: 12 }}>
                        Bewertungen: <Text color={appColors.primary}>28</Text>
                    </Text>

                    <Text style={{ fontSize: 12 }}>
                        Aufträge: <Text color={appColors.primary}>31</Text>
                    </Text>

                    <Text style={{ fontSize: 12 }}>
                        Mitglied seit: <Text color={appColors.primary}>20.09.2016</Text>
                    </Text>
                </View>
            </View>

            {/* Reviews */}
            <View marginT-10 style={{ borderTopWidth: 2, borderTopColor: appColors.lightGray }}>
                <Text marginV-10 center style={{ fontSize: 14, fontWeight: '500' }}>
                    LETZTE AUFTRÄGE UND BEWERTUNGEN
                </Text>

                <View style={styles.listWrp}>
                    <View style={styles.listOverlay}>
                        <View
                            paddingR-10
                            style={[
                                styles.eachListItems,
                                { borderRightWidth: 2, borderRightColor: appColors.lightGray },
                            ]}
                        >
                            <Image
                                source={require('../../../assets/images/profile/Frame.png')}
                                style={{ height: 24, width: 24, tintColor: appColors.secondary }}
                            />
                            <Text style={{ fontSize: 16, fontWeight: '500', color: appColors.secondary }}>
                                5/5
                            </Text>
                        </View>

                        <View paddingH-10 style={styles.eachListItems}>
                            <Text style={styles.listItemText}>
                                Alles hat gepasst, er war pünktlich, freundlich und hat genau das
                                gemacht, was wir erwartet haben.
                            </Text>
                        </View>
                    </View>

                    <View style={styles.listImgBox}>
                        <Image
                            style={styles.listImg}
                            source={require('../../../assets/images/profileBG.png')}
                            contentFit="cover"
                        />
                    </View>
                </View>
            </View>

            {/* Bottom Tab */}
            <View flex bottom>
                <BottomTab />
            </View>
        </SafeAreaView>
    );
});
