import React, { useState } from 'react';
import { Button, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { hp, wp } from '@app/constants/app-height-width';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { appColors } from '@app/constants/colors';
import { Image } from 'expo-image';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { BottomTab } from '@app/screens/home/bottomTab';
import { useStores } from '@app/stores';
import { CategoryList } from '../create-new-work/category-list';
import { styles } from './style';

export const SelectFiveCategory: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { navio, t } = useServices();
    const navigation = navio.useN();
    const { auth, ui } = useStores();

    // State
    const [categoryId, setCategoryId] = useState([]);

    // Navigation Handler
    const handleBackClick = () => {
        navio.push('Settings');
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={'#fff'} />
            <View left marginB-20>
                <TouchableOpacity onPress={() => { handleBackClick() }}>
                    <Ionicons name="chevron-back" size={21} color={appColors.primary} />
                </TouchableOpacity>
            </View>

            <View>
                <Text style={{ fontSize: 20, fontWeight: '500', lineHeight: 28, color: appColors.black }}>
                    Wähle bis zu 5 Kategorien
                </Text>
            </View>

            <View flexG-5>
                <CategoryList
                    setCategoryId={setCategoryId}
                    categoryId={categoryId} />
            </View>
            <View marginT-20 bottom>
                <Button label={'SPEICHERN'}
                    labelStyle={{ color: appColors.secondary, fontWeight: 700, fontSize: 16, lineHeight: 20 }}
                    size={Button.sizes.large}
                    avoidMinWidth
                    backgroundColor={appColors.primary}
                />
            </View>

            <View flex bottom>
                <BottomTab />
            </View>
        </SafeAreaView>
    );
});