import React, {useEffect, useMemo, useState} from 'react';
import {Text, View} from 'react-native-ui-lib';
import {observer} from 'mobx-react';
import {useNavigation} from '@react-navigation/native';
import {NavioScreen} from 'rn-navio';

import {services, useServices} from '@app/services';
import {useAppearance} from '@app/utils/hooks';
import {randomStr} from '@app/utils/help';
import {FlashList} from '@shopify/flash-list';
import {Image} from 'expo-image';
import {Row} from '@app/components/row';
import formatRelative from 'date-fns/formatRelative';
import subDays from 'date-fns/subDays';
import ApiCaller from '@app/services/api/general';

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
  const {navio} = useServices();
  const [dataArr, setDataArr] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigation = navio.useN();

  








  const DATA: RowData[] = useMemo(
    () =>
      Array.from({length: 1000}).map((v, ndx) => ({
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
  const getList = ()=> {
    setIsLoading(true)
    const apiCaller = new ApiCaller('work/search/nearmemap');
    apiCaller.getList({query: 'latitude=8.544673617554048&longitude=76.9372833520174&maxDistance=10000', limit: 10000, page: 1}).then((data)=>{
        console.log('result', data)

    }).finally(()=>setIsLoading(false))

  }

  return (
    <View flex bg-bgColor>
      <FlashList
        contentInsetAdjustmentBehavior="always"
        data={[]}
        renderItem={({item}) => <ListItem item={item} />}
        estimatedItemSize={300}
      />
    </View>
  );
});

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';
const ListItem = ({item}: {item: RowData}) => {
  useAppearance();

  return (
    <View padding-s2 paddingH-s4 paddingB-s8 bg-bgColor>
      <Row>
        <Image
          recyclingKey={`${item.key}${item.image}`}
          source={item.image}
          style={{width: 80, height: 80, borderRadius: 16}}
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
                style={{height: 140, borderRadius: 8}}
                source={pic}
                placeholder={blurhash}
                contentFit="cover"
                transition={100}
              />
            </View>
          ))}
        </Row>
      </View>
    </View>
  );
};
