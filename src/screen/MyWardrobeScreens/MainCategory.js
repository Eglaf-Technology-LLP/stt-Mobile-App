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
  RefreshControl,
  ToastAndroid
} from 'react-native';
import Toast from 'react-native-root-toast';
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

import { Badge, Snackbar, Modal } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
// Constants
import { Color, SIZES, Shadow, mobileView } from '../../constants/Constants';
import { useSelector } from 'react-redux';
import { deletemystuff, updatemyMyWishList } from '../../app/Api/MyStuffApi/api';
import { walletproductdetails } from '../../app/Api/MyWardrobApi/api';
import Loader from '../../components/Loader';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';


const MainCategory = ({ route }) => {
  const navigation = useNavigation();
  const backButtonClick = () => {
    navigation.goBack()
  }
  const OnClickMystuff_Detail = (ProductID) => {
    // console.log("StuffDetails=>", ProductID)
    navigation.push('Mystuff_Detail', { ProductID });
  }
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [WalletId, setWalletId] = useState(route.params.WalletProductDetails);
  // const [WalletProduct, setWalletProduct] = useState(WalletId?.articleProductList);
  console.log('ReminderId=>', WalletId)
  const [snackbar, setsnackbar] = React.useState(false);
  const onToggleSnackBar = () => setsnackbar(!snackbar);
  const [hidePass, setHidePass] = useState(true);
  const onDismissSnackBar = () => setsnackbar(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [searchString, setsearchString] = useState('');
  const [isRefresh, SetIsRefresh] = useState(false)
  const searchHeaderRef = React.useRef(null);
  const [SnackbarMessage, setSnackbarMessage] = useState('');
  const OnClickMyStuff_Edit = (ProductId, Content, ScanURL) => {
    console.log('OnClickMyStuff_Edit', ScanURL)
    navigation.push('AddNew', { ProductId, Content, ScanURL })
  }
  const [searchStringProduct, setsearchStringProduct] = useState("");
  const [selectedSubCategoryList, setselectedSubCategoryList] = useState([]);
  const [subCategoryList, setSubCategoryList] = useState([]);
  const [ProductData, setProductData] = useState([]);
  const [SearchProductDate, setSearchProductDate] = useState([]);
  const [allProductData, setAllProductData] = useState([]);
  const [deletevisible, setdeletevisible] = React.useState(false);
  const [StuffDeleteItem, setStuffDeleteItem] = React.useState("");
  // console.log("setAllProductData=>", allProductData)

  useEffect(() => {
    GetProductList();
    const unsubscribe = navigation.addListener('focus', () => {
      GetProductList();
    });
    return unsubscribe;
  }, []);
  const UnselectAllSubCtegory = () => {
    let AllSubCategorylist = [...subCategoryList];
    AllSubCategorylist.map((items) => {
      items.isDeleted = false;
      setSubCategoryList(AllSubCategorylist)
    });
    setProductData(allProductData)
  }
  const showModalDelete = (Items) => {
    console.log("Items624t=>", Items)
    setStuffDeleteItem(Items)
    setdeletevisible(true)
  }
  const hideModalDelete = () => {
    setdeletevisible(false)
    setStuffDeleteItem(null)
  }
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
    width: mobileView ? '90%' : 400,
    alignSelf:'center',
  };
  const handellsubcategory = (item) => {
    console.log("Item=>", item)
    if (item !== null && item !== undefined && item !== "") {
      let subCategoryIds = [...selectedSubCategoryList];
      let AllSubCategorylist = [...subCategoryList];
      AllSubCategorylist.map((items) => {
        if (items._id === item) {
          if (items.isDeleted === true) {
            subCategoryIds.pop(items._id);
            items.isDeleted = false;
          } else {
            subCategoryIds.push(items._id);
            items.isDeleted = true;
          }
        }
      });
      let temp = AllSubCategorylist.filter(x => x.isDeleted === true);
      console.log("temp=>", temp)
      if (temp.length > 0) {
        let allproduct = [];
        temp.forEach(tempitem => {
          for (let index = 0; index < tempitem?.articleProductList.length; index++) {
            const element = tempitem?.articleProductList[index];
            allproduct.push(element)
          }
        });
        console.log("allproduct=>", allproduct)
        setProductData(allproduct)
        setSubCategoryList(AllSubCategorylist)
      }
      else {
        setProductData(allProductData)
      }
    }
  }

  const GetProductList = () => {
    setProductData();
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      walletproductdetails(user?.id, WalletId, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("walletproductdetails=>", res?.data)
          if (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "") {
            if (res?.data?.subCategoriesList) {
              let temp = res?.data?.subCategoriesList;
              let allproduct = [];
              temp.forEach(tempitem => {
                for (let index = 0; index < tempitem?.articleProductList.length; index++) {
                  const element = tempitem?.articleProductList[index];
                  allproduct.push(element)
                }
              });
              console.log("allproduct=>", allproduct)
              setProductData(allproduct)
              setAllProductData(allproduct)
            }
            setSearchProductDate(res?.data)
            setSubCategoryList(res?.data?.subCategoriesList)
            SetIsRefresh(false)
            setViewLoading(false);
          }
          else {
            SetIsRefresh(false)
            setViewLoading(false);
          }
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
  // const OnHeartClickMyStuffItem = (ItemObj) => {
  //   try {
  //     // console.log("ItemObj =", ItemObj)
  //     if (ItemObj != null) {
  //       setViewLoading(true);
  //       if (user !== null && user !== "" && user !== undefined) {
  //         // console.log("user=>", user?.id)
  //         let wishlistmodel = {
  //           "_id": ItemObj._id,
  //           "UserCompanyID": user?.id,
  //           "IsMyWishList": ItemObj?.isMyWishList === false ? true : false
  //         }
  //         // console.log("wishlistmodel =", wishlistmodel)
  //         updatemyMyWishList(user?.id, wishlistmodel, ItemObj._id, auth0Tokeninfo?.accessToken)
  //           .then((res) => {
  //            if (res.data?.responseType === "Success") {
  //               GetProductList();
  //               setSnackbarMessage("update wishlist");
  //               setsnackbar(true);
  //             }
  //             else {
  //               setSnackbarMessage(" not update wishlist");
  //               setsnackbar(true);
  //               setViewLoading(false);
  //             }

  //           })
  //           .catch((err) => {
  //             console.log(err)
  //           })
  //       }

  //     }
  //   } catch (error) {
  //     setViewLoading(false);
  //   }

  // };
  // const DeleteMyStuff = (ProductID) => {
  //   console.log("PraveenProductDetails", ProductID)
  //   if (ProductID?.articleProductID != null && ProductID?.articleProductID != "") {
  //     if (user !== null && user !== "" && user !== undefined) {
  //       Alert.alert(
  //         "Delete " + ' ' + ProductID?.articleName,
  //         "Are You Sure Delete " + ' ' + ProductID?.articleName,
  //         [
  //           {
  //             text: "Cancel",
  //             onPress: () => console.log("Cancel Pressed"),
  //             style: "cancel"
  //           },
  //           {
  //             text: "OK", onPress: () => {
  //               setViewLoading(true),
  //                 deletemystuff(user?.id, ProductID?.articleProductID, auth0Tokeninfo?.accessToken)
  //                   .then((res) => {
  //                     console.log("res.data=>", res.data)
  //                     setViewLoading(false);
  //                     if (res?.data?.responseType === "Success") {
  //                       GetProductList();
  //                       // SubCategoryModel()
  //                       setSnackbarMessage("Your Product is Delete ");
  //                       setsnackbar(true);
  //                     }

  //                   })
  //                   .catch((err) => {
  //                     setViewLoading(false);
  //                     Alert.alert(err.data.status)
  //                     console.log(err)
  //                   })
  //             }
  //           }
  //         ]
  //       );
  //     }
  //   }
  //   else {
  //     setViewLoading(false)
  //   }
  // }
  const DeleteMyStuff = (ProductID) => {
    if (ProductID?.articleProductID != null && ProductID?.articleProductID != "") {
      if (user !== null && user !== "" && user !== undefined) {
        setViewLoading(true)
        deletemystuff(user?.id, ProductID?.articleProductID, auth0Tokeninfo?.accessToken)
          .then((res) => {
            setViewLoading(false);
            if (res?.data?.responseType === "Success") {
              GetProductList();
              // setSnackbarMessage("Your Product is Delete ");
              // setsnackbar(true);
              "ios" === Platform.OS ? Toast.show('Your Product is Delete', Toast.LONG) : ToastAndroid.show('Your Product is Delete', ToastAndroid.LONG);
            }

          })
          .catch((err) => {
            setViewLoading(false);
            Alert.alert(err.data.status)
            console.log(err)
          })
      }
    }
  }
  const onRefresh = React.useCallback(() => {
    GetProductList();
  }, []);
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <Loader visible={viewLoading} />
      <SearchHeader
        ref={searchHeaderRef}
        placeholder="Search..."
        placeholderColor="gray"
        style={{
          suggestion: {
            display: 'none'
          },
        }}
        // iconImageComponents={}
        // pinnedSuggestions={[
        //   `react-native-search-header`,
        //   `react-native`,
        //   `javascript`,
        // ]}
        onHide={() => {
          // console.log(`Hide Search Header`);
          let ProductDataobj = [...allProductData]
          setProductData(ProductDataobj)
        }}
        onClear={() => {
          // console.log(`Clearing input!`);
          let ProductDataobj = [...allProductData]
          setProductData(ProductDataobj)
        }}
        onGetAutocompletions={async text => {
          if (text) {
            let ProductDataobj = [...allProductData]
            const results = ProductDataobj.filter((user) => {
              console.log("user=>", user)
              return user.name.toLowerCase().startsWith(text.toLowerCase());
            });
            setProductData(results)
            return;
          } else {
            console.log("text", text)
            let ProductDataobj = [...allProductData]
            setProductData(ProductDataobj)
            return;

          }
        }}
      />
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
          {SearchProductDate !== null && SearchProductDate !== undefined && SearchProductDate !== "" ?
            <View style={styles.alignSpace2}>
              <Ripple style={styles.complainbtn} onPress={() => UnselectAllSubCtegory()}>
                <Badge style={styles.bggrey}>{SearchProductDate?.categoryProductTotalCount}</Badge>
                <Text style={styles.complaintitletext}>{SearchProductDate?.name}</Text>
              </Ripple>
            </View>
            : <></>}
          <View style={styles.alignSpace3}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              horizontal={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              data={subCategoryList}
              renderItem={({ item }) => (
                <Subcategory
                  item={item}
                  SubCategoryOnPress={(e) => { handellsubcategory(e) }}
                />)}
              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>
          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              data={ProductData}
              numColumns={mobileView ? 2 : 3} // set number of columns
              columnWrapperStyle={styles.row} // space them out evenly
              renderItem={({ item, index }) => (
                <SavedProductItem
                  item={item}
                  paddingRight={mobileView ? index % 2 == 0 ? 5 : 0 : (index + 1) % 3 == 0 ? 0 : 10}
                  onProductClick={OnClickMystuff_Detail}
                  onAlarmClick={(Productid, CItem, Subitem) => {
                    console.log("Productidzdfsfgd", Productid)
                    navigation.push('AddMyReminders', { Productid, CItem, Subitem });
                  }}
                  onEditClick={(ProductId, Content, ScanURL) => { OnClickMyStuff_Edit(ProductId, Content, ScanURL) }}
                  // OnHeartClick={
                  //   OnHeartClickMyStuffItem
                  // }
                  // onDeleteClick={(ProductID) => DeleteMyStuff(ProductID)}
                  onDeleteClick={(Items) => showModalDelete(Items)}
                />
              )}
              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>
        </View>
      </ScrollView>
      <Fabbutton />
      <Modal
        visible={deletevisible}
        onDismiss={hideModalDelete}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modalheader}>
            <Text style={styles.modalheadertext}>Delete {StuffDeleteItem?.name} ?</Text>
          </View>
          <View style={styles.modaltext}>
            <Text style={styles.modaltexttext}>do you want to delete {StuffDeleteItem?.name} ?</Text>
            <View style={styles.flexbutton}>
              <Ripple style={styles.canclebtn} onPress={hideModalDelete}>
                <Text style={styles.textcolor}>Cancel</Text>
              </Ripple>
              <Ripple style={styles.okbtn} onPress={() => { DeleteMyStuff(StuffDeleteItem), hideModalDelete() }}
              >
                <Text style={styles.textcolor}>OK</Text>
              </Ripple>
            </View>
          </View>
        </View>
      </Modal>
      <Height height={50} />
      <MainTabScreen active='wallet' />
      <Snackbar
        visible={snackbar}
        onDismiss={onDismissSnackBar}
        action={{
          label: 'Undo',
          onPress: () => {
            // Do something
          },
        }}>
        {SnackbarMessage}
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
    // justifyContent: 'space-around',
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
  modaltext: {
    padding: 15,
  },
  modalheader: {
    backgroundColor: 'red',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  modaltexttext: {
    fontSize: 15,
    color: 'black',
    fontFamily: 'Poppins-Regular',
    lineHeight: 19,
  },

  modalheadertext: {
    fontSize: 16,
    color: Color.white,
    fontFamily: 'Poppins-Medium',
    lineHeight: 19,
  },
  flexbutton: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
  },
  canclebtn: {
    backgroundColor: Color.gray,
    marginHorizontal: 5,
    height: 35,
    paddingHorizontal: 10,
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okbtn: {
    backgroundColor: Color.gray,
    marginHorizontal: 5,
    height: 35,
    paddingHorizontal: 10,
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textcolor: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 22,
  },
});

export default MainCategory;
