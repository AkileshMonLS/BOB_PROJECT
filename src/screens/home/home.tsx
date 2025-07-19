import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, StatusBar, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Button, Dialog, Incubator, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { NavioScreen } from 'rn-navio';
import { services, useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { hp, wp } from '@app/constants/app-height-width';
import { WorkList } from './list';
import { Map } from './map';
import ApiCaller from '@app/services/api/general';
import MapView from 'react-native-maps';
import * as Location from 'expo-location';
import Toast from 'react-native-toast-message';
import { Image } from 'expo-image';
import { FlashList } from '@shopify/flash-list';
import { appColors } from '@app/constants/colors';
import { TextInput } from 'react-native-gesture-handler';
import { FontAwesome, FontAwesome6 } from '@expo/vector-icons';
import { BottomTab } from './bottomTab';

// Render category list For Filter
const ListItem = ({ item }: { item: any }) => {
    useAppearance();
    return (
        <TouchableOpacity>
            <View style={styles.listWrp}>
                <View style={styles.eachListItems}>
                    <Image
                        style={{
                            height: 20,
                            width: 20,
                            tintColor: appColors.primary
                        }}
                        contentFit="cover"
                        source={{ uri: item?.imagePath?.url }}
                    />
                    <Text style={styles.listBoxText}>
                        {item?.categoryName}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export const HomePage: NavioScreen = observer(() => {
    useAppearance(); // for Dark Mode

    const { t, navio } = useServices();
    const navigation = navio.useN();

    const { width, height } = Dimensions.get('window'); // Window size

    // Map
    const mapRef = useRef<MapView>(null);

    // State For Map and List
    const [CategoryList, setCategoryList] = useState([]);
    const [WorksPostedList, setWorksPostedList] = useState([]);
    const [distance, setDistance] = useState(18);
    const [isLoading, setIsLoading] = useState(false);
    const [location, setLocation] = useState({ latitude: 50.1109, longitude: 8.6821 })
    const [searchText, setSearchText] = useState('');

    // State For Filter
    const [filterDialog, setFilterDialog] = useState(false);
    const [dialogBudgetMinFilter, setDialogBudgetMinFilter] = useState(25);
    const [dialogBudgetMaxFilter, setDialogBudgetMaxFilter] = useState(75);
    const [dialogPersonFilter, setDialogPersonFilter] = useState(1);

    // State For Tab
    const [index, setIndex] = useState(0);
    const [routes] = useState([
        { key: 'first', title: t.do('map') },
        { key: 'second', title: t.do('list') },
    ]);

    // Methods

    // Dialog Handle Person Change Increase and Decrease
    const counterIncrease = () => {
        setDialogPersonFilter((prev: number) => prev + 1);
    };

    const counterDecrease = () => {
        setDialogPersonFilter((prev: number) => Math.max(prev - 1, 1));
    };

    // Get Current Location
    const getCurrentLocation = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                console.log('Location permission denied');
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            let { latitude, longitude } = location.coords;

            if (latitude && longitude) {
                let newRegion: any = {
                    latitude,
                    longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                };

                setLocation({ latitude, longitude });

                setTimeout(() => {
                    if (mapRef.current) {
                        mapRef.current.animateToRegion(newRegion, 500); // Animate map to current location
                    }
                }, 500); // Delay of 500ms
            } else {
                console.log("Invalid location coordinates");
            }
        } catch (error) {
            console.log('Error getting current location:', error);
        }
    };

    // Search Location
    const handleSearch = async (text: string) => {
        setSearchText(text);
        if (text === "") {
            await getCurrentLocation();
        }

        let apiKey = "AIzaSyDNr4joB_j09NgQHwJZzAITvOCeop8OA30";
        let url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${text}&key=${apiKey}`;

        try {
            let response = await fetch(url);
            let data = await response.json();
            if (data.results && data.results.length > 0) {
                let place = data.results[0]; // Taking the first result
                setLocation({
                    latitude: place.geometry.location.lat,
                    longitude: place.geometry.location.lng,
                });
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'Something went wrong!',
                    text2: 'No Locations Found...',
                    position: 'top',
                    visibilityTime: 5000,
                });
            }
        } catch (error) {
            console.error(error);
            alert('Error fetching search results');
        }
    };

    /**
 * Get the nearby work list
 */
    const getList = () => {
        setIsLoading(true);

        try {
            let apiCallerCategory = new ApiCaller('category/getall');
            apiCallerCategory.getCustomList('', { query: '', limit: 10000, page: 1 }).then((response) => {
                let data = response?.categories;
                setCategoryList(data);
            })

            let apiCallerNearMeMap = new ApiCaller('work/search/nearmemap');
            apiCallerNearMeMap.getCustomList('', { limit: 10000, page: 1, query: `latitude=${location.latitude}&longitude=${location.longitude}&maxDistance=${100}` }).then((response) => {
                let data = response;
                console.log(response);
                setWorksPostedList(data);
            })

        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    }

    // UI Methods
    const configureUI = () => {
        navigation.setOptions({});
    };

    // Start
    useEffect(() => {
        configureUI();
        getCurrentLocation();
        getList()
    }, []);

    // Components
    const FirstRoute = () => (
        <Map mapRef={mapRef} location={location} distance={distance} setDistance={setDistance} searchText={searchText} handleSearch={handleSearch} filterDialog={filterDialog} setFilterDialog={setFilterDialog} />
    );

    const SecondRoute = () => (
        <WorkList location={location} distance={distance} setDistance={setDistance} searchText={searchText} handleSearch={handleSearch} filterDialog={filterDialog} setFilterDialog={setFilterDialog} />
    );

    const renderScene = SceneMap({
        first: FirstRoute,
        second: SecondRoute,
    });

    // Window Dimension
    const layout = useWindowDimensions();

    // Render Tabs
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
            <BottomTab />

            {/* Filter Dialog */}
            <Dialog
                visible={filterDialog}
                onDismiss={() => setFilterDialog(false)}
                overlayBackgroundColor="#FFFFFF"
                containerStyle={{ height: height }}
            >
                <Text style={styles.dialogTitle}>Kategorien filtern</Text>

                <View style={{ height: 200, width: '100%' }}>
                    <FlashList
                        contentInsetAdjustmentBehavior="always"
                        data={CategoryList}
                        renderItem={({ item }) => (<ListItem item={item} />)}
                        estimatedItemSize={300}
                        numColumns={3} // Set number of columns to 3
                    // extraData={categoryId}// Pass the categoryId here to trigger a re-render
                    // ListEmptyComponent={
                    //   <View style={[styles.ListEmpty]}>
                    //     <Text>No Data...</Text>
                    //   </View>
                    // }
                    />
                </View>

                <Text style={styles.dialogTitle}>Budget filtern</Text>

                <View gap-20 row marginB-20 >
                    <View>
                        <TextInput
                            style={styles.input}
                            keyboardType="numeric"
                            value={dialogBudgetMinFilter.toString()}
                            onChangeText={(value) => { setDialogBudgetMinFilter(Number(value)) }}
                            selectionColor={appColors.primary}
                        />
                    </View>
                    <View>
                        <Text style={{ height: 20 }}>bis</Text>
                    </View>
                    <View>
                        <TextInput
                            style={styles.input}
                            keyboardType="numeric"
                            value={dialogBudgetMaxFilter.toString()}
                            onChangeText={(value) => { setDialogBudgetMaxFilter(Number(value)) }}
                            selectionColor={appColors.primary}
                        />
                    </View>
                </View>
                <View marginB-20>
                    <Incubator.Slider
                        minimumValue={0}
                        maximumValue={100000}
                        enableThumbShadow
                        useRange // Enables dual thumbs for range
                        step={1}
                        trackStyle={styles.rangeSliderTrack}
                        minimumTrackTintColor={appColors.primary}
                        maximumTrackTintColor={appColors.secondary}
                        thumbTintColor={appColors.primary}
                        thumbStyle={styles.customThumb}
                        onRangeChange={value => {
                            setDialogBudgetMaxFilter(Number(value.max)); // Update max value
                            setDialogBudgetMinFilter(Number(value.min)); // Update min value
                        }}
                    />
                </View>

                <Text style={styles.dialogTitle}>Personen filtern</Text>

                <View row gap-20 marginB-30 >
                    <View style={styles.PersonCards}>
                        <TouchableOpacity onPress={() => { counterDecrease() }}>
                            <FontAwesome name="minus" size={17} color={appColors.lightGray} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.PersonCards}>
                        <View flex row gap-20>
                            <FontAwesome6 name="person" size={17} color={appColors.lightGray} />
                            <Text style={{ color: appColors.lightGray }}>{dialogPersonFilter}</Text>
                        </View>
                    </View>

                    <View style={styles.PersonCards}>
                        <TouchableOpacity onPress={() => { counterIncrease() }}>
                            <FontAwesome name="plus" size={17} color={appColors.lightGray} />
                        </TouchableOpacity>
                    </View>
                </View>

                <View centerH>
                    <Button label={'Filter löschen'}
                        labelStyle={{ color: appColors.secondary, fontWeight: 700, fontSize: 16, lineHeight: 20 }}
                        size={Button.sizes.large}
                        avoidMinWidth
                        backgroundColor={appColors.errorTxt}
                    />
                </View>
            </Dialog>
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
