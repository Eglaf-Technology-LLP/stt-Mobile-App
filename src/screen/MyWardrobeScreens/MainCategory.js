import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  SearchBar,
  Dimensions,
  Button,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { SavedProductItem } from '../../components/SavedProductItem';
import { Subcategory } from '../../components/Items';
import Fabbutton from '../../components/Fabbutton';

import { Badge, Snackbar } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
// Constants
import { Color, SIZES } from '../../constants/Constants';



const MainCategory = ({ }) => {
  const navigation = useNavigation();
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [snackbar, setsnackbar] = React.useState(false);

  const onToggleSnackBar = () => setsnackbar(!snackbar);
  const [hidePass, setHidePass] = useState(true);
  const onDismissSnackBar = () => setsnackbar(false)
  const searchHeaderRef = React.useRef(null);
  const [Subcategorydata, setSubcategorydata] = useState([
    {
      id: '1',
      text: 'T—Shirts',
      numberofcategory: '10',
      backgroundColor:Color.yellowbtn,
      activetext:Color.white,
      textstyle:Color.white,
      activeopacity:1,
      opacity:0.6,
    },
    {
      id: '2',
      text: 'Scarf',
      numberofcategory: '10',
      backgroundColor:Color.redbtn,
      activetext:Color.white,
      textstyle:Color.white,
      activeopacity:1,
      opacity:0.6,
    },
    {
      id: '3',
      text: 'Jeans',
      numberofcategory: '18',
      backgroundColor:Color.greenbtn,
      activetext:Color.white,
      textstyle:Color.white,
      activeopacity:1,
      opacity:0.6,
    },
    {
      id: '4',
      text: 'C & A',
      numberofcategory: '7',
      backgroundColor:Color.greybtn,
      activetext:Color.white,
      textstyle:Color.white,
      activeopacity:1,
      opacity:0.6,
    },
    {
      id: '5',
      text: 'T—Shirts',
      numberofcategory: '10',
      backgroundColor:Color.yellowbtn,
      activetext:Color.white,
      textstyle:Color.white,
      activeopacity:1,
      opacity:0.6,
    },
    {
      id: '6',
      text: 'Scarf',
      numberofcategory: '10',
      backgroundColor:Color.redbtn,
      activetext:Color.white,
      textstyle:Color.white,
      activeopacity:1,
      opacity:0.6,
    },
  ]);
  const [ProductData, setProductData] = useState([
    {
      id: '1',
      image: require('../../assets/Images/Product/prod-2.png'),
      name: 'Fabricon',
      category: 'Wife',
      subcategory: 'T-Shirt',
      prodcolor: 'white',
      remark: 'best quality products....',
    },
    {
      id: '2',
      image: require('../../assets/Images/Product/prod-1.png'),
      name: 'Fabricon',
      category: 'Wife',
      subcategory: 'T-Shirt',
      prodcolor: 'white',
      remark: 'best quality products....',
    },
    {
      id: '3',
      image: require('../../assets/Images/Product/prod-2.png'),
      name: 'Fabricon',
      category: 'Wife',
      subcategory: 'T-Shirt',
      prodcolor: 'white',
      remark: 'best quality products....',
    },
    {
      id: '4',
      image: require('../../assets/Images/Product/prod-3.png'),
      name: 'Fabricon',
      category: 'Wife',
      subcategory: 'T-Shirt',
      prodcolor: 'white',
      remark: 'best quality products....',
    },
    {
      id: '5',
      image: require('../../assets/Images/Product/prod-4.png'),
      name: 'Fabricon',
      category: 'Wife',
      subcategory: 'T-Shirt',
      prodcolor: 'white',
      remark: 'best quality products....',
    },
    {
      id: '6',
      image: require('../../assets/Images/Product/prod-2.png'),
      name: 'Fabricon',
      category: 'Wife',
      subcategory: 'T-Shirt',
      prodcolor: 'white',
      remark: 'best quality products....',
    },
  ]);
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <SearchHeader
        ref={searchHeaderRef}
        placeholder="Search..."
        placeholderColor="gray"
        // iconImageComponents={}
        // pinnedSuggestions={[
        //   `react-native-search-header`,
        //   `react-native`,
        //   `javascript`,
        // ]}
        onClear={() => {
          console.log(`Clearing input!`);
        }}
        onGetAutocompletions={async text => {
          if (text) {
            const response = await fetch(
              `http://suggestqueries.google.com/complete/search?client=firefox&q=${text}`,
              {
                method: `get`,
              },
            );
            const data = await response.json();
            return data[1];
          } else {
            return [];
          }
        }}
      />
      {/* <View style={styles.button}>
              <Button
                title="Open Search"
                color="#f5fcff"
                onPress={() => searchHeaderRef.current.show()}
              />
            </View>
            <View style={styles.button}>
              <Button
                title="Clear"
                color="#f5fcff"
                onPress={() => {
                  searchHeaderRef.current.clear();
                }}
              />
            </View> */}
      <ScrollView>
        <View>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View style={styles.icontext}>
              <Text style={styles.headertext}>My Wallet</Text>
            </View>
            <TouchableOpacity onPress={() => searchHeaderRef.current.show()}>
              <AntDesign name="search1" size={22} color={Color.black} />
            </TouchableOpacity>
          </View>
          <View style={styles.alignSpace2}>
            <Ripple style={styles.complainbtn}>
              <Badge style={styles.bggrey}>43</Badge>
              <Text style={styles.complaintitletext}>Wife </Text>

            </Ripple>
          </View>
          <View style={styles.alignSpace3}>


            <FlatList
              keyboardDismissMode={'on-drag'}
              horizontal={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              data={Subcategorydata}
              renderItem={({ item }) => (
                <Subcategory
                  item={item}
              
                />)}
            />
          </View>
          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              data={ProductData}
              numColumns={2} // set number of columns
              columnWrapperStyle={styles.row} // space them out evenly
              renderItem={({ item }) => (
                <SavedProductItem
                  item={item}
                  // onProductClick={() => {
                  //   navigation.navigate('Mystuff_Detail', {});
                  // }}
                  // QR Screen
                  onProductClick={() => {
                    navigation.navigate('QrCode_Detail', {});
                  }}
                  onAlarmClick={() => {
                    navigation.navigate('AddMyReminders', {});
                  }}
                  onEditClick={() => {
                    navigation.navigate('SaveProduct', {});
                  }}

                  // QR Screen
                  // onEditClick={() => {
                  //   navigation.navigate('SaveQrCode', {});
                  // }}
                  onDeleteClick={onToggleSnackBar}
                />
              )}
              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>
        </View>
      </ScrollView>
      <Fabbutton />
      <Snackbar
        visible={snackbar}
        onDismiss={onDismissSnackBar}
        action={{
          label: 'Undo',
          onPress: () => {
            // Do something
          },
        }}>
        Delete Product
      </Snackbar>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  complaintitletext: {
    marginLeft: 5,
    fontSize: 15,
  },
  bgwhite: {
    backgroundColor: 'white',
  },
  row: {
    flex: 1,
    justifyContent: 'space-around',
  },
  alignSpace3: {
    marginHorizontal: 15,
    marginBottom:4,
    overflow: 'hidden',
    borderRadius: 8,
  },
  complainbtn: {
    backgroundColor: Color.white,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 8,
    flexDirection: 'row',

    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.23,
    shadowRadius: 1.1,
    elevation: 2,
    marginBottom: 15,
    // marginTop: 20,
  },
  alignSpace2: {
    marginHorizontal: 10,
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 0,
  },
  complaintext: {
    color: '#fff',
    fontSize: SIZES.font14,
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
  },
  complainbtn2: {
    backgroundColor: Color.redbtn,
    paddingVertical: 9,
    paddingHorizontal: 5,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.23,
    shadowRadius: 1.1,
    elevation: 2,
    marginBottom: 5,
  },
  complainbtn4: {
    backgroundColor: Color.greybtn,
    paddingVertical: 9,
    paddingHorizontal: 5,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.23,
    shadowRadius: 1.1,
    elevation: 2,
    marginBottom: 5,
  },
  complainbtn3: {
    backgroundColor: Color.greenbtn,
    paddingVertical: 9,
    paddingHorizontal: 5,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.23,
    shadowRadius: 1.1,
    elevation: 2,
    marginBottom: 5,
  },
  complainbtn1: {
    backgroundColor: Color.yellowbtn,

    paddingVertical: 9,
    paddingHorizontal: 5,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.23,
    shadowRadius: 1.1,
    elevation: 2,
    marginBottom: 5,
  },
  headertext: {
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingVertical: 10,
    paddingRight: 15,
  },
  backarrow: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    paddingLeft: 10,
    paddingRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  icontext: {
    justifyContent: 'center',
    flexDirection: 'row',
  },
  SimilarData: {
    paddingHorizontal: 10,
    marginTop: 6,
  },
});

export default MainCategory;
