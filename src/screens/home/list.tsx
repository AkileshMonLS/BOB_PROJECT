import React, { useEffect, useMemo, useState } from 'react';
import { Incubator, Text, View } from 'react-native-ui-lib';
import { observer } from 'mobx-react';
import { useNavigation } from '@react-navigation/native';
import { NavioScreen } from 'rn-navio';
import { services, useServices } from '@app/services';
import { useAppearance } from '@app/utils/hooks';
import { randomStr } from '@app/utils/help';
import { FlashList } from '@shopify/flash-list';
import { Image } from 'expo-image';
import formatRelative from 'date-fns/formatRelative';
import subDays from 'date-fns/subDays';
import ApiCaller from '@app/services/api/general';
import { Alert, StatusBar, TextInput, TouchableOpacity } from 'react-native';
import { appColors } from '@app/constants/colors';
import { styles } from './style';

export const WorkList: React.FC<any> = observer(({ location, distance, setDistance, searchText, handleSearch, filterDialog, setFilterDialog }) => {
  useAppearance(); // for Dark Mode

  const { navio, t } = useServices();
  const navigation = navio.useN();

  // State
  const [nearMeList, setNearMeList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const DATA: any[] = useMemo(
    () =>
      Array.from({ length: 10 }).map((v, ndx) => ({
        key: `${ndx}`,
        title: `Item ${ndx}`,
        image: `https://picsum.photos/200?image=${ndx + 1}`,
        description: randomStr(300),
        pics: [
          `https://picsum.photos/200?image=${ndx * 69}`,
          `https://picsum.photos/200?image=${ndx * 99}`,
        ],
      })),
    [],
  );

  // UI Methods
  const configureUI = () => {
    navigation.setOptions({});
  };

  /**
   * Get the nearby work list
   */
  const getList = () => {
    setIsLoading(true);

    try {
      const apiCaller = new ApiCaller('work/search/nearmelist');
      apiCaller.getCustomList('', { query: '', limit: 10000, page: 1 }, {
        "latitude": location?.latitude,
        "longitude": location.longitude,
        "selectedCategories": ["66f11ea3cb7fca88b3f289cf", "66f11edfcb7fca88b3f289d2"]
      }).then((data) => {
      })
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  // Methods

  // Start
  useEffect(() => {
    configureUI();
    getList()
  }, []);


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
            placeholder={'Search'}
            value={searchText}
            onChangeText={(value) => handleSearch(value)}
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
        data={DATA}
        renderItem={({ item }) => <ListItem item={item} />}
        estimatedItemSize={300}
      />
    </View>
  );
});

const ListItem = ({ item }: { item: any }) => {
  useAppearance();

  return (
    <View style={[styles.listWrp]}>
      <View style={[styles.listOverlay]}>
        <View style={[styles.eachListItems]}>
          <Image
            style={{ height: 14, width: 14 }}
            contentFit="cover"
            source={require('../../../assets/images/icons/Support.png')} />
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
          <Text style={[styles.listItemText]}>09:30</Text>
        </View>
        <View style={[styles.eachListItems]}>
          <Image
            style={{ height: 14, width: 14 }}
            contentFit="cover"
            source={require('../../../assets/images/icons/Location.png')} />
          <Text style={[styles.listItemText]}>0,1 km</Text>
        </View>
        <View style={[styles.eachListItems]}>
          <Text style={[styles.listItemText]}>200€</Text>
        </View>
        <View style={[styles.eachListItems]}>
          <Image
            style={{ height: 14, width: 14 }}
            contentFit="cover"
            source={require('../../../assets/images/icons/man.png')} />
          <Text style={[styles.listItemText]}>1</Text>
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
        <Text style={[styles.listBoxText]}>Neues Waschbecken muss instaliert und anges chlossen werden.</Text>
      </View>
    </View>
  );
};
