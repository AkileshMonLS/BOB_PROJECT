import React, { useEffect, useState } from 'react';
import { Animated, ScrollView, StatusBar, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { TabController, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { NavioScreen } from 'rn-navio';

import { services, useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { hp, wp } from '@app/constants/app-height-width';
import { WorkList } from './list';
import { Map } from './map';


export const HomePage: NavioScreen = observer(() => {
    useAppearance(); // for Dark Mode
    const { t, navio } = useServices();
    const navigation = navio.useN();
    // const {ui} = useStores();

    // State

    // Methods

    // Start
    useEffect(() => {
        configureUI();
    }, []);

    // UI Methods
    const configureUI = () => {
        navigation.setOptions({});
    };

    const FirstRoute = () => (
        // <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center' }} >
        //     <Text>Map</Text>
        // </View>
        <Map />
    );

    const SecondRoute = () => (
        <WorkList />
    );

    const renderScene = SceneMap({
        first: FirstRoute,
        second: SecondRoute,
    });

    const layout = useWindowDimensions();

    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'first', title: t.do('map') },
        { key: 'second', title: t.do('list') },
    ]);

    const renderTabBar = (props: any) => {
        return (
            <TabBar  {...props}
                indicatorStyle={{ display: 'none' }}
                indicatorContainerStyle={{ backgroundColor: '#fff' }}
                style={{
                    borderRadius: 50,
                    borderWidth: 1,
                    borderColor: '#55986C',
                    overflow: 'hidden',
                    shadowColor: 'transparent',                   
                }}
                renderTabBarItem={(props) => {
                    const { route, onPress, navigationState } = props;                    
                    // Determine if the tab is focused
                    const focused = navigationState.index === navigationState.routes.findIndex(r => r.key === route.key);
                    return <TouchableOpacity
                        style={{
                            padding: 5,
                            width: wp(49),
                            borderRadius: 50,
                            overflow: 'visible',
                            backgroundColor: focused ? '#55986C' : '#fff'
                        }} onPress={onPress}>
                        <Text style={{
                            color: focused ? '#FFF' : '#55986C',
                            fontSize: hp(1.5),
                            lineHeight: 25,
                            paddingTop: 5,
                            paddingBottom: 5,
                            width: wp(43.7),
                            fontWeight: '700',
                            textAlign: 'center',
                            textTransform: 'uppercase',
                        }}>{route.title}</Text>
                    </TouchableOpacity>
                }}
            />
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={'#fff'} />
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                renderTabBar={renderTabBar}
            />

        </SafeAreaView>
    );
});


const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: wp(100),
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 16,
    },
    mapFlex: {
        margin: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },

    tabStyle: {
        borderWidth: 0,
        borderColor: 'transparent',
    },
    activeTabStyle: {
        backgroundColor: '#55986C',
        borderRadius: 25,
    },
    tabTextStyle: {
        color: '#55986C',
        fontWeight: 'bold',
    },
    activeTabTextStyle: {
        color: 'white',
    },
});
