import React, { useEffect, useMemo, useState } from 'react';
import { Incubator, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { services, useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { FlashList } from '@shopify/flash-list';
import { Image } from 'expo-image';
import formatRelative from 'date-fns/formatRelative';
import { format } from 'date-fns';
import { Alert, StatusBar, TextInput, TouchableOpacity } from 'react-native';
import { appColors } from '@app/constants/colors';
import { styles } from './style';
import { RootStackParamList } from '@app/types/navigation';

type WorkListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'HomePage'>;

// Utility function to calculate distance in km
const getDistanceFromLatLonInKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
    Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const WorkList: React.FC<any> = React.memo(observer(({ location, distance, setDistance, searchText, setSearchText, handleSearch, filterDialog, setFilterDialog, markersWorksWithinRadius }) => {
  useAppearance(); // for Dark Mode

  const { t } = useServices();
  const navigation = useNavigation<WorkListScreenNavigationProp>();

  // UI Methods
  const configureUI = () => {
    // Navigation options can be set using navigation.setOptions if needed
    // navigation.setOptions({});
  };

  // Methods

  // Start
  useEffect(() => {
    configureUI();
  }, []);

  return (
    <View flex bg-bgColor>
      <StatusBar backgroundColor={'#fff'} />
      <View style={[styles.searchBoxWrp]}>
        <View style={[styles.searchBox]}>
          <TouchableOpacity onPress={handleSearch}>
            <Image
              style={[styles.searchBoxIcon]}
              source={require('../../../assets/images/search.png')}
              contentFit="contain"
              contentPosition={'center'}
            />
          </TouchableOpacity>
          <TextInput
            placeholder={'Search'}
            value={searchText}
            onChangeText={(value) => setSearchText(value)}
            onSubmitEditing={handleSearch}
            placeholderTextColor={appColors.lightGray}
            style={[styles.input]}
          />
        </View>
        <View style={[styles.filterBox]}>
          <TouchableOpacity onPress={() => { setFilterDialog(!filterDialog) }}>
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
        <Text style={[styles.sliderText, { top: 4, color: distance > 50 ? appColors.secondary : appColors.primary }]}>
          {distance} km
        </Text>
        <Incubator.Slider
          value={distance}
          maximumValue={100}
          enableThumbShadow
          step={10}
          trackStyle={styles.rangeSliderTrack}
          minimumTrackTintColor={appColors.primary}
          maximumTrackTintColor={appColors.secondary}
          thumbTintColor={appColors.primary}
          thumbStyle={styles.customThumb}
          onValueChange={value => setDistance(value)}
        />
      </View>
      <FlashList
        contentInsetAdjustmentBehavior="always"
        data={markersWorksWithinRadius}
        renderItem={({ item }) => <ListItem item={item} location={location} />}
        estimatedItemSize={300}
        ListEmptyComponent={
          <View style={[styles.ListEmpty]}>
            <Text>No Data...</Text>
          </View>
        }
      />
    </View>
  );
}));

const ListItem = ({ item, location }: { item: any, location: any }) => {
  useAppearance();

  const workLat = item?.location?.coordinates[0];
  const workLon = item?.location?.coordinates[1];

  const distanceKm = workLat && workLon
    ? getDistanceFromLatLonInKm(location?.latitude, location.longitude, workLat, workLon).toFixed(1)
    : '--';

  return (
    <View style={[styles.listWrp]}>
      <View style={[styles.listOverlay]}>
        <View style={[styles.eachListItems]}>
          <Image
            style={{ height: 14, width: 14, tintColor: appColors.secondary }}
            contentFit="cover"
            source={{ uri: item?.selectedCategory?.[0]?.imagePath?.url }} />
        </View>
        <View style={[styles.eachListItems]}>
          <Image
            style={{ height: 14, width: 14 }}
            contentFit="cover"
            source={require('../../../assets/images/icons/Calendar.png')} />
          <Text style={[styles.listItemText]}>Heute</Text>
        </View>
        <View style={[styles.eachListItems]}>
          <Image
            style={{ height: 14, width: 14 }}
            contentFit="cover"
            source={require('../../../assets/images/icons/Clock.png')} />
          <Text style={[styles.listItemText]}>{item?.dateTime ? format(new Date(item.dateTime), 'HH:mm') : '--:--'}</Text>
        </View>
        <View style={[styles.eachListItems]}>
          <Image
            style={{ height: 14, width: 14 }}
            contentFit="cover"
            source={require('../../../assets/images/icons/Location.png')} />
          <Text style={[styles.listItemText]}>{distanceKm} km</Text>
        </View>
        <View style={[styles.eachListItems]}>
          <Text style={[styles.listItemText]}>{item?.budget}€</Text>
        </View>
        <View style={[styles.eachListItems]}>
          <Image
            style={{ height: 14, width: 14 }}
            contentFit="cover"
            source={require('../../../assets/images/icons/man.png')} />
          <Text style={[styles.listItemText]}>{item?.personsRequired}</Text>
        </View>
      </View>
      <View style={[styles.listImgBox]}>
        <Image
          style={[styles.listImg]}
          source={require('../../../assets/images/profileBG.png')}
          contentFit="cover"
          contentPosition={'center'}
        />
      </View>
      <View style={[styles.listBoxContent]}>
        <Text style={[styles.listBoxText]}>{item?.description}</Text>
      </View>
    </View>
  );
};