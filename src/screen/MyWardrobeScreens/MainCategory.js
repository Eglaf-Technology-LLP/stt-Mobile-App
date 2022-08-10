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
  Alert,
  RefreshControl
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
import { useSelector } from 'react-redux';
import { deletemystuff } from '../../app/Api/MyStuffApi/api';
import { walletproductdetails } from '../../app/Api/MyWardrobApi/api';
import Loader from '../../components/Loader';
const MainCategory = ({ route }) => {
  const navigation = useNavigation();
  const backButtonClick = () => {
    navigation.goBack()
  }
  const { user } = useSelector(state => state.userReducer);
  const [WalletProductDetails, setWalletProductDetails] = useState(route.params.WalletProductDetails);
  const [WalletProduct, setWalletProduct] = useState(WalletProductDetails?.articleProductList);
  // console.log('ReminderId=>', WalletProductDetails)
  const [snackbar, setsnackbar] = React.useState(false);

  const onToggleSnackBar = () => setsnackbar(!snackbar);
  const [hidePass, setHidePass] = useState(true);
  const onDismissSnackBar = () => setsnackbar(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [searchString, setsearchString] = useState('');
  const [isRefresh, SetIsRefresh] = useState(false)
  const searchHeaderRef = React.useRef(null);
  const OnClickMyStuff_Edit = (ProductId) => {
    console.log('OnClickMyStuff_Edit', ProductId)
    // navigation.navigate('SaveProduct', { ProductId })
    navigation.navigate('AddNew', { ProductId })
  }
  const [Subcategorydata, setSubcategorydata] = useState([
    {
      id: '1',
      text: 'T—Shirts',
      numberofcategory: '10',
      backgroundColor: Color.yellowbtn,
      activetext: Color.white,
      textstyle: Color.white,
      activeopacity: 1,
      opacity: 0.6,
    },
    {
      id: '2',
      text: 'Scarf',
      numberofcategory: '10',
      backgroundColor: Color.redbtn,
      activetext: Color.white,
      textstyle: Color.white,
      activeopacity: 1,
      opacity: 0.6,
    },
    {
      id: '3',
      text: 'Jeans',
      numberofcategory: '18',
      backgroundColor: Color.greenbtn,
      activetext: Color.white,
      textstyle: Color.white,
      activeopacity: 1,
      opacity: 0.6,
    },
    {
      id: '4',
      text: 'C & A',
      numberofcategory: '7',
      backgroundColor: Color.greybtn,
      activetext: Color.white,
      textstyle: Color.white,
      activeopacity: 1,
      opacity: 0.6,
    },
    {
      id: '5',
      text: 'T—Shirts',
      numberofcategory: '10',
      backgroundColor: Color.yellowbtn,
      activetext: Color.white,
      textstyle: Color.white,
      activeopacity: 1,
      opacity: 0.6,
    },
    {
      id: '6',
      text: 'Scarf',
      numberofcategory: '10',
      backgroundColor: Color.redbtn,
      activetext: Color.white,
      textstyle: Color.white,
      activeopacity: 1,
      opacity: 0.6,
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
  useEffect(() => {
    GetProductList(WalletProductDetails?._id);
    const unsubscribe = navigation.addListener('focus', () => {
      GetProductList(WalletProductDetails?._id);
    });
    return unsubscribe;
  }, []);
  const GetProductList = async (ID) => {
    console.log("id",ID)
    let SubCategoryList =[]
    let jsonStrigyfimodel = JSON.stringify(SubCategoryList)
    console.log('jsonStrigyfimodel',jsonStrigyfimodel)
    setProductData();
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(false);
      console.log("user=>", user?.id)
      walletproductdetails(user?.id, ID ,"",jsonStrigyfimodel,"")
        .then((res) => {
          SetIsRefresh(false)
          setViewLoading(false);
          console.log("MyWalletres.dataDetails",res.data)
          setProductData(res.data);
          setFilteredData(res.data)
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setProductData();
          console.log("My Wallet=>", err)
        })
    }
    else {
      setViewLoading(false);
      SetIsRefresh(false)
    }

  }
  const DeleteMyStuff = (ProductID) => {
    console.log("PraveenProductDetails", ProductID)
    setViewLoading(false);
    if (ProductID?._id != null && ProductID?._id != "") {
      setViewLoading(false);
      if (user !== null && user !== "" && user !== undefined) {
        console.log("user=>", user?.id)
        Alert.alert(
          "Delete " + ' ' + ProductID?.articleName,
          "Are You Sure Delete " + ' ' + ProductID?.articleName,
          [
            {
              text: "Cancel",
              onPress: () => console.log("Cancel Pressed"),
              style: "cancel"
            },
            {
              text: "OK", onPress: () =>
                deletemystuff(user?.id, ProductID?._id, "")
                  .then((res) => {
                    console.log("res.data=>", res.data)
                    setViewLoading(false);
                    if (res?.data?.responseType === "Success") {
                      GetProductList();
                      setSnackbarMessage("Your Product is Delete ");
                      setIssnackbar(true);
                    }

                  })
                  .catch((err) => {
                    setViewLoading(false);
                    Alert.alert(err.data.status)
                    console.log(err)
                  })
            }
          ]
        );
      }
    }
  }
  // const handellsubcategory = (item) => {
  //   let CategoryIds = [...selectedCategoryList];
  //   let AllCategorylist = [...CategoryList];
  //   AllCategorylist.map((items) => {
  //     if (items._id === item._id) {
  //       if (items.isDeleted === true) {
  //         CategoryIds.pop(items._id);
  //         items.isDeleted = false;
  //       } else {
  //         CategoryIds.push(items._id);
  //         items.isDeleted = true;
  //       }
  //     }
  //   });
  //   setselectedCategoryList(CategoryIds);
  //   setCategoryList(AllCategorylist);
  //   console.log('dfygsfdf', AllCategorylist)
  //   if (AllCategorylist.length === CategoryIds.length) {
  //     setSelectedAllCategory(true);
  //   } else {
  //     setSelectedAllCategory(false);
  //   }
  // }
  const onRefresh = React.useCallback(() => {
    // SetIsRefresh(true)
    GetProductList();
  }, []);
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <Loader visible={viewLoading} />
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
          let ProductDataobj = [...WalletProduct]
          setWalletProduct(ProductDataobj)
        }}
        // onGetAutocompletions={async text => {
        //   if (text) {
        //     const response = await fetch(
        //       `http://suggestqueries.google.com/complete/search?client=firefox&q=${text}`,
        //       {
        //         method: `get`,
        //       },
        //     );
        //     const data = await response.json();
        //     return data[1];
        //   } else {
        //     return [];
        //   }
        // }}
        onGetAutocompletions={async text => {
          if (text) {
            // const response = await fetch(
            //   `http://suggestqueries.google.com/complete/search?client=firefox&q=${text}`,
            //   {
            //     method: `get`,
            //   },
            // );
            // const data = await response.json();
            let ProductDataobj = [...WalletProduct]
            const results = ProductDataobj.filter((user) => {
              console.log("user=>", user)
              return user.categorydetail.name.toLowerCase().startsWith(text.toLowerCase());
            });
            setWalletProduct(results)
            return;
          } else {
            console.log("text", text)
            let ProductDataobj = [...WalletProduct]
            setWalletProduct(ProductDataobj)
            return;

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
      <ScrollView
        refreshControl={
          <RefreshControl
            // enabled={true}
            refreshing={isRefresh}
            onRefresh={onRefresh}
          />
        }>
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
              <Badge style={styles.bggrey}>{WalletProductDetails?.articleProductList.length}</Badge>
              <Text style={styles.complaintitletext}>{WalletProductDetails?.name}</Text>
            </Ripple>
          </View>
          <View style={styles.alignSpace3}>


            <FlatList
              keyboardDismissMode={'on-drag'}
              horizontal={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              data={WalletProductDetails?.subCategoryModelList}
              renderItem={({ item }) => (
                <Subcategory
                  item={item}
                // SubCategoryOnPress={(Item)=>{handellsubcategory(Item)}}
                />)}
            />
          </View>
          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              data={WalletProduct}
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
                  onAlarmClick={(Productid) => {
                    console.log("Productidzdfsfgd", Productid)
                    navigation.navigate('AddMyReminders', { Productid });
                  }}
                  onEditClick={OnClickMyStuff_Edit}
                  //   () => {
                  //   navigation.navigate('SaveProduct', {});
                  // }


                  // QR Screen
                  // onEditClick={() => {
                  //   navigation.navigate('SaveQrCode', {});
                  // }}
                  onDeleteClick={(ProductID) => DeleteMyStuff(ProductID)}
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
    marginBottom: 4,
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
