import React, { useState } from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { appColors } from '@app/constants/colors';
import { TextInput } from 'react-native-gesture-handler';
import { BottomTab } from '@app/screens/home/bottomTab';
import { useStores } from '@app/stores';
import { styles } from './style';
import { FlashList } from '@shopify/flash-list';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

/* ---------------- Navigation Type ---------------- */
type HelpNavigationProp = StackNavigationProp<RootStackParamList, 'Help'>;

// Render Questions list
const ListItem = ({ item, handleFaqClick }: { item: any; handleFaqClick: any }) => {
    useAppearance();

    return (
        <TouchableOpacity onPress={() => { handleFaqClick(item) }}>
            <View style={styles.pushNotficationsCard}>
                <Text style={styles.pushNotificationsNameText}>{item?.name}</Text>
            </View>
        </TouchableOpacity>
    );
};

export const Help: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<HelpNavigationProp>();
    const { auth, ui } = useStores();

    // State
    const [notfications, setNotifications] = useState([{
        name: 'Question 1',
    },
    {
        name: 'Question 2',
    },
    {
        name: 'Question 3',
    },
    {
        name: 'Question 4',
    },
    {
        name: 'Question 5',
    },
    {
        name: 'Question 6',
    },
    {
        name: 'Question 7',
    },
    {
        name: 'Question 8',
    },
    {
        name: 'Question 9',
    }]);
    const [searchText, setSearchtext] = useState('');

    // Field Change Handler
    const handleSearch = async (text: string) => {
        setSearchtext(text);
    }

    // Navigation Handlers
    const handleBackClick = () => {
        navigation.navigate('Settings');
    }

    const handleFaqClick = (question: any) => {
        navigation.navigate('Faq', { name: question?.name || '' });
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={'#fff'} />
            <View left marginB-20>
                <TouchableOpacity onPress={() => { handleBackClick() }}>
                    <Ionicons name="chevron-back" size={21} color={appColors.primary} />
                </TouchableOpacity>
            </View>

            <View centerH marginB-10>
                <Text style={styles.pushNotficationsheader}>Hilfe</Text>
            </View>

            <View flexG-7 marginT-10 paddingT-20 style={{ borderTopWidth: 2, borderTopColor: appColors.lightGray }}>
                <View style={[styles.searchBoxWrp]}>
                    <View style={[styles.searchBox]}>
                        <Image
                            style={[styles.searchBoxIcon]}
                            source={require('../../../assets/images/search.png')}
                            contentFit="contain"
                            contentPosition={'center'}
                        />
                        <TextInput
                            placeholder={'Search'}
                            value={searchText}
                            onChangeText={(value) => handleSearch(value)}
                            placeholderTextColor={appColors.black}
                            style={[styles.SearchInput]}
                            selectionColor={appColors.black}
                        />
                    </View>
                </View>
                <FlashList
                    contentInsetAdjustmentBehavior="always"
                    data={notfications}
                    renderItem={({ item }) => (<ListItem item={item} handleFaqClick={handleFaqClick} />)}
                    estimatedItemSize={300}
                    showsVerticalScrollIndicator={false}
                // ListEmptyComponent={
                //   <View style={[styles.ListEmpty]}>
                //     <Text>No Data...</Text>
                //   </View>
                // }
                />
            </View>

            <View style={styles.helpBottomCard}>
                <Text style={styles.helpBottomCardText}>Antwort nicht gefunden? Kontaktiere den Support</Text>
            </View>

            <View flex bottom>
                <BottomTab />
            </View>
        </SafeAreaView>
    );
});