import { useAppearance } from '@app/utils/hooks';
import { Image } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Text, View } from 'react-native-ui-lib';
import { StatusBar } from 'expo-status-bar';

export const SplashScreen: React.FC = () => {
    useAppearance();
    return (
        <SafeAreaView style={{ flex: 2, height: 1, width: 200,  flexDirection: 'column', alignItems: 'flex-end', backgroundColor: 'green' }} >
            <StatusBar translucent/>
                <Image
                    source={require('../../assets/images/app-icon.png')}
                    onLoadStart={() => console.log('yes')}
                    onLoadEnd={() => console.log('d')}
                    style={{ height: 100, width: 100 }}
                />

                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
                <Text>asdsdd...</Text>
        </SafeAreaView>
    );
};
