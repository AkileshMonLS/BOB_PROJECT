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
        <WorkList/>
    );

    const SecondRoute = () => (
        <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
    );

    const renderScene = SceneMap({
        first: FirstRoute,
        second: SecondRoute,
    });

    const layout = useWindowDimensions();

    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'first', title: 'First' },
        { key: 'second', title: 'Second' },
    ]);

    const renderTabBar = (props: any) => {
        return (
            <TabBar  {...props}
                indicatorStyle={{ display: 'none' }}
                indicatorContainerStyle={{backgroundColor: 'green', borderRadius: 25}}
                style={{borderWidth: 5, borderColor: 'green', borderRadius: 25}}
                renderTabBarItem={(props) => {
                    const { route, onPress, navigationState } = props;

                    // Determine if the tab is focused
                    const focused = navigationState.index === navigationState.routes.findIndex(r => r.key === route.key);
                    return <TouchableOpacity
                        style={{
                            padding: 20,
                            width: wp(50),
                            borderRadius: 25,
                            backgroundColor: focused ? 'green' : '#fff'
                        }} onPress={onPress}>
                        <Text style={{ color: focused ? 'blue' : 'black' }}>{route.title}</Text>
                    </TouchableOpacity>
                }}
            />
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={'#fff'} />
            {/* <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                renderTabBar={renderTabBar}
            /> */}
            <Text>HOME </Text>
        </SafeAreaView>
    );
});


const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    mapFlex: {
        margin: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabsContainer: {
        height: 33,
        width: '100%',
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#55986C',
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
