import React, { useEffect, useState } from 'react';
import { useAppearance } from '@app/utils/hooks';
import { FlashList } from '@shopify/flash-list';
import { Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { Image } from 'expo-image';
import ApiCaller from '@app/services/api/general';
import { appColors } from '@app/constants/colors';
import { FullScreenLoader } from '@app/components/loaders/full-screen-loader';
import { styles } from './style';

// Render category list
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

export const CategoryList: React.FC<any> = ({ setCategoryId, categoryId }) => {
  useAppearance(); // for Dark Mode
  const [CategoryList, setCategoryList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Get the nearby work list
   */
  const getList = () => {
    setIsLoading(true)
    const apiCaller = new ApiCaller('category/getall');
    apiCaller.getCustomList('', { query: '', limit: 10000, page: 1 }).then((response) => {
      let data = response?.categories;
      setCategoryList(data);
    }).finally(() => setIsLoading(false))
  }

  // Start
  useEffect(() => {
    getList()
  }, []);

  const handleSelectIds = (id: any) => {
    // Create a copy of categoryId to avoid direct mutation
    let updatedCategoryId = [...categoryId];

    // If the id is already in the selectedIds array, remove it
    if (updatedCategoryId.includes(id)) {
      updatedCategoryId = updatedCategoryId.filter(item => item !== id);
    } else {
      // Otherwise, add the id
      updatedCategoryId.push(id);
    }

    // Update the state with the new categoryId array
    setCategoryId(updatedCategoryId);
  };

  return (
    <View style={styles.container}>
      <FullScreenLoader textColor={'#000'} isLoading={isLoading} loadingTxt='Loading...' />
      <FlashList
        contentInsetAdjustmentBehavior="always"
        data={CategoryList}
        renderItem={({ item }) => (<ListItem item={item} handleSelectId={handleSelectIds} categoryId={categoryId} />)}
        estimatedItemSize={300}
        numColumns={3} // Set number of columns to 3
        extraData={categoryId}// Pass the categoryId here to trigger a re-render
      // ListEmptyComponent={
      //   <View style={[styles.ListEmpty]}>
      //     <Text>No Data...</Text>
      //   </View>
      // }
      />
    </View>
  );
};
