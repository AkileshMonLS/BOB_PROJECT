import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useAppearance } from '@app/utils/hooks';
import { useServices } from '@app/services';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { appColors } from '@app/constants/colors';
import { BottomTab } from '@app/screens/home/bottomTab';
import { styles } from './style';
import { RouteProp, useRoute } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@app/types/navigation';

/* ---------------- Navigation Type ---------------- */
type FaqNavigationProp = StackNavigationProp<RootStackParamList, 'Faq'>;

type FaqRouteParams = {
    name: string;
};

export const Faq: React.FC<any> = observer(({ }) => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<FaqNavigationProp>();

    // Get Params Values
    const route = useRoute<RouteProp<{ Faq: FaqRouteParams }, 'Faq'>>();
    const { name } = route.params;

    // Navigation Handlers
    const handleBackClick = () => {
        navigation.goBack();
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
                <Text style={styles.pushNotficationsheader}>FAQ</Text>
            </View>

            <View marginT-10 paddingT-40 style={{ borderTopWidth: 2, borderTopColor: appColors.lightGray }}>
                <View style={styles.pushNotficationsCard}>
                    <Text style={styles.pushNotificationsNameText}>{name}</Text>
                </View>

                <View style={styles.FaqNotficationsCard}>
                    <Text style={styles.faqCardHead}>Lorem Ipsum</Text>
                    <Text style={styles.faqCardSub}>is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum</Text>
                </View>
            </View>

            <View flex bottom>
                <BottomTab />
            </View>
        </SafeAreaView>
    );
});