import React, { useState, useEffect } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  SearchBar,
  Dimensions,
  Button,
  RefreshControl,
  Platform,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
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
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import {
  LeftIconButton,
  RightIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';

import config from '../../../config';
import { set } from 'lodash';

const DEVICE_WIDTH = Dimensions.get(`window`).width;

const MyStuff = ({ }) => {
  const navigation = useNavigation();
  const [Issnackbar, setIssnackbar] = React.useState(false);
  const onToggleSnackBar = () => setIssnackbar(!Issnackbar);
  const onDismissSnackBar = () => setIssnackbar(false);
  // BottomSheet
  const [visible, setVisible] = useState(false);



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


  const backButtonClick = () => {
    navigation.goBack()
  }
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox
  const searchHeaderRef = React.useRef(null);
  // const [ProductData, setProductData] = useState([
  //   {
  //     id: '1',
  //     image: require('../../assets/Images/Product/prod-4.png'),
  //     name: 'Fabricon',
  //     category: 'Wife',
  //     subcategory: 'T-Shirt',
  //     prodcolor: 'white',
  //     remark: 'best quality products....',
  //   },
  //   {
  //     id: '2',
  //     image1: require('../../assets/Images/qr.png'),
  //     name: 'Fabricon',
  //     category: 'Wife',
  //     subcategory: 'T-Shirt',
  //     prodcolor: 'white',
  //     remark: 'best quality products....',
  //   },
  //   {
  //     id: '3',
  //     image: require('../../assets/Images/Product/prod-1.png'),
  //     name: 'Fabricon',
  //     category: 'Wife',
  //     subcategory: 'T-Shirt',
  //     prodcolor: 'white',
  //     remark: 'best quality products....',
  //   },
  //   {
  //     id: '4',
  //     image: require('../../assets/Images/Product/prod-2.png'),
  //     name: 'Fabricon',
  //     category: 'Wife',
  //     subcategory: 'T-Shirt',
  //     prodcolor: 'white',
  //     remark: 'best quality products....',
  //   },
  //   {
  //     id: '5',
  //     image: require('../../assets/Images/Product/prod-3.png'),
  //     name: 'Fabricon',
  //     category: 'Wife',
  //     subcategory: 'T-Shirt',
  //     prodcolor: 'white',
  //     remark: 'best quality products....',
  //   },
  //   {
  //     id: '6',
  //     image: require('../../assets/Images/Product/prod-4.png'),
  //     name: 'Fabricon',
  //     category: 'Wife',
  //     subcategory: 'T-Shirt',
  //     prodcolor: 'white',
  //     remark: 'best quality products....',
  //   },
  // ]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      GetProductList();
      GetCategoryList();
    });
    //GetProductList();
  }, []);



  const [ProductList, setProductList] = useState([]);
  const [CategoryList, setCategoryList] = useState([]);
  const [viewLoading, setViewLoading] = useState(false);
  const [searchStringProduct, setsearchStringProduct] = useState("");
  const [selectedCategoryList, setselectedCategoryList] = useState([]);
  const [SelectedAllCategory, setSelectedAllCategory] = useState(false);
  const [SnackbarMessage, setSnackbarMessage] = useState('');

  const toggle = () => {
    setVisible(visible => !visible);
  }

  useEffect(() => {
    GetProductList();
  }, [searchStringProduct]);

  const GetProductList = () => {
    debugger;
    setProductList([]);
    setViewLoading(true);
    AsyncStorage.getItem("UserId")
      .then((value) => {
        value = "620202488a12a21da0b536fe";
        if (value !== "" && value != undefined && value != null) {
          fetch(config.apiUrl + "ArticleProduct/AppArticleProductSearch?&searchString=" + searchStringProduct,
            {
              method: "POST",
              headers: {
                'Content-Type': 'application/json',
                "userCompanyID": value,
              },
              body: JSON.stringify(selectedCategoryList)
            })
            .then((resp) => {
              resp.json().then((result) => {
                setViewLoading(false);
                if (result !== null) {
                  setProductList(result);
                }
                else {
                  setProductList([]);
                }
              });
            }).catch((error) => {
              setViewLoading(false);
              setProductList([]);
            });

        }
        else {
          setViewLoading(false);
          setProductList([]);
        }

      })



  }

  const OnHeartClickMyStuffItem = (ItemObj) => {
    try {
      let defaultValue = false;
      if (ItemObj != null) {
        setViewLoading(true);
        if (ItemObj.isMyWishList === false) {
          defaultValue = true
        }
        AsyncStorage.getItem("UserId")
          .then((value) => {
            value = "620202488a12a21da0b536fe";
            var data = {
              _id: ItemObj._id,
              UserCompanyID: value,
              IsMyWishList: defaultValue
            }
            fetch(config.apiUrl + "ArticleProduct/AppUpdateIsWishList?id=" + ItemObj._id,
              {
                method: "PUT",
                headers: {
                  'Content-Type': 'application/json',
                  "userCompanyID": value,
                },
                body: JSON.stringify(data)
              }).then((result) => {
                result.json().then((resp) => {
                  if (resp != null) {
                    setSnackbarMessage("update wishlist");
                    GetProductList();
                  }
                  else {
                    setSnackbarMessage("not update wishlist");
                    setViewLoading(false);
                  }
                  setIssnackbar(true);
                })
              })
          });
      }
    } catch (error) {
      setViewLoading(false);
    }

  };

  const GetCategoryList = () => {
    setCategoryList([]);
    setViewLoading(true);
    AsyncStorage.getItem("UserId")
      .then((value) => {
        value = "620202488a12a21da0b536fe";
        if (value !== "" && value != undefined && value != null) {
          fetch(config.apiUrl + "Category/AppCategoryList?searchString=" + "",
            {
              method: "GET",
              headers: {
                'Content-Type': 'application/json',
                "userCompanyID": value,
              },
            })
            .then((resp) => {
              resp.json().then((result) => {
                setViewLoading(false);
                if (result !== null) {
                  setCategoryList(result);
                }
                else {
                  setCategoryList([]);
                }
              });
            }).catch((error) => {
              setViewLoading(false);
              setCategoryList([]);
            });

        }
        else {
          setViewLoading(false);
          setCategoryList([]);
        }

      })
  }

  const CategorycheckBoxupdate = (item) => {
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
        CategoryIds.push(items.id);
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
    //GetCategoryList();
    GetProductList();
    // let EmptyArray = [];
    // setselectedCategoryList(EmptyArray);
    // setSelectedAllCategory(false);
    // let AllCategorylist = [...CategoryList]
    // AllCategorylist.map((items) => {
    //   items.isDeleted = false;
    // });
    // setCategoryList(AllCategorylist);
    setVisible(false);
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
    if (ProductID != null && ProductID != "") {
      setViewLoading(true);
      AsyncStorage.getItem("UserId")
        .then((value) => {
          value = "620202488a12a21da0b536fe";
          if (value !== "" && value != undefined && value != null) {
            fetch(config.apiUrl + "ArticleProduct/AppDelete?id=" + ProductID,
              {
                method: "Delete",
                headers: {
                  'Content-Type': 'application/json',
                  "userCompanyID": value,
                },
              })
              .then((resp) => {
                resp.json().then((result) => {
                  debugger;
                  setViewLoading(false);
                  if (result === true) {
                    GetProductList();
                    setSnackbarMessage(" Your Product is Delete ");
                    setIssnackbar(true);
                  }
                });
              }).catch((error) => {
                setViewLoading(false);
              });

          }
          else {
            setViewLoading(false);
          }

        })
    }
  }

  const OnClickMystuff_Detail = (ProductID) => {
    navigation.navigate('Mystuff_Detail', {ProductID});
  }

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
          setProductList([]);
          if (text) {
            setsearchStringProduct(text);
            //await GetProductList();
            debugger;
            return ProductList();
            // const response = await fetch(
            //   `http://suggestqueries.google.com/complete/search?client=firefox&q=${text}`,
            //   {
            //     method: `get`,
            //   },
            // );
            // const data = await response.json();
            // return data[1];
          } else {
            return [];
          }
        }}
      />
      <ScrollView>
        <View>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View style={styles.icontext}>
              <Text style={styles.headertext}>My Stuff</Text>
            </View>
            <View style={styles.rows}>
              <TouchableOpacity onPress={() => searchHeaderRef.current.show()} >
                <AntDesign name="search1" size={22} color={Color.black} style={{ marginRight: 10, }} />
              </TouchableOpacity>
              <View>
                <TouchableOpacity
                  style={styles.filterbtn}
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
                  <TouchableOpacity style={styles.alignItems}>
                    <MaterialCommunityIcons
                      name="sort"
                      size={20}
                      color={Color.greybtn}
                    />
                    <Text style={styles.filter1}>By Date</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.alignItems} onPress={() => { toggle(); closePopover(); }}>
                    <AntDesign name="copy1" size={18} color={Color.themepink} color={Color.themeblue} />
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
                          <CheckBox
                            disabled={false}
                            value={SelectedAllCategory}
                            onValueChange={(e) => setAllcategory()}
                          />
                          <Text style={styles.labelInput}>Select All</Text>
                        </View>

                      </View>
                      : <></>
                    }

                    <View style={styles.card}>
                      <View style={styles.cardcontainer}>
                      </View>
                      <View>
                        <FlatList
                          keyboardDismissMode={'on-drag'}
                          horizontal={false}
                          showsVerticalScrollIndicator={false}
                          showsHorizontalScrollIndicator={false}
                          data={CategoryList}
                          numColumns={2} // set number of columns
                          columnWrapperStyle={styles.categoryrow} // space them out evenly
                          renderItem={({ item }, index) => (
                            <View style={styles.checkboxcontainer}>
                              <CheckBox
                                disabled={false}
                                value={item.isDeleted}
                                onValueChange={(e) => { CategorycheckBoxupdate(item) }}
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
              numColumns={2} // set number of columns
              columnWrapperStyle={styles.row} // space them out evenly
              renderItem={({ item }) => (
                <MyStuffItem
                  item={item}
                  // onimagePress={() => {
                  //   //navigation.navigate('Mystuff_Detail', {});
                  // }}
                  onimagePress={
                    OnClickMystuff_Detail }
                  onimage1Press={() => {
                    navigation.navigate('QrCode_Detail', {});
                  }}
                  onAlarmClick={() => {
                    navigation.navigate('AddMyReminders', {});
                  }}
                  onproEditClick={() => {
                    navigation.navigate('SaveProduct', {});
                  }}

                  onqrEditClick={() => {
                    navigation.navigate('SaveQrCode', {});
                  }}
                  OnHeartClickMyStuffItem={
                    OnHeartClickMyStuffItem
                  }
                  onDeleteClick={DeleteMyStuff}
                />
              )}
              keyExtractor={({ item }, index) => index.toString()}
            />

          </View>
        </View>
      </ScrollView >
      <Fabbutton />
      <Snackbar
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
    width: '40%',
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
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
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

export default MyStuff;
