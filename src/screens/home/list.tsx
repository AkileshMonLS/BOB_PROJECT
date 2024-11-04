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
import { Row } from '@app/components/row';
import formatRelative from 'date-fns/formatRelative';
import subDays from 'date-fns/subDays';
import ApiCaller from '@app/services/api/general';
import { Alert, StatusBar, TextInput, TouchableOpacity } from 'react-native';
import { appColors } from '@app/constants/colors';
import { styles } from './style';

type RowData = {
  key: string;
  title: string;
  image: string;
  description: string;
  pics: string[];
};

export type Props = {};

export const WorkList: NavioScreen<Props> = observer(() => {
  useAppearance(); // for Dark Mode
  // const {ui} = useStores();
  const { navio, t } = useServices();
  const [dataArr, setDataArr] = useState([]);
  const [distance, setDistance] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const navigation = navio.useN();










  const DATA: RowData[] = useMemo(
    () =>
      Array.from({ length: 1000 }).map((v, ndx) => ({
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

  // State

  // Methods

  // Start
  useEffect(() => {
    configureUI();
    getList()
  }, []);

  // UI Methods
  const configureUI = () => {
    navigation.setOptions({});
  };

  /**
   * Get the nearby work list
   */
  const getList = () => {
    setIsLoading(true)
    const apiCaller = new ApiCaller('work/search/nearmelist');
    apiCaller.getCustomList('',{ query: '', limit: 10000, page: 1 }, {
      "latitude": 8.544673617554048,
      "longitude": 76.9372833520174, 
      "selectedCategories": ["66f11ef3cb7fca88b3f289d5"]
    }).then((data) => {
      console.log('result', data)

    }).finally(() => setIsLoading(false))

  }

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
            // onChangeText={handlePasswordChange}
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
      <FlashList
        contentInsetAdjustmentBehavior="always"
        data={DATA}
        renderItem={({ item }) => <ListItem item={item} />}
        estimatedItemSize={300}
      />
    </View>
  );
});

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';
const ListItem = ({ item }: { item: RowData }) => {
  useAppearance();

  return (
    <View>
      <View style={[styles.listWrp]}>
        <View style={[styles.listOverlay]}>
          <View style={[styles.eachListItems]}>
            <Image
              style={{ height: 20, width: 20 }}
              contentFit="cover"
              source={require('../../../assets/images/icons/Support.png')} />
          </View>
          <View style={[styles.eachListItems]}>
            <Image
              style={{ height: 20, width: 20 }}
              contentFit="cover"
              source={require('../../../assets/images/icons/Calendar.png')} />
            <Text style={[styles.listItemText]}>Heute</Text>
          </View>
          <View style={[styles.eachListItems]}>
            <Image
              style={{ height: 20, width: 20 }}
              contentFit="cover"
              source={require('../../../assets/images/icons/Clock.png')} />
            <Text style={[styles.listItemText]}>09:30</Text>
          </View>
          <View style={[styles.eachListItems]}>
            <Image
              style={{ height: 20, width: 20 }}
              contentFit="cover"
              source={require('../../../assets/images/icons/Location.png')} />
            <Text style={[styles.listItemText]}>0,1 km</Text>
          </View>
          <View style={[styles.eachListItems]}>
            <Text style={[styles.listItemText]}>200€</Text>
          </View>
          <View style={[styles.eachListItems]}>
            <Image
              style={{ height: 20, width: 20 }}
              contentFit="cover"
              source={require('../../../assets/images/icons/man.png')} />
            <Text style={[styles.listItemText]}>1</Text>
          </View>
        </View>
        <View style={[styles.listImgBox]}>
          <Image
            style={[styles.listImg, { width: '100%', height: '100%', }]}
            source={require('../../../assets/images/profileBG.png')}
            contentFit="cover"
            contentPosition={'center'}
          />
        </View>
        <View style={[styles.listBoxContent]}>
          <Text style={[styles.listBoxText]}>Neues Waschbecken muss instaliert und anges chlossen werden.</Text>
        </View>

      </View>

      {/* <View padding-s2 paddingH-s4 paddingB-s8 bg-bgColor>
        <Row>
          <Image
            recyclingKey={`${item.key}${item.image}`}
            source={item.image}
            style={{ width: 80, height: 80, borderRadius: 16 }}
            placeholder={blurhash}
            contentFit="cover"
            resizeMode="contain"
            transition={100}
          />

          <View>
            <Text textColor text50R marginL-s2>
              {item.title}
            </Text>

            <Text textColor text70R marginL-s2>date</Text>
          </View>
        </Row>

        <View padding-s1 paddingT-s2>
          <Text textColor text70R>
            {item.description}
          </Text>

          <Row>
            {item.pics.map((pic, ndx) => (
              <View key={ndx} flex margin-s1>
                <Image
                  style={{ height: 140, borderRadius: 8 }}
                  source={pic}
                  placeholder={blurhash}
                  contentFit="cover"
                  transition={100}
                />
              </View>
            ))}
          </Row>
        </View>
      </View> */}
    </View>
  );
};
