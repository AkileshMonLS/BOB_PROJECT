import React, { useState } from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { appColors } from '@app/constants/colors';
import { Image } from 'expo-image';
import { BottomTab } from '@app/screens/home/bottomTab';
import { SelectCountry } from 'react-native-element-dropdown';
import { useStores } from '@app/stores';
import { styles } from './style';
import { TwentyFourHoursDialog } from './24-hours-Dialog-Box';
import { UpgradeDialog } from './upgradeDialog';
import { InviteDialog } from './inviteDialog';
import { FeedBackDialog } from './feedbackDialog';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

/* ---------------- Navigation Type ---------------- */
type SettingsNavigationProp = StackNavigationProp<RootStackParamList, 'Settings'>;

export const Settings: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<SettingsNavigationProp>();
    const { auth, ui } = useStores();
    const selectedLanguage = useAppearance().lang;

    //Language State
    const [language, setLanguage] = useState(selectedLanguage);

    // Dialog States
    const [twentyFourHoursDialog, setTwentyFourHoursDialog] = useState(false);
    const [upgradeDialog, setUpgradeDialog] = useState(false);
    const [inviteDialog, setInviteDialog] = useState(false);
    const [feedBackDialog, setFeedBackDialog] = useState(false);

    // Languages
    const languages = [
        { label: 'English', value: 'en', image: require('../../../assets/images/english.png') },
        { label: 'German', value: 'de', image: require('../../../assets/images/german.png') },
    ];

    /* ---------------- Navigation Handlers ---------------- */
    const handleBackClick = () => {
        navigation.navigate('ExternalViewProfileWorker');
    };

    const handleEditIconClick = () => {
        navigation.navigate('EditProfile');
    };

    const handlePushNotificationsClick = () => {
        navigation.navigate('PushNotifications');
    };

    const handleHelpClick = () => {
        navigation.navigate('Help');
    };

    const KategorienAuswahlenClick = () => {
        navigation.navigate('SelectFiveCategory');
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={'#fff'} />
            <View left marginB-20>
                <TouchableOpacity onPress={() => { handleBackClick() }}>
                    <Ionicons name="chevron-back" size={21} color={appColors.primary} />
                </TouchableOpacity>
            </View>
            <View centerH marginB-20>
                <View style={{ borderWidth: 1, borderColor: appColors.primary }}>
                    <Image
                        source={require('../../../assets/images/profileBG.png')}
                        style={styles.profileImage}
                    />
                </View>
            </View>

            <View centerH marginB-10>
                <Text style={{ fontSize: 16, fontWeight: '500', lineHeight: 24, color: appColors.black }}>Max Mustermann</Text>
            </View>

            <View left centerH marginB-10>
                <TouchableOpacity onPress={() => { handleEditIconClick() }}>
                    <MaterialIcons name="edit" size={24} color={appColors.secondary} style={{ backgroundColor: appColors.primary, padding: 5, borderRadius: 50 }} />
                </TouchableOpacity>
            </View>

            <View marginT-10 style={{ borderTopWidth: 2, borderTopColor: appColors.lightGray }}>
                <View marginT-10 row spread style={{ borderWidth: 1, borderColor: appColors.black, borderRadius: 50 }}>
                    <View flex left padding-20 style={{ borderRightWidth: 1, borderRightColor: appColors.black }}>
                        <TouchableOpacity onPress={() => { KategorienAuswahlenClick() }}>
                            <View row gap-10 centerV>
                                <Image
                                    source={require('../../../assets/images/stepper-icon/step-1.png')}
                                    style={{ height: 15, width: 14, tintColor: appColors.black }}
                                />
                                <Text style={{ fontSize: 10, fontWeight: '400', lineHeight: 20 }}>Kategorien auswählen</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View flex left padding-20>
                        <TouchableOpacity onPress={() => { setTwentyFourHoursDialog(true); }}>
                            <View row gap-10 centerV>
                                <Image
                                    source={require('../../../assets/images/icons/Clock.png')}
                                    style={{ height: 15, width: 15, tintColor: appColors.black }}
                                />
                                <Text style={{ fontSize: 10, fontWeight: '400', lineHeight: 20 }}>24h Service</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                <View marginT-10 row spread style={{ borderWidth: 1, borderColor: appColors.black, borderRadius: 50 }}>
                    <View flex left padding-20 style={{ borderRightWidth: 1, borderRightColor: appColors.black }}>
                        <TouchableOpacity onPress={() => { handlePushNotificationsClick() }}>
                            <View row gap-10 centerV>
                                <Image
                                    source={require('../../../assets/images/icons/Union.png')}
                                    style={{ height: 14, width: 14, tintColor: appColors.black }}
                                />
                                <Text style={{ fontSize: 10, fontWeight: '400', lineHeight: 20 }}>PUSH MITTEILUNGEN</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View flex left padding-20>
                        <TouchableOpacity onPress={() => { setInviteDialog(true) }}>
                            <View row gap-10 centerV>
                                <Image
                                    source={require('../../../assets/images/icons/Share.png')}
                                    style={{ height: 12, width: 11, tintColor: appColors.black }}
                                />
                                <Text style={{ fontSize: 10, fontWeight: '400', lineHeight: 20 }}>FREUNDE EINLADEN</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                <View marginT-10 row spread style={{ borderWidth: 1, borderColor: appColors.black, borderRadius: 50 }}>
                    <View flex left padding-20 style={{ borderRightWidth: 1, borderRightColor: appColors.black }}>
                        <TouchableOpacity onPress={() => { setFeedBackDialog(true) }}>
                            <View row gap-10 centerV>
                                <Image
                                    source={require('../../../assets/images/icons/Vector-22.png')}
                                    style={{ height: 14, width: 14, tintColor: appColors.black }}
                                />
                                <Text style={{ fontSize: 10, fontWeight: '400', lineHeight: 20 }}>DEIN FEEDBACK</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View flex left padding-20>
                        <TouchableOpacity onPress={() => { handleHelpClick() }}>
                            <View row gap-10 centerV>
                                <Image
                                    source={require('../../../assets/images/icons/Question-mark.png')}
                                    style={{ height: 14, width: 14, tintColor: appColors.black }}
                                />
                                <Text style={{ fontSize: 10, fontWeight: '400', lineHeight: 20 }}>HILFE</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                <View marginT-10>
                    <SelectCountry
                        maxHeight={200}
                        itemContainerStyle={styles.dropDownItem}
                        value={language}
                        data={languages}
                        valueField="value"
                        labelField="label"
                        imageField="image"
                        placeholder="Select country"
                        onChange={(e: any) => {
                            const selectedLanguage: 'en' | 'de' | 'es' = e.value;
                            ui.set('language', selectedLanguage)
                            setLanguage(selectedLanguage);
                        }}
                        style={styles.selectCountry}
                    />
                </View>
            </View>

            <View marginT-20 flex bottom>
                <Button label={'Upgraden auf BOB-pro'}
                    onPress={() => { setUpgradeDialog(true) }}
                    labelStyle={{ color: appColors.secondary, fontWeight: '700', fontSize: 16, lineHeight: 20 }}
                    size={Button.sizes.large}
                    avoidMinWidth
                    backgroundColor={appColors.primary}
                />
            </View>

            <View flex bottom>
                <BottomTab />
            </View>

            {/* 24 Hours */}
            <TwentyFourHoursDialog
                twentyFourHoursDialog={twentyFourHoursDialog}
                setTwentyFourHoursDialog={setTwentyFourHoursDialog}
            />

            {/* Upgrade */}
            <UpgradeDialog
                upgradeDialog={upgradeDialog}
                setUpgradeDialog={setUpgradeDialog}
            />

            {/* Invite */}
            <InviteDialog
                inviteDialog={inviteDialog}
                setInviteDialog={setInviteDialog}
            />

            {/* Feedback */}
            <FeedBackDialog
                feedBackDialog={feedBackDialog}
                setFeedBackDialog={setFeedBackDialog}
            />
        </SafeAreaView>
    );
});