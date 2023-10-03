import React, { useState, useEffect } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  ToastAndroid,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  SearchBar,
  Dimensions,
  Button,
  RefreshControl,
  Platform,
  Alert,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Modal } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-root-toast';
// styles
import MainStyle from '../../Style/Styles';
// iconsList

import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { SavedProductItem, MyStuffItem } from '../../components/SavedProductItem';
import Fabbutton from '../../components/Fabbutton';
import Loader from '../../components/Loader';

import { Badge, Snackbar } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
// import CheckBox from '@react-native-community/checkbox';
import { Checkbox } from 'react-native-paper';
// Constants
import { Color, mobileView, Shadow, SIZES } from '../../constants/Constants';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
// components
import {
  LeftIconButton,
  RightIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import config from '../../../config';
// import { set } from 'lodash';
import { useSelector } from 'react-redux';
import { deletemystuff, getallmystuff, updatemyMyWishList } from '../../app/Api/MyStuffApi/api';
import { getallCategory } from '../../app/Api/CategoryApi/api';
import SaveProduct from '../ScanHistoryScreen/SaveProduct';
import { set } from 'react-native-reanimated';

const DEVICE_WIDTH = Dimensions.get(`window`).width;

const MyStuff = ({ route }) => {
  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  console.log("User54=>", user?.id)
  // console.log("auth0Tokeninfo=>", auth0Tokeninfo?.accessToken)
  const [Issnackbar, setIssnackbar] = React.useState(false);
  const [Isassending, setIsassending] = React.useState(false);
  const onToggleSnackBar = () => setIssnackbar(!Issnackbar);
  const onDismissSnackBar = () => setIssnackbar(false);
  // BottomSheet
  const [visible, setVisible] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  // Popover
  const [visible5, setVisible5] = React.useState(false);
  const openMenu5 = () => setVisible5(true);
  const closeMenu5 = () => setVisible5(false);
  const [value, setValue] = React.useState('first');
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox
  const searchHeaderRef = React.useRef(null);
  const [ProductList, setProductList] = useState([]);
  console.log("ProductList", ProductList.length)
  const [ProductListData, setProductListData] = useState([]);
  const [CategoryList, setCategoryList] = useState([]);
  const [viewLoading, setViewLoading] = useState(false);
  const [searchStringProduct, setsearchStringProduct] = useState("");
  const [selectedCategoryList, setselectedCategoryList] = useState([]);
  const [SelectedAllCategory, setSelectedAllCategory] = useState(false);
  const [SnackbarMessage, setSnackbarMessage] = useState('');
  const [deletevisible, setdeletevisible] = React.useState(false);
  const [StuffDeleteItem, setStuffDeleteItem] = React.useState("");

  useEffect(() => {
    GetProductList();
  }, [searchStringProduct]);
  useEffect(() => {
    GetProductList();
    GetCategoryList();
    const unsubscribe = navigation.addListener('focus', () => {
      GetProductList();
      GetCategoryList();
    });

    return unsubscribe;
    //GetProductList();
  }, []);
  const toggle = () => {
    // setTimeout(
    //   () => {
    //     setVisible(visible => !visible);
    //   },
    //   Platform.OS === 'ios' ? 300 : 0,
    // );
    // closePopover();
    setTimeout(
      () => {
        closePopover();
      },
      Platform.OS === 'ios' ? 300 : 0,
    );
    setTimeout(
      () => {
        setVisible(visible => !visible);
      },
      Platform.OS === 'ios' ? 1000 : 0,
    );
  }
  const showModalDelete = (Items) => {
    setStuffDeleteItem(Items)
    setTimeout(
      () => {
        setdeletevisible(true)
      },
      Platform.OS === 'ios' ? 300 : 0,
    );

  }
  const hideModalDelete = () => {
    setdeletevisible(false)
    setStuffDeleteItem(null)
  }
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
  };
  const backButtonClick = () => {
    navigation.goBack()
  }
  const GoAddMyReminder = (Productid, CItem, Subitem) => {
    console.log("CItem=>", CItem)
    navigation.push('AddMyReminders', { Productid, CItem, Subitem });
  }
  const GetProductList = async () => {
    setProductList([]);
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      // console.log("user=>", user?.id)
      getallmystuff(searchStringProduct, user?.id, auth0Tokeninfo?.accessToken, selectedCategoryList)
        .then((res) => {
          SetIsRefresh(false)
          // console.log("My Stuff res.data-", res.data)
          setProductList(res.data);
          setProductListData(res.data)
          setViewLoading(false);
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setProductList([]);
          console.log("My Stuff=>", err)
        })
    }
    else {
      setViewLoading(false);
      SetIsRefresh(false)
    }

  }
  const GetCategoryList = () => {
    setCategoryList([]);
    setselectedCategoryList([]);
    setSelectedAllCategory(false);

    if (user !== null && user !== "" && user !== undefined) {
      // setViewLoading(true);
      // console.log("user=>", user?.id)
      getallCategory(user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // setViewLoading(false);
          setCategoryList(res.data);
          SetIsRefresh(false)
        })
        .catch((err) => {
          setCategoryList([]);
          console.log(err)
          SetIsRefresh(false)
          // setViewLoading(false);
        })
    }
    else {
      SetIsRefresh(false)
      setViewLoading(false);
    }
  }
  const OnHeartClickMyStuffItem = (ItemObj) => {
    try {
      // console.log("ItemObj =", ItemObj)
      if (ItemObj != null) {
        setViewLoading(true);
        if (user !== null && user !== "" && user !== undefined) {
          // console.log("user=>", user?.id)
          let wishlistmodel = {
            "_id": ItemObj._id,
            "UserCompanyID": user?.id,
            "IsMyWishList": ItemObj?.isMyWishList === false ? true : false
          }
          // console.log("wishlistmodel =", wishlistmodel)
          updatemyMyWishList(user?.id, wishlistmodel, ItemObj._id, auth0Tokeninfo?.accessToken)
            .then((res) => {
              // console.log("updatemy res.data", res.data)
              if (res.data?.responseType === "Success") {
                GetProductList();
                // setSnackbarMessage("update wishlist");
                // setIssnackbar(true);
                setViewLoading(false);
                "ios" === Platform.OS ? Toast.show('update wishlist', Toast.LONG) : ToastAndroid.show('update wishlist', ToastAndroid.LONG);


              }
              else {
                setSnackbarMessage(" not update wishlist");
                setViewLoading(false);
                // setIssnackbar(true);
                "ios" === Platform.OS ? Toast.show(' not update wishlist', Toast.LONG) : ToastAndroid.show(' not update wishlist', ToastAndroid.LONG);

              }

            })
            .catch((err) => {
              console.log(err)
            })
        }

      }
    } catch (error) {
      setViewLoading(false);
    }

  };
  const CategorycheckBoxupdate = (item) => {
    // console.log("CategoryIds=>",CategoryIds)
    let CategoryIds = [...selectedCategoryList];
    let AllCategorylist = [...CategoryList];
    AllCategorylist.map((items) => {
      if (items._id === item._id) {
        if (items.isDeleted === true) {
          CategoryIds.pop(items._id);
          items.isDeleted = false;
        } else {
          CategoryIds.push(items._id);
          items.isDeleted = true;
        }
      }
    });
    setselectedCategoryList(CategoryIds);
    setCategoryList(AllCategorylist);
    if (AllCategorylist.length === CategoryIds.length) {
      setSelectedAllCategory(true);
    } else {
      setSelectedAllCategory(false);
    }
  }
  const setAllcategory = () => {
    let EmptyArray = [];
    let CategoryIds = [...selectedCategoryList];
    if (SelectedAllCategory === false) {
      setSelectedAllCategory(true);
      let AllCategorylist = [...CategoryList];
      AllCategorylist.map((items) => {
        CategoryIds.push(items._id);
        items.isDeleted = true;
      });
      setselectedCategoryList(CategoryIds);
      setCategoryList(AllCategorylist);
    } else {
      setselectedCategoryList(EmptyArray);
      setSelectedAllCategory(false);
      let AllCategorylist = [...CategoryList]
      AllCategorylist.map((items) => {
        items.isDeleted = false;
      });
      setCategoryList(AllCategorylist);
    }

  }
  const ApplyCategory = () => {
    GetProductList();
    setVisible(false);
  }
  const FilterByDateascending = () => {
    let ProductDataobj = [...ProductList]
    if (ProductDataobj.length > 0) {
      let Data = ProductDataobj?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate)).reverse()
      setProductList(Data)
      setIsassending(false)
    }
  }
  const FilterByDateDecending = () => {
    let ProductDataobj = [...ProductList]
    if (ProductDataobj.length > 0) {
      let Data = ProductDataobj?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate))
      setProductList(Data)
      setIsassending(true)
    }
  }
  const DiscardCategory = () => {
    let EmptyArray = [];
    setselectedCategoryList(EmptyArray);
    setSelectedAllCategory(false);
    let AllCategorylist = [...CategoryList]
    AllCategorylist.map((items) => {
      items.isDeleted = false;
    });
    setCategoryList(AllCategorylist);
    setVisible(false);
  }
  const DeleteMyStuff = (ProductID) => {
    if (ProductID?._id != null && ProductID?._id != "") {
      if (user !== null && user !== "" && user !== undefined) {
        setViewLoading(true)
        deletemystuff(user?.id, ProductID?._id, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log('res======>', res)
            setViewLoading(false);
            if (res?.data?.responseType === "Success") {
              GetProductList();
              // setSnackbarMessage("Your Product is Delete ");
              // setIssnackbar(true);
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
  const OnClickMystuff_Detail = (ProductID) => {
    // console.log("StuffDetails=>", ProductID)
    navigation.push('Mystuff_Detail', { ProductID });
  }
  const OnClickMyStuff_Edit = (ProductId, Content, ScanURL) => {
    // console.log('OnClickMyStuff_Edit', ProductId)
    // navigation.push('SaveProduct', { ProductId })
    navigation.push('AddNew', { ProductId, Content, ScanURL })
  }
  const onRefresh = React.useCallback(() => {
    // SetIsRefresh(true)
    GetCategoryList();
    setselectedCategoryList([]);
    setSelectedAllCategory(false);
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
          // setsearchStringProduct("")
          // console.log(`Hide Search Header`);
          let ProductDataobj = [...ProductListData]
          setProductList(ProductDataobj)
        }}
        onClear={() => {
          // setsearchStringProduct('')
          console.log(`Clearing input!`);
          let ProductDataobj = [...ProductListData]
          setProductList(ProductDataobj)

        }}
        onGetAutocompletions={async text => {
          // setsearchStringProduct(text)
          console.log('texrt', text)
          if (text) {
            let ProductDataobj = [...ProductListData]
            const results = ProductDataobj.filter((user) => {
              console.log("user=>", user)
              return user.articleName.toLowerCase().startsWith(text.toLowerCase());
            });
            console.log("results=>", results)
            setProductList(results)
            return;
          } else {
            // console.log("text", text)
            let ProductDataobj = [...ProductListData]
            setProductList(ProductDataobj)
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
              <Text style={styles.headertext}>My Home</Text>
            </View>
            <View style={styles.rows}>
              <TouchableOpacity onPress={() => searchHeaderRef.current.show()} >
                <AntDesign name="search1" size={22} color={Color.black} style={{ marginRight: 10, }} />
              </TouchableOpacity>
              <View>
                <TouchableOpacity
                  style={[styles.filterbtn, { backgroundColor: selectedCategoryList?.length > 0 ? Color.darkgray : Color.white }]}
                  ref={touchableRef}
                  onPress={openPopover}>
                  <AntDesign name="filter" size={18} color="red" />
                  <Text style={styles.filter}>Filter</Text>
                </TouchableOpacity>

                <Popover
                  contentStyle={styles.content}
                  arrowStyle={styles.arrow}
                  placement="bottom"
                  backgroundStyle={styles.background}
                  visible={popoverVisible}
                  onClose={closePopover}
                  fromRect={popoverAnchorRect}
                  supportedOrientations={['portrait', 'landscape']}>
                  <TouchableOpacity style={styles.alignItems} onPress={() => { Isassending ? FilterByDateascending() : FilterByDateDecending(); closePopover(); }}>
                    <MaterialCommunityIcons
                      name={Isassending ? "sort-ascending" : "sort-descending"}
                      size={20}
                      color={Color.greybtn}
                    />
                    <Text style={styles.filter1}>By Date</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.alignItems} onPress={() => { toggle(); }}>
                    <AntDesign name="copy1" size={18} color={Color.themepink} />
                    <Text style={styles.filter1}>Category</Text>
                  </TouchableOpacity>
                </Popover>
                <BottomSheet
                  visible={visible}
                  onBackButtonPress={DiscardCategory}
                  onBackdropPress={DiscardCategory}>
                  <View style={styles.maincard}>
                    {CategoryList.length > 0 ?
                      <View style={styles.bottomsheet}>
                        <Text style={styles.complaintitletext}>Select Category</Text>

                        <View style={styles.selectallboxcontainer}>
                          {/* <CheckBox
                            disabled={false}
                            value={SelectedAllCategory}
                            onValueChange={(e) => setAllcategory()}
                          /> */}
                          <Checkbox.Android
                            status={SelectedAllCategory ? 'checked' : 'unchecked'}
                            onPress={() => {
                              setAllcategory()
                            }}
                            color={Color.pink}
                          />
                          <Text style={styles.labelInput}>Select All</Text>
                        </View>

                      </View>
                      : <></>
                    }

                    <View style={styles.card}>
                      {/* <View style={styles.cardcontainer}>
                      </View> */}
                      <View>
                        <FlatList
                          keyboardDismissMode={'on-drag'}
                          horizontal={false}
                          showsVerticalScrollIndicator={false}
                          showsHorizontalScrollIndicator={false}
                          data={CategoryList}
                          numColumns={mobileView ? 2 : 3} // set number of columns
                          columnWrapperStyle={styles.categoryrow} // space them out evenly
                          renderItem={({ item }, index) => (
                            <View style={styles.checkboxcontainer}>
                              {/* <CheckBox
                                disabled={false}
                                value={item.isDeleted}
                                onValueChange={(e) => { CategorycheckBoxupdate(item) }}
                              /> */}
                              <Checkbox.Android
                                status={item.isDeleted ? 'checked' : 'unchecked'}
                                onPress={(e) => {
                                  CategorycheckBoxupdate(item)
                                }}
                                color={Color.pink}
                              />
                              <Text style={styles.labelInput}>{item.name}</Text>
                            </View>

                          )}
                          keyExtractor={({ item }, index) => index.toString()}
                        />
                      </View>
                    </View>
                    <View style={styles.btnrow}>
                      {
                        CategoryList.length > 0 ?
                          <View style={styles.buttonContainer3}>
                            <LeftIconButton
                              showLoader={false}
                              title={'Apply'}
                              color={Color.white}
                              backgroundColor={Color.themeColor}
                              onPress={ApplyCategory}
                            />
                          </View>
                          : <></>
                      }
                      < View style={styles.buttonContainer3}>
                        <LeftIconButton
                          showLoader={false}
                          title={'Discard'}
                          color={Color.white}
                          backgroundColor={Color.red}
                          onPress={DiscardCategory}
                        />
                      </View>
                    </View>
                  </View>
                </BottomSheet>
              </View>
            </View>
          </View>


          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              horizontal={false}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              data={ProductList}
              numColumns={mobileView ? 2 : 3} // set number of columns
              renderItem={({ item, index }) => (
                <MyStuffItem
                  // paddingRight={ 10}
                  paddingRight={mobileView ? index % 2 == 0 ? 5 : 0 : (index + 1) % 3 == 0 ? 0 : 10}
                  item={item}
                  // onimagePress={() => {
                  //   //navigation.push('Mystuff_Detail', {});
                  // }}
                  onimagePress={OnClickMystuff_Detail}
                  onimage1Press={() => {
                    navigation.push('QrCode_Detail', {});
                  }}
                  onAlarmClick={GoAddMyReminder}
                  onproEditClick={OnClickMyStuff_Edit}

                  onqrEditClick={(ProductId) => {
                    // console.log('OnClickMyStuff_Edit', ProductId)
                    navigation.push('SaveQrCode', { ProductId });
                  }}
                  // OnHeartClickMyStuffItem={
                  //   OnHeartClickMyStuffItem
                  // }
                  // onDeleteClick={DeleteMyStuff}
                  onDeleteClick={(Items) => showModalDelete(Items)}
                />
              )}
              keyExtractor={({ item }, index) => index.toString()}
            />

          </View>
        </View>
      </ScrollView >

      <Modal
        visible={deletevisible}
        onDismiss={hideModalDelete}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modalheader}>
            <Text style={styles.modalheadertext}>Delete {StuffDeleteItem?.articleName} ?</Text>
          </View>
          <View style={styles.modaltext}>
            <Text style={styles.modaltexttext}>do you want to delete {StuffDeleteItem?.articleName} ?</Text>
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
      <Fabbutton />
      <Height height={50} />
      <MainTabScreen active='home' />
      <Snackbar
        duration={500}
        visible={Issnackbar}
        onDismiss={onDismissSnackBar}
        action={{
          //label: 'Undo',
          onPress: () => {
            // Do something
          },
        }}>
        {SnackbarMessage}
      </Snackbar>
    </SafeAreaView >

  );
};
const styles = StyleSheet.create({
  alignItems: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  filter1: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 22,
    marginVertical: 5,
    marginLeft: 5,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Regular',
    marginTop: 5,
    marginBottom: 0,
    marginHorizontal: 10,
    alignContent: 'center',
  },
  card: {
    // justifyContent: 'space-around',
    // flexDirection: 'row',
  },
  checkboxcontainer: {
    // width: '40%',
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 17,
    marginVertical: 5,
  },
  selectallboxcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 17,
    marginVertical: 5,
    width: '50%',
  },
  btnrow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 15,
  },
  buttonContainer3: {
    marginHorizontal: 3,
    marginVertical: 5,
  },
  flex: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
    alignItems: 'center',
  },
  bottomsheet: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 14,
    alignItems: 'center',
  },
  Checkbox: {
    justifyContent: 'space-between',
    borderRadius: 10,
  },
  cardcontainer: {
    flexDirection: 'column',
  },
  button: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderRadius: 50,
    padding: 16,
  },
  maincard: {
    borderTopRightRadius: 15,
    borderTopLeftRadius: 15,
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  rows: {
    flexDirection: "row",
    alignItems: "center",
    // height:80
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },

  arrow: {
    borderTopColor: 'white',
  },
  complaintitletext: {
    fontFamily: 'Poppins-Medium',
    lineHeight: 25,
    color: '#000',
    width: '50%',
    fontSize: SIZES.font18,
    marginLeft: 10,
  },
  bgwhite: {
    backgroundColor: 'white',
  },
  row: {
    flex: 1,
    // justifyContent: 'space-around',
    // flexDirection: 'row',
  },
  categoryrow: {
    flexDirection: 'row',
  },
  alignSpace3: {
    flexDirection: 'row',
    marginHorizontal: 15,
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
    justifyContent: 'flex-end',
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
    backgroundColor: 'red',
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
    backgroundColor: 'gray',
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
    backgroundColor: 'green',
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
    backgroundColor: 'yellow',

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
  // FILTER
  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  content: {
    padding: 10,
    paddingVertical: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 140,
  },
  filter: {
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: Color.themeblack,
    lineHeight: 20,
    marginLeft: 5,
  },
  filterbtn: {
    backgroundColor: Color.white,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow,
    height: 40,
    width: 80,
    borderRadius: 10,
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
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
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
    ...Shadow,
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

export default MyStuff;
