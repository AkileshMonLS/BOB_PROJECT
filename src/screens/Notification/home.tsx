import React, { useEffect, useState } from 'react';
import { Dimensions, StatusBar, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabView } from 'react-native-tab-view';
import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { BottomTab } from '../home/bottomTab';
import { MyOrders } from './myOrders';
import { MyJobs } from './myJobs';

export const NotificationHome: React.FC = observer(() => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();

    const { width, height } = Dimensions.get('window'); // Window size

    // State For Tab
    const [index, setIndex] = useState(0);
    const [routes] = useState([
        { key: 'first', title: t.do('my_orders') },
        { key: 'second', title: t.do('my_jobs') },
    ]);

    // UI Methods
    const configureUI = () => {
    };

    // Start
    useEffect(() => {
        configureUI();
    }, []);

    // Dynamic renderScene
    const renderScene = ({ route }: { route: { key: string } }) => {
        switch (route.key) {
            case 'first':
                return <MyOrders />;
            case 'second':
                return <MyJobs />;
            default:
                return null;
        }
    };

    // Window Dimension
    const layout = useWindowDimensions();

    // Tab Bar
    const renderTabBar = (props: any) => {
        const { navigationState, jumpTo } = props;
        return (
            <View row style={{ borderRadius: 50, borderWidth: 1, borderColor: '#55986C', overflow: 'hidden', backgroundColor: appColors.secondary }}>
                {navigationState.routes.map((route: any, i: number) => {
                    const focused = navigationState.index === i;
                    return (
                        <TouchableOpacity
                            key={route.key}
                            onPress={() => jumpTo(route.key)}
                            style={{
                                padding: 5,
                                width: wp(49),
                                borderRadius: 50,
                                overflow: 'visible',
                                backgroundColor: focused ? '#55986C' : '#fff'
                            }}
                        >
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
                            }}>
                                {route.title}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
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
            <BottomTab />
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
    dialogTitle: {
        fontSize: 14,
        fontWeight: '700',
        lineHeight: 22,
        marginBottom: 20
    },
    listWrp: {
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 15,
        borderWidth: 1,
        borderColor: appColors.primary,
        width: wp(27),
        height: hp(10),
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    eachListItems: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5
    },
    listBoxText: {
        color: appColors.primary,
        fontSize: 14,
        fontWeight: '400',
    },
    ListEmpty: {
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Dialog Slider
    sliderBox: {
        borderWidth: 1,
        borderColor: 'transparent',
        paddingBottom: 20,
    },
    rangeSliderTrack: {
        height: 20,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: '#55986C',
    },
    customThumb: {
        width: 25,
        height: 25,
        borderWidth: 4,
        borderRadius: 50,
        backgroundColor: '#333',
        borderColor: appColors.secondary,
        shadowColor: '#e4e4e4',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.5,
        elevation: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Dialog Budget Input
    input: {
        borderBottomColor: appColors.primary,
        borderBottomWidth: 1,
        alignItems: 'center',
        color: appColors.black,
        fontSize: 16,
        textAlign: 'center',
        minWidth: 50,
        height: 20
    },

    // Dialog Person Filter
    PersonCards: {
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 10,
        shadowColor: appColors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
        alignItems: 'center',
        justifyContent: 'center'
    }
});
