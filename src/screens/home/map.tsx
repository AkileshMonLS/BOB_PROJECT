import React, { useEffect, useMemo, useState } from 'react';
import { Incubator, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { NavioScreen } from 'rn-navio';
import { useAppearance } from '@app/utils/hooks';
import { Image } from 'expo-image';
import { Alert, Dimensions, StatusBar, TextInput, TouchableOpacity } from 'react-native';
import { appColors } from '@app/constants/colors';
import { useServices } from '@app/services';
import { styles } from './style';
import MapView, { Callout, Marker } from 'react-native-maps';

export const Map: NavioScreen = observer(() => {
    useAppearance(); // for Dark Mode
    // const {ui} = useStores();
    const { navio, t } = useServices();
    const navigation = navio.useN();

    const { width } = Dimensions.get('window');

    const [distance, setDistance] = useState(10);
    const [location, setLocation] = useState({
        latitude: 50.1109,
        longitude: 8.6821,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    });

    // Start
    useEffect(() => {
        configureUI();
    }, []);

    // UI Methods
    const configureUI = () => {
        navigation.setOptions({});
    };

    return (
        <View flex bg-bgColor>
            <StatusBar backgroundColor={'#fff'} />
            <View style={[styles.searchBoxWrp]}>
                <View style={[styles.searchBox]}>
                    <Image
                        style={[styles.searchBoxIcon]}
                        source={require('../../../assets/images/search.png')}
                        contentFit="contain"
                        contentPosition={'center'}
                    />
                    <TextInput
                        placeholder={'Search...'}
                        // value={}
                        // onChangeText={}
                        placeholderTextColor={appColors.lightGray}
                        style={[styles.input]}
                    // onSubmitEditing={onSubmit}
                    />
                </View>
                <View style={[styles.filterBox]}>
                    <TouchableOpacity onPress={() => Alert.alert('Filter')}>
                        <Image
                            style={{ height: 35, width: 35, borderRadius: 8 }}
                            source={require('../../../assets/images/filter.png')}
                            contentFit="cover"
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <View style={[styles.sliderBox]}>
                {/* make opacity 1 to show the title */}
                <Text style={[styles.sliderText, { opacity: 1 }]}>
                    {distance} km
                </Text>
                <Incubator.Slider
                    value={distance}
                    // minimumValue={10}
                    maximumValue={100}
                    enableThumbShadow
                    step={10}
                    trackStyle={styles.rangeSliderTrack}
                    minimumTrackTintColor={appColors.primary}
                    maximumTrackTintColor={appColors.secondary}
                    thumbTintColor={appColors.primary}
                    thumbStyle={styles.customThumb}
                    // activeThumbStyle={styles.rangeSliderActiveThumb}
                    onValueChange={value => setDistance(value)}
                />
            </View>
            <MapView
                style={styles.map}
                region={location}>
                {location && (
                    <Marker
                        coordinate={location}
                        title="Your Location"
                    >
                        <Image source={require('../../../assets/images/profileBG.png')} style={styles.mapIcon} />
                        <Callout style={{ width: width * 0.85, height: 222 }}>
                            <Image
                                style={{ width: '100%', height: width * 0.4 }}
                                source={require('../../../assets/images/profileBG.png')}
                            />
                            <View style={styles.mapCalloutIconFlex}>
                                <View style={[styles.mapCalloutFlexeachListItems]}>
                                    <Image
                                        style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                        contentFit="cover"
                                        source={require('../../../assets/images/icons/Support.png')} />
                                </View>
                                <View style={[styles.mapCalloutFlexeachListItems]}>
                                    <Image
                                        style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                        contentFit="cover"
                                        source={require('../../../assets/images/icons/Calendar.png')} />
                                    <Text style={styles.mapCalloutIconsText}>Heute</Text>
                                </View>
                                <View style={[styles.mapCalloutFlexeachListItems]}>
                                    <Image
                                        style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                        contentFit="cover"
                                        source={require('../../../assets/images/icons/Clock.png')} />
                                    <Text style={styles.mapCalloutIconsText}>09:30</Text>
                                </View>
                                <View style={[styles.mapCalloutFlexeachListItems]}>
                                    <Image
                                        style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                        contentFit="cover"
                                        source={require('../../../assets/images/icons/Location.png')} />
                                    <Text style={styles.mapCalloutIconsText}>0,1 km</Text>
                                </View>
                                <View style={[styles.mapCalloutFlexeachListItems]}>
                                    <Text style={styles.mapCalloutIconsText}>200€</Text>
                                </View>
                                <View style={[styles.mapCalloutFlexeachListItems]}>
                                    <Image
                                        style={{ height: 13, width: 13, tintColor: appColors.deepGrey }}
                                        contentFit="cover"
                                        source={require('../../../assets/images/icons/man.png')} />
                                    <Text style={styles.mapCalloutIconsText}>1</Text>
                                </View>
                            </View>
                            <Text style={styles.mapCalloutText}>
                                Neues Waschbecken muss instaliert und angeschlossen werden.
                            </Text>
                        </Callout>
                    </Marker>
                )}
            </MapView>
        </View>
    );
});