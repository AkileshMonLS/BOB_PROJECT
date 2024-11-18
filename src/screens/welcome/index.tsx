import React, { useEffect } from 'react';
import { Image } from 'react-native';
import { Button, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { NavioScreen } from 'rn-navio';

import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { styles } from './style';
import { SafeAreaView } from 'react-native-safe-area-context';
import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';



export const Welcome: NavioScreen = observer(() => {
    useAppearance(); // for Dark Mode
    const { t, navio } = useServices();
    const navigation = navio.useN();


    // Start
    useEffect(() => {
        configureUI();
    }, []);

    // UI Methods
    const configureUI = () => {
        navigation.setOptions({});
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.logoWrapper}>
                <Image
                    source={require('../../../assets/images/app-icon.png')}
                    style={{
                        width: wp(60)
                    }}
                    resizeMode='center'
                />
            </View>
            <View style={styles.buttonWrap}>
                <Button label={t.do('login')}
                    onPress={() => navio.push('AuthLogin', { type: 'push' })}
                    labelStyle={{ color: appColors.primary, fontWeight: 600, fontSize:wp(4), lineHeight:wp(4) }}
                    size={Button.sizes.large}
                    avoidMinWidth
                    style={{ width: wp(70), height: hp(5) }}
                    backgroundColor={appColors.secondary}
                />

                <Button label={t.do('register')}
                    onPress={() => navio.push('AuthRegister', { type: 'push' })}
                    size={Button.sizes.large}
                    labelStyle={{ color: appColors.secondary, fontSize:wp(4), lineHeight:wp(4) }}
                    avoidMinWidth
                    style={{ width: wp(70), height: hp(5), borderWidth: 1, borderColor: appColors.secondary }}
                    backgroundColor={appColors.primary}
                />

                <Button label={t.do('continue_as_guest')}
                    size={Button.sizes.large}
                    onPress={() => navio.push('CreateNewWork')}
                    avoidMinWidth
                    link
                    labelStyle={{ color: appColors.secondary, fontWeight: 600, fontSize:wp(3.5), lineHeight:wp(4) }}
                    linkColor={appColors.secondary}
                    style={{ width: wp(70) }}
                    backgroundColor={appColors.secondary} />


            </View>
        </SafeAreaView>
    );
});
