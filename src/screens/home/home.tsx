import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Dimensions, StatusBar, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Button, Dialog, Incubator, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { services, useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabView } from 'react-native-tab-view';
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
import { RootStackParamList } from '@app/types/navigation';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';

type HomePageScreenNavigationProp = StackNavigationProp<RootStackParamList, 'HomePage'>;

// Render category list For Filter
const ListItem = ({ item, handleSelectId, categoryId }: { item: any; handleSelectId: any; categoryId: any }) => {
    useAppearance();
    return (
        <TouchableOpacity onPress={() => { handleSelectId(item?._id) }}>
            <View style={categoryId.includes(item?._id) ? styles.SelectedListWrp : styles.listWrp}>
                <View style={styles.eachListItems}>
                    <Image
                        style={{
                            height: 20,
                            width: 20,
                            tintColor: categoryId.includes(item?._id) ? appColors.secondary : appColors.primary
                        }}
                        contentFit="cover"
                        source={{ uri: item?.imagePath?.url }}
                    />
                    <Text style={categoryId.includes(item?._id) ? styles.SelectedListBoxText : styles.listBoxText}>
                        {item?.categoryName}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

// Function to calculate the distance between two points using the Haversine formula
const getDistance = (lat1: any, lon1: any, lat2: any, lon2: any) => {
    const earthRadius = 6371; // Radius of the earth in kilometers
    const dLat = degToRad(lat2 - lat1);
    const dLon = degToRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(degToRad(lat1)) *
        Math.cos(degToRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = earthRadius * c; // Distance in kilometers
    return distance;
};

// Function to convert degrees to radians
const degToRad = (deg: any) => deg * (Math.PI / 180);

export const HomePage: React.FC = observer(() => {
    useAppearance(); // for Dark Mode

    const { t } = useServices();
    const navigation = useNavigation<HomePageScreenNavigationProp>();

    const { width, height } = Dimensions.get('window'); // Window size

    // Map
    const mapRef = useRef<MapView>(null);

    // State For Map and List
    const [CategoryList, setCategoryList] = useState([]);
    const [WorksPostedList, setWorksPostedList] = useState([]);
    const [markersWorksWithinRadius, setMarkersWorksWithinRadius] = useState([]);
    const [distance, setDistance] = useState(18);
    const [isLoading, setIsLoading] = useState(false);
    const [location, setLocation] = useState({ latitude: 50.1109, longitude: 8.6821 });
    const [searchText, setSearchText] = useState('');

    // State For Filter
    const [categoryId, setCategoryId] = useState<string[]>([]);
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

    // Dialog Handle Person Change Increase and Decrease
    const counterIncrease = () => setDialogPersonFilter(prev => prev + 1);
    const counterDecrease = () => setDialogPersonFilter(prev => Math.max(prev - 1, 1));

    // Get Current Location
    const getCurrentLocation = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                console.log('Location permission denied');
                return;
            }
            let loc = await Location.getCurrentPositionAsync({});
            let { latitude, longitude } = loc.coords;

            if (latitude && longitude) {
                let newRegion = { latitude, longitude, latitudeDelta: 0.0922, longitudeDelta: 0.0421 };
                setLocation({ latitude, longitude });

                setTimeout(() => { if (mapRef.current) mapRef.current.animateToRegion(newRegion, 500); }, 500);
            } else {
                console.log("Invalid location coordinates");
            }
        } catch (error) {
            console.log('Error getting current location:', error);
        }
    };

    // Search Location
    const handleSearch = async () => {
        if (searchText === '') return getCurrentLocation();

        let apiKey = "AIzaSyDNr4joB_j09NgQHwJZzAITvOCeop8OA30";
        let url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${searchText}&key=${apiKey}`;

        try {
            setIsLoading(true);
            let response = await fetch(url);
            let data = await response.json();
            if (data.results?.length) {
                let place = data.results[0];
                let latitude = place.geometry.location.lat;
                let longitude = place.geometry.location.lng;

                setLocation({ latitude, longitude });
                setSearchText('');
                let newRegion = { latitude, longitude, latitudeDelta: 0.0922, longitudeDelta: 0.0421 };
                setTimeout(() => { if (mapRef.current) mapRef.current.animateToRegion(newRegion, 500); }, 200);
            } else {
                Toast.show({ type: 'error', text1: 'No Locations Found...', position: 'top', visibilityTime: 5000 });
            }
        } catch (error) {
            console.error(error);
            alert('Error fetching search results');
        } finally {
            setIsLoading(false);
        }
    };

    // Get the nearby work list
    const getList = () => {
        try {
            let apiCallerCategory = new ApiCaller('category/getall');
            apiCallerCategory.getCustomList('', { query: '', limit: 10000, page: 1 }).then(res => setCategoryList(res?.categories));

            let apiCallerNearMeMap = new ApiCaller('work/all');
            apiCallerNearMeMap.getCustomList('', { query: '', limit: 10000, page: 1 }).then(res => setWorksPostedList(res?.data));
        } catch (error) {
            console.log(error);
        }
    }

    const initialLoad = async () => {
        setIsLoading(true);
        await getCurrentLocation();
        await getList();
        setIsLoading(false);
    };

    useEffect(() => {
        initialLoad();
    }, []);

    // Filter Works inside Radius
    const filterMarkersWithinRadius = () => {
        if (location) {
            const filteredMarkers = (WorksPostedList ?? []).filter((marker: any) => {
                const markerDistance = getDistance(location.latitude, location.longitude, marker.location.coordinates[0], marker.location.coordinates[1]);
                return markerDistance <= distance;
            });
            setMarkersWorksWithinRadius(filteredMarkers);
        }
    };

    useEffect(() => {
        filterMarkersWithinRadius();
    }, [distance, WorksPostedList, location]);

    // Select Category Filter
    const handleSelectIds = (id: string) => {
        setCategoryId(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
    };

    // Apply filters when clicking "Filter löschen"
    const applyFilters = () => {
        const filtered = (WorksPostedList ?? []).filter((work: any) => {
            const matchCategory = categoryId.length > 0 && work.selectedCategory?.some((b: any) => categoryId.includes(b._id));
            const matchBudget = work.budget >= dialogBudgetMinFilter && work.budget <= dialogBudgetMaxFilter;
            const matchPersons = work.personsRequired === dialogPersonFilter;

            // Include if any one matches
            return matchCategory || matchBudget || matchPersons;
        });
        setMarkersWorksWithinRadius(filtered);
        setFilterDialog(false);
        setCategoryId([]);
        setDialogBudgetMinFilter(25);
        setDialogBudgetMaxFilter(75);
        setDialogPersonFilter(1);
    };

    // Dynamic renderScene
    const renderScene = ({ route }: { route: { key: string } }) => {
        switch (route.key) {
            case 'first':
                return <Map mapRef={mapRef} location={location} distance={distance} setDistance={setDistance} searchText={searchText} setSearchText={setSearchText} handleSearch={handleSearch} filterDialog={filterDialog} setFilterDialog={setFilterDialog} markersWorksWithinRadius={markersWorksWithinRadius} />;
            case 'second':
                return <WorkList location={location} distance={distance} setDistance={setDistance} searchText={searchText} setSearchText={setSearchText} handleSearch={handleSearch} filterDialog={filterDialog} setFilterDialog={setFilterDialog} markersWorksWithinRadius={markersWorksWithinRadius} />;
            default:
                return null;
        }
    };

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
                                flex: 1,
                                paddingVertical: 8,
                                backgroundColor: focused ? '#55986C' : '#fff',
                                borderRadius: 50,
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <Text style={{ color: focused ? '#FFF' : '#55986C', fontSize: hp(1.5), fontWeight: '700', textTransform: 'uppercase' }}>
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
            <FullScreenLoader isLoading={isLoading} />

            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                renderTabBar={renderTabBar}
            />

            <BottomTab />

            {/* Filter Dialog */}
            <Dialog visible={filterDialog} onDismiss={() => setFilterDialog(false)} overlayBackgroundColor="#FFFFFF" containerStyle={{ height: height, paddingTop: StatusBar.currentHeight }}>
                <Text style={[styles.dialogTitle, { marginTop: 10 }]}>Kategorien filtern</Text>

                <View style={{ height: 200, width: '100%' }}>
                    <FlashList
                        contentInsetAdjustmentBehavior="always"
                        data={CategoryList}
                        renderItem={({ item }) => (<ListItem item={item} handleSelectId={handleSelectIds} categoryId={categoryId} />)}
                        estimatedItemSize={300}
                        numColumns={3}
                        extraData={categoryId}
                    />
                </View>

                <Text style={styles.dialogTitle}>Budget filtern</Text>

                <View row gap-20 marginB-20 style={{ alignItems: 'center' }}>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={dialogBudgetMinFilter.toString()}
                        onChangeText={value => setDialogBudgetMinFilter(Number(value))}
                        selectionColor={appColors.primary}
                    />
                    <Text style={{ height: 20 }}>bis</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={dialogBudgetMaxFilter.toString()}
                        onChangeText={value => setDialogBudgetMaxFilter(Number(value))}
                        selectionColor={appColors.primary}
                    />
                </View>

                <View marginB-20>
                    <Incubator.Slider
                        minimumValue={0}
                        maximumValue={100000}
                        enableThumbShadow
                        useRange
                        step={1}
                        trackStyle={styles.rangeSliderTrack}
                        minimumTrackTintColor={appColors.primary}
                        maximumTrackTintColor={appColors.secondary}
                        thumbTintColor={appColors.primary}
                        thumbStyle={styles.customThumb}
                        onRangeChange={value => {
                            setDialogBudgetMinFilter(Number(value.min));
                            setDialogBudgetMaxFilter(Number(value.max));
                        }}
                    />
                </View>

                <Text style={styles.dialogTitle}>Personen filtern</Text>

                <View row gap-20 marginB-30>
                    <TouchableOpacity style={styles.PersonCards} onPress={counterDecrease}>
                        <FontAwesome name="minus" size={17} color={appColors.lightGray} />
                    </TouchableOpacity>
                    <View style={[styles.PersonCards, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15 }]}>
                        <FontAwesome6 name="person" size={17} color={appColors.lightGray} />
                        <Text style={{ color: appColors.lightGray, marginLeft: 10, fontSize: 16 }}>{dialogPersonFilter}</Text>
                    </View>
                    <TouchableOpacity style={styles.PersonCards} onPress={counterIncrease}>
                        <FontAwesome name="plus" size={17} color={appColors.lightGray} />
                    </TouchableOpacity>
                </View>

                <View centerH>
                    <Button
                        label={'Filter löschen'}
                        labelStyle={{ color: appColors.secondary, fontWeight: '700', fontSize: 16, lineHeight: 20 }}
                        size={Button.sizes.large}
                        avoidMinWidth
                        backgroundColor={appColors.errorTxt}
                        onPress={applyFilters} // apply filters
                    />
                </View>
            </Dialog>
        </SafeAreaView>
    );
});

const styles = StyleSheet.create({
    container: { flex: 1, width: wp(100), flexDirection: 'column', justifyContent: 'space-between', padding: 16 },
    dialogTitle: { fontSize: 14, fontWeight: '700', lineHeight: 22, marginBottom: 20 },
    listWrp: { borderRadius: 8, overflow: 'hidden', marginBottom: 15, borderWidth: 1, borderColor: appColors.primary, width: wp(27), height: hp(10), justifyContent: 'center', alignItems: 'center' },
    eachListItems: { justifyContent: 'center', alignItems: 'center', gap: 5 },
    listBoxText: { color: appColors.primary, fontSize: 14, fontWeight: '400' },
    rangeSliderTrack: { height: 20, borderRadius: 100, borderWidth: 1, borderColor: '#55986C' },
    customThumb: { width: 25, height: 25, borderWidth: 4, borderRadius: 50, backgroundColor: '#333', borderColor: appColors.secondary, justifyContent: 'center', alignItems: 'center' },
    input: { borderBottomColor: appColors.primary, borderBottomWidth: 1, alignItems: 'center', color: appColors.black, fontSize: 12, textAlign: 'center', minWidth: 50 },
    PersonCards: { backgroundColor: '#fff', padding: 10, borderRadius: 10, shadowColor: appColors.black, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5, alignItems: 'center', justifyContent: 'center' },
    SelectedListWrp: { borderRadius: 8, overflow: 'hidden', marginBottom: 15, borderWidth: 1, borderColor: appColors.primary, width: wp(27), height: hp(10), display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: appColors.primary },
    SelectedListBoxText: { color: appColors.secondary, fontSize: 14, fontWeight: '400' },
});
