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

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { SavedProductItem } from '../../components/SavedProductItem';
import Fabbutton from '../../components/Fabbutton';

import { Badge, Snackbar } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
// Constants
import { Color, SIZES } from '../../constants/Constants';
const DEVICE_WIDTH = Dimensions.get(`window`).width;

const SubCategory = ({ navigation }) => {
  const [snackbar, setsnackbar] = React.useState(false);

  const onToggleSnackBar = () => setsnackbar(!snackbar);

  const onDismissSnackBar = () => setsnackbar(false)
  const backButtonClick = () => {
    navigation.goBack()
  }
  const searchHeaderRef = React.useRef(null);
  const [ProductData, setProductData] = useState([
    {
      id: '1',
      image: require('../../assets/Images/Product/prod-1.png'),
      name: 'Fabricon',
      category: 'Wife',
      subcategory: 'T-Shirt',
      prodcolor: 'white',
      remark: 'best quality products....',
    },
    {
      id: '2',
      image: require('../../assets/Images/Product/prod-3.png'),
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
      image: require('../../assets/Images/Product/prod-1.png'),
      name: 'Fabricon',
      category: 'Wife',
      subcategory: 'T-Shirt',
      prodcolor: 'white',
      remark: 'best quality products....',
    },
    {
      id: '5',
      image: require('../../assets/Images/Product/prod-3.png'),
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
        pinnedSuggestions={[
          `react-native-search-header`,
          `react-native`,
          `javascript`,
        ]}
        style={{
          suggestion: {
            display: 'none'
          },
        }}
        onHide={()=>{
          console.log(`Hide Search Header`);
          // let ProductDataobj = [...allProductData]
          // setProductData(ProductDataobj)
        }}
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
              <Text style={styles.complaintitletext}>Wife </Text>
              <Badge style={styles.bggrey}>43</Badge>
            </Ripple>
            <Ripple style={styles.complainbtn1}>
              <Text style={styles.complaintext}>T—Shirt </Text>
              <Badge style={styles.bgwhite}>43</Badge>
            </Ripple>
          </View>

          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              data={ProductData}
              //   numColumns={4}
              numColumns={2} // set number of columns
              columnWrapperStyle={styles.row} // space them out evenly
              renderItem={({ item }) => (
                <SavedProductItem
                  item={item}
                  // onProductClick={() => {
                  //   navigation.push('Mystuff_Detail', {});
                  // }}
                  // QR Screen
                  onProductClick={() => {
                    navigation.push('QrCode_Detail', {});
                  }}
                  onAlarmClick={() => {
                    navigation.push('AddMyReminders', {});
                  }}
                  onEditClick={() => {
                    navigation.push('SaveProduct', {});
                  }}

                  // QR Screen
                  // onEditClick={() => {
                  //   navigation.push('SaveQrCode', {});
                  // }}
                  onDeleteClick={onToggleSnackBar}
                />
              )}
              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>
        </View>
      </ScrollView>
       <View>
        <Fabbutton />
        </View>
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
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 20,
  },
  bgwhite: {
    backgroundColor: 'white',
  },
  row: {
    flex: 1,
    justifyContent: 'space-around',
  },
  alignSpace3: {
    flexDirection: 'row',
    marginHorizontal: 10,
    overflow: 'hidden',
    borderRadius: 8,
  },
  complainbtn: {
    backgroundColor: Color.white,

    paddingVertical: 10,
    paddingHorizontal: 30,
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
    // marginTop: 20,
  },
  alignSpace2: {
    marginHorizontal: 10,
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 10,
  },
  complaintext: {
    color: '#fff',
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 20,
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
  },
  // FILTER
  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  content: {
    padding: 0,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 200,
  },
  filterbtn: {
    backgroundColor: Color.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: 'black',
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.6,
    shadowRadius: 4.92,
    elevation: 2,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 4,
  },
  iconbtnposition: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
  closeicon: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
  linktext: {
    fontSize: 18,
    fontFamily: 'Poppins-Mediam',
    marginVertical: 10,
    color: Color.black,
  },
  buttonContainer3: {
    marginHorizontal: 3,
    marginVertical: 5,
  },
  modalcontant: {
    alignItems: 'center',
  },
  flexrow: {
    flexDirection: 'row',
    marginLeft: 30,
  },
  iconmargin: {
    marginHorizontal: 4,
  },
  radiobuttonitem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexrow: {
    flexDirection: 'row',
    marginLeft: 30,
  },
  flex5: {
    borderTopColor: Color.gray,
    borderTopWidth: 0.5,
  },
  btn3Container: {
    marginHorizontal: 8,
  },
  flex1: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginHorizontal: 20,
    marginVertical: 10,
  },
  FilterBy: {
    fontSize: SIZES.font18,
    fontFamily: 'Poppins-SemiBold',
    paddingHorizontal: 8,
  },
  radiobuttonitem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  //   FILTER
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
    paddingHorizontal: 15,
  },
});

export default SubCategory;
