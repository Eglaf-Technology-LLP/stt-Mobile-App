import React, { useState, useCallback, useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Pressable,
  LogBox,
  Linking,
  Share,
} from "react-native";
import { Alert } from "react-native";
import {ScrollView} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Searchbar} from 'react-native-paper';

import {Button} from 'react-native-paper';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
// styles
import MainStyle from '../Style/Styles';
// components
import {OnlineProductItem} from '../components/Items';

import {Color} from '../constants/Constants';

const MyHome = ({navigation}) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const onChangeSearch = query => setSearchQuery(query);

  const [ProductData, setProductData] = useState([
    {
      id: '1',
      image: require('../assets/Images/Product/prod-1.png'),
      Title: 'Full Sleeve Printed T-Shirt',
      OldPrice: '$ 99',
      Price: '$ 299',
      Discount: '20%',
    },
    {
      id: '2',
      image: require('../assets/Images/Product/prod-2.png'),
      Title: 'Half sleeve Rib T-shirt(TJL)',
      Price: '259',
      OldPrice: '$ 99',
      Discount: '13%',
    },
    {
      id: '3',
      image: require('../assets/Images/Product/prod-3.png'),
      Title: 'Half sleeve Rib T-shirt(TJL)',
      OldPrice: '$ 99',
      Price: '259',
      Discount: '13%',
    },
    {
      id: '3',
      image: require('../assets/Images/Product/prod-4.png'),
      Title: 'Half sleeve Rib T-shirt(TJL)',
      OldPrice: '$ 99',
      Price: '259',
      Discount: '13%',
    },
    {
      id: '4',
      image: require('../assets/Images/Product/prod-1.png'),
      Title: 'Full sleeve New Febric T-shirt(TJL)',
      OldPrice: '$ 150',
      Price: '200',
      Discount: '15%',
    },
  ]);
  const onCardClick = () => {
    navigation.navigate('Product_Detail');
  };
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.mainContainer}>
            <View style={styles.MainSection}>
              <View style={styles.searchBarView}>
                <Searchbar
                  placeholder="Search"
                  onChangeText={onChangeSearch}
                  value={searchQuery}
                />
              </View>
              <View style={styles.similarItemWrapper}>
                <View style={styles.alignSpace}>
                  <Text style={styles.sizeText}>Products</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.SimilarData}>
          <FlatList
            horizontal={false}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            keyboardDismissMode={'on-drag'}
            data={ProductData}
            renderItem={({item}) => <OnlineProductItem item={item} onPressProduct={onCardClick} />}
            keyExtractor={({item}, index) => index.toString()}
            numColumns={2}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  searchBarView: {
    marginHorizontal: 13,
    marginVertical: 12,
  },
  MainSection: {
    marginTop: 5,
  },
  SimilarData: {
    marginVertical: 6,
    marginLeft:8,
  },
  signtitle: {
    color: '#01337C',
    fontSize: 23,
    fontWeight: '400',
  },
  margin: {
    marginHorizontal: 15,
    marginVertical: 15,
  },

  maincontainer: {
    flex: 1,
    paddingBottom: 61,
    backgroundColor: '#FBFBFB',
  },
  similarItemWrapper: {
    marginHorizontal: 10,
    marginVertical: 0,
  },
  alignSpace: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 0,
  },
  sizeText: {
    color: Color.black,
    fontSize: 17,
    fontFamily: 'Poppins-SemiBold',
  },
});

export default MyHome;
