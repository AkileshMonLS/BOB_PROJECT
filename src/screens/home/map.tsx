import React, { useEffect } from 'react';
import { Incubator, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAppearance } from '@app/utils/hooks';
import { Image } from 'expo-image';
import { Dimensions, TextInput, TouchableOpacity } from 'react-native';
import { appColors } from '@app/constants/colors';
import { useServices } from '@app/services';
import { styles } from './style';
import MapView, { Callout, Circle, Marker } from 'react-native-maps'
import { RootStackParamList } from '@app/types/navigation';

type MapScreenNavigationProp = StackNavigationProp<RootStackParamList, 'HomePage'>;

export const Map: React.FC<any> = React.memo(observer(({
    mapRef,
    location,
    distance,
    setDistance,
    searchText,
    setSearchText,
    handleSearch,
    filterDialog,
    setFilterDialog,
    markersWorksWithinRadius
}) => {
    useAppearance(); // for Dark Mode
    const { t } = useServices();
    const navigation = useNavigation<MapScreenNavigationProp>();

    const { width } = Dimensions.get('window');

    // Start
    useEffect(() => {
        configureUI();
    }, []);

    // UI Methods
    const configureUI = () => {
        // Navigation options can be set using navigation.setOptions if needed
        // navigation.setOptions({});
    };

    return (
        <View flex bg-bgColor>
            {/* Search Bar */}
            <View style={styles.searchBoxWrp}>
                <View style={styles.searchBox}>
                    <Image
                        style={styles.searchBoxIcon}
                        source={require('../../../assets/images/search.png')}
                        contentFit="contain"
                    />
                    <TextInput
                        placeholder="Search"
                        value={searchText}
                        onChangeText={setSearchText}
                        onSubmitEditing={handleSearch}
                        placeholderTextColor={appColors.lightGray}
                        style={styles.input}
                    />
                </View>
                <View style={styles.filterBox}>
                    <TouchableOpacity onPress={() => setFilterDialog(!filterDialog)}>
                        <Image
                            style={{ height: 35, width: 35, borderRadius: 8 }}
                            source={require('../../../assets/images/filter.png')}
                            contentFit="cover"
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Distance Slider */}
            <View style={styles.sliderBox}>
                <Text style={[styles.sliderText, { top: 4, color: distance > 50 ? appColors.secondary : appColors.primary }]}>
                    {distance} km
                </Text>
                <Incubator.Slider
                    value={distance}
                    maximumValue={100}
                    step={10}
                    enableThumbShadow
                    trackStyle={styles.rangeSliderTrack}
                    minimumTrackTintColor={appColors.primary}
                    maximumTrackTintColor={appColors.secondary}
                    thumbTintColor={appColors.primary}
                    thumbStyle={styles.customThumb}
                    onValueChange={setDistance}
                />
            </View>

            {/* Map */}
            <MapView
                ref={mapRef}
                style={styles.map}
                initialRegion={{
                    latitude: location?.latitude || 50.1109,
                    longitude: location?.longitude || 8.6821,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
            >
                {/* Current Location */}
                {location && (
                    <Marker coordinate={location} title="Current Location" />
                )}

                {/* Work Markers */}
                {(markersWorksWithinRadius || []).map((post: any, index: number) => {
                    let latitude = post.location.coordinates[0]; // GeoJSON: [lng, lat]
                    let longitude = post.location.coordinates[1];

                    return (
                        <Marker key={index} coordinate={{ latitude, longitude }}>
                            <Image
                                style={styles.mapIcon}
                                source={{ uri: post?.selectedCategory?.[0]?.imagePath?.url }}
                            />
                            <Callout>
                                <View style={{ width: width * 0.85, backgroundColor: 'white', borderRadius: 10, padding: 10 }}>
                                    <Image
                                        style={{ width: '100%', height: width * 0.4, borderRadius: 10 }}
                                        source={require('../../../assets/images/profileBG.png')}
                                    />
                                    <View style={styles.mapCalloutIconFlex}>
                                        {/* Icons Row */}
                                        <View style={styles.mapCalloutFlexeachListItems}>
                                            <Image
                                                style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                                source={require('../../../assets/images/icons/Support.png')}
                                            />
                                        </View>
                                        <View style={styles.mapCalloutFlexeachListItems}>
                                            <Image
                                                style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                                source={require('../../../assets/images/icons/Calendar.png')}
                                            />
                                            <Text style={styles.mapCalloutIconsText}>Heute</Text>
                                        </View>
                                        <View style={styles.mapCalloutFlexeachListItems}>
                                            <Image
                                                style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                                source={require('../../../assets/images/icons/Clock.png')}
                                            />
                                            <Text style={styles.mapCalloutIconsText}>09:30</Text>
                                        </View>
                                        <View style={styles.mapCalloutFlexeachListItems}>
                                            <Image
                                                style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                                source={require('../../../assets/images/icons/Location.png')}
                                            />
                                            <Text style={styles.mapCalloutIconsText}>0,1 km</Text>
                                        </View>
                                        <View style={styles.mapCalloutFlexeachListItems}>
                                            <Text style={styles.mapCalloutIconsText}>200€</Text>
                                        </View>
                                        <View style={styles.mapCalloutFlexeachListItems}>
                                            <Image
                                                style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                                source={require('../../../assets/images/icons/man.png')}
                                            />
                                            <Text style={styles.mapCalloutIconsText}>1</Text>
                                        </View>
                                    </View>
                                    <Text style={styles.mapCalloutText}>
                                        Neues Waschbecken muss instaliert und angeschlossen werden.
                                    </Text>
                                </View>
                            </Callout>
                        </Marker>
                    );
                })}

                {/* Radius Circle */}
                {location && (
                    <Circle
                        center={location}
                        radius={distance * 1000}
                        fillColor="rgba(255, 0, 0, 0.2)"
                        strokeColor="rgba(255, 0, 0, 0.5)"
                        strokeWidth={2}
                    />
                )}
            </MapView>
        </View>
    );
}));
