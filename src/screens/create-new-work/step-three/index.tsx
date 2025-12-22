import React, { useRef, useState } from 'react';
import { useAppearance } from '@app/utils/hooks';
import { Button, Text, TextArea, TouchableOpacity, View } from 'react-native-ui-lib';
import { useServices } from '@app/services';
import { styles } from './style';
import { Image } from 'expo-image';
import { appColors } from '@app/constants/colors';
import { hp, wp } from '@app/constants/app-height-width';
import { FontAwesome } from '@expo/vector-icons';
import { CalendarDateSelect } from '@app/components/calendar/calendar';
import { TextInput } from 'react-native-gesture-handler';
import * as Location from 'expo-location';
import MapView, { Marker } from 'react-native-maps';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Toast from 'react-native-toast-message';

export const StepThree: React.FC<any> = ({
    budget,
    setBudget,
    frequency,
    setFrequency,
    personsRequired,
    setPersonsRequired,
    selectedDate,
    setSelectedDate,
    isEmergency,
    setIsEmergency,
    selectedLocation,
    setSelectedLocation,
    selectedTime,
    setSelectedTime, }) => {

    useAppearance(); // for Dark Mode
    const { t } = useServices();

    const [status, setStatus] = useState("");

    // Map
    const mapRef = useRef<MapView>(null);
    const [locationName, setLocationName] = useState("Schwalbacherstr.42");
    const [searchText, setSearchText] = useState('');

    // Clock
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false); // Start with the date picker visible

    // Handle frequency handler
    const handleFrequencyChange = (freq: string) => {
        if (frequency === freq.toLowerCase()) setFrequency('');
        else setFrequency(freq.toLowerCase());

    }

    const handleBudgetChange = (event: any) => {
        if (event) {
            let formattedBudget = parseFloat(event);
            setBudget(formattedBudget);
        }
    };

    const selectHandler = (status: string) => {
        setStatus(status);
        if (status === "location") {
            getCurrentLocation();
        }
    }

    const notFallHandler = () => {
        setIsEmergency(!isEmergency);
    }

    const counterIncrease = () => {
        setPersonsRequired((prev: number) => prev + 1);
    };

    const counterDecrease = () => {
        setPersonsRequired((prev: number) => Math.max(prev - 1, 1));
    };

    const handleDateChange = (date: any) => {
        setSelectedDate(date);
        setStatus("");
    }

    // Function to handle map press and get location details
    const handleMapPress = async (event: any) => {
        let { latitude, longitude } = event.nativeEvent.coordinate;
        setSelectedLocation({ latitude, longitude });
        try {
            // Request permissions for location access
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                console.log("Permission to access location was denied");
                return;
            }

            // Perform reverse geocoding
            let addressArray = await Location.reverseGeocodeAsync({ latitude, longitude });
            if (addressArray.length > 0) {
                let address = addressArray[0];
                let formattedAddress = `${address.name || ''}, ${address.street || ''}, ${address.city || ''}, ${address.region || ''}, ${address.country || ''}`;
                setLocationName(formattedAddress);
                setStatus('');
            } else {
                console.log("No address found for the selected location.");
                setLocationName("Schwalbacherstr.42");
                setStatus('');
            }
        } catch (error) {
            console.log("Error fetching address:", error);
            setLocationName("Error fetching address.");
            setStatus('');
        }
    };

    // Current Location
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

                setSelectedLocation({ latitude, longitude });

                setTimeout(() => {
                    if (mapRef.current) {
                        mapRef.current.animateToRegion(newRegion, 500); // Animate map to current location
                    } else {
                        console.log("Map ref is not available");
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
                setSelectedLocation({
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

    // Clock functions
    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };

    const openDatePicker = () => {
        setDatePickerVisibility(true);
    }

    const handleConfirm = (selectedTime: any) => {
        setSelectedTime(selectedTime);
        hideDatePicker();
    };

    // Format time in the desired format
    const formatTime = (time: any) => {
        if (!time) return "Uhrzeit"; // Return placeholder if no time is selected
        return new Intl.DateTimeFormat('en-US', {
            hour: 'numeric',
            minute: 'numeric',
            hour12: true,
        }).format(time);
    };

    return (
        <View style={styles.container}>
            {status === "" && (<View style={styles.boxContainer}>
                <View style={{ flex: 1, justifyContent: 'space-between', }}>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                        <Image
                            style={{
                                height: 30,
                                width: 30,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Calendar.png')}
                        />
                        <View style={{ flexGrow: 1 }}>
                            <Button label={selectedDate === "" ? "Datum" : selectedDate}
                                labelStyle={{ color: appColors.secondary, fontSize: wp(3.5), lineHeight: wp(4) }}
                                size={Button.sizes.large}
                                style={{ borderWidth: 1, borderColor: appColors.secondary }}
                                avoidMinWidth
                                backgroundColor={appColors.primary}
                                onPress={() => { selectHandler('calendar') }}
                            />
                        </View>
                        <View style={{ flexGrow: 1 }}>
                            <Button label={formatTime(selectedTime)}
                                labelStyle={{ color: appColors.secondary, fontSize: wp(3.5), lineHeight: wp(4) }}
                                size={Button.sizes.large}
                                style={{ borderWidth: 1, borderColor: appColors.secondary }}
                                avoidMinWidth
                                backgroundColor={appColors.primary}
                                onPress={() => { openDatePicker() }}
                            />
                        </View>
                    </View>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                        <Image
                            style={{
                                height: 30,
                                width: 30,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Location.png')}
                        />
                        <View style={{ flexGrow: 1 }}>
                            <Button label={locationName}
                                labelStyle={{ color: appColors.secondary, fontSize: wp(3.5), lineHeight: wp(4) }}
                                size={Button.sizes.large}
                                style={{ borderWidth: 1, borderColor: appColors.secondary, maxWidth: 275 }}
                                avoidMinWidth
                                backgroundColor={appColors.primary}
                                onPress={() => { selectHandler('location') }}
                            />
                        </View>
                    </View>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                        <Image
                            style={{
                                height: 30,
                                width: 30,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/man.png')}
                        />
                        <View style={{ flexGrow: 1 }}>
                            <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, paddingHorizontal: 5, borderColor: appColors.secondary, borderWidth: 1, borderRadius: 50 }}>
                                <TouchableOpacity onPress={() => { counterDecrease() }}>
                                    <FontAwesome name="minus" size={18} color={appColors.secondary} />
                                </TouchableOpacity>
                                <Text style={{ color: appColors.secondary }}>{personsRequired}</Text>
                                <TouchableOpacity onPress={() => { counterIncrease() }}>
                                    <FontAwesome name="plus" size={18} color={appColors.secondary} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={{ flexGrow: 1 }}>
                            <Image
                                style={{
                                    height: 20,
                                    width: 19,
                                    tintColor: appColors.secondary,
                                }}
                                contentFit="cover"
                                source={require('../../../../assets/images/stepper-icon/step-5.png')}
                            />
                        </View>
                        <View style={{ flexGrow: 1 }}>
                            <TextInput
                                style={{
                                    borderColor: appColors.secondary,
                                    borderWidth: 1,
                                    alignItems: 'center',
                                    borderRadius: 50,
                                    color: appColors.secondary,
                                    fontSize: 16,
                                    textAlign: 'center',
                                }}
                                keyboardType="numeric"
                                value={budget}
                                onChangeText={(value) => { handleBudgetChange(value) }}
                                placeholder="Budget"
                                placeholderTextColor={appColors.secondary}
                                selectionColor={appColors.secondary}
                            />
                        </View>
                    </View>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                        <Image
                            style={{
                                height: 25,
                                width: 22,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/refresh.png')}
                        />
                        {['Daily', 'Weekly', 'Monthly'].map((freq, index) => (
                            <View style={{ flexGrow: 1 }} key={index}>
                                <Button label={freq}
                                    labelStyle={{ color: frequency === freq.toLowerCase() ? appColors.deepGrey : appColors.secondary, fontSize: wp(3.5), lineHeight: wp(4) }}
                                    onPress={() => { handleFrequencyChange(freq) }}
                                    size={Button.sizes.small}
                                    style={{ borderWidth: 1, borderColor: frequency === freq.toLowerCase() ? appColors.deepGrey : appColors.secondary }}
                                    avoidMinWidth
                                    backgroundColor={appColors.primary}
                                />
                            </View>
                        ))}
                    </View>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                        <Image
                            style={{
                                height: 20,
                                width: 23,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/warning.png')}
                        />
                        <View style={{ flexGrow: 0.2 }}>
                            <Button label={"Notfall"}
                                labelStyle={{ color: isEmergency ? appColors.deepGrey : appColors.secondary, fontSize: wp(3.5), lineHeight: wp(4) }}
                                size={Button.sizes.small}
                                style={{ borderWidth: 1, borderColor: isEmergency ? appColors.deepGrey : appColors.secondary }}
                                avoidMinWidth
                                backgroundColor={appColors.primary}
                                onPress={() => { notFallHandler() }}
                            />
                        </View>
                    </View>
                </View>
                <View style={styles.boxIconsFlex}>
                    <View style={styles.ChildBoxIconsFlex}>
                        <Image
                            style={{
                                height: 20,
                                width: 20,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Support.png')}
                        />
                        <Image
                            style={{
                                height: 20,
                                width: 20,
                                tintColor: appColors.lightGray,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Calendar.png')}
                        />
                    </View>
                    <Image
                        style={{
                            height: 20,
                            width: 20,
                            tintColor: appColors.lightGray,
                        }}
                        contentFit="cover"
                        source={require('../../../../assets/images/icons/Clock.png')}
                    />
                    <Image
                        style={{
                            height: 20,
                            width: 20,
                            tintColor: appColors.lightGray,
                        }}
                        contentFit="cover"
                        source={require('../../../../assets/images/icons/Location.png')}
                    />
                    <Image
                        style={{
                            height: 20,
                            width: 20,
                            tintColor: appColors.lightGray,
                        }}
                        contentFit="cover"
                        source={require('../../../../assets/images/icons/man.png')}
                    />
                </View>
            </View>)}

            {status === "" && (<TouchableOpacity>
                <Text style={styles.draftText}>Save as draft</Text>
            </TouchableOpacity>)}

            {status === "calendar" && (<CalendarDateSelect
                selectedDate={selectedDate}
                onSelect={(date: any) => handleDateChange(date)}
            />)}

            {status === "location" && (
                <View style={[styles.searchBox]}>
                    <Image
                        style={{
                            tintColor: appColors.primary,
                            width: 23,
                            height: 53,
                            position: 'absolute',
                            left: 15,
                            top: 0,
                        }}
                        source={require('../../../../assets/images/icons/Location.png')}
                        contentFit="contain"
                        contentPosition={'center'}
                    />
                    <TextInput
                        placeholder={'Adresse'}
                        value={searchText}
                        onChangeText={(value) => handleSearch(value)}
                        placeholderTextColor={appColors.primary}
                        selectionColor={appColors.primary}
                        style={[styles.input]}
                    />
                </View>
            )}

            {/* Map */}
            {status === "location" && (<MapView
                ref={mapRef}
                style={styles.map}
                region={{
                    latitude: selectedLocation?.latitude,
                    longitude: selectedLocation?.longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
                onPress={handleMapPress}
            >
                {selectedLocation?.latitude && selectedLocation?.longitude && (
                    <Marker coordinate={selectedLocation} />
                )}
            </MapView>)}

            {/* DatePicker Modal */}
            <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="time"
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
            />
        </View>
    );
};
