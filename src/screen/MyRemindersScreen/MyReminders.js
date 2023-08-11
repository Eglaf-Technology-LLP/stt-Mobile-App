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
  Pressable,
  Dimensions,
  RefreshControl,
  Alert,
  Platform,
  ToastAndroid
} from 'react-native';
import Toast from 'react-native-root-toast';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Button, Menu, Divider, Provider, Modal, List, Snackbar } from 'react-native-paper';

import { MyReminderItem } from '../../components/SavedProductItem';
import Fabbutton from '../../components/Fabbutton';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
// import { Checkbox } from '../../components/Checkbox';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
import { Checkbox } from 'react-native-paper';
// import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, mobileView, Shadow, SIZES } from '../../constants/Constants';
import { useSelector } from 'react-redux';
import { getallCategory } from '../../app/Api/CategoryApi/api';
import { getallmyReminder, deletereminder } from '../../app/Api/MyReminderApi/api'
import Loader from '../../components/Loader';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
const DEVICE_WIDTH = Dimensions.get(`window`).width;

const MyReminders = ({ navigation }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [snackbar, setsnackbar] = React.useState(false);

  const onToggleSnackBar = () => setsnackbar(!snackbar);
  const onDismissSnackBar = () => setsnackbar(false)
  const [SnackbarMessage, setSnackbarMessage] = useState('');
  const backButtonClick = () => {
    navigation.goBack()
  }
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox

  // BottomSheet
  const [visible, setVisible] = useState(false);
  function toggle() {
    setVisible(visible => !visible);
    // setTimeout(
    //   () => {
    //     setVisible(visible => !visible);
    //   },
    //   Platform.OS === 'ios' ? 500 : 0,
    // );

  }
  useEffect(() => {
    GetReminderList();
    GetCategoryList();
    const unsubscribe = navigation.addListener('focus', () => {
      GetReminderList();
      GetCategoryList();
    });

    return unsubscribe;
  }, []);
  useEffect(() => {
    GetReminderList();
  }, [searchStringProduct]);

  const [visible1, setVisible1] = React.useState(false);
  const [selectedCategoryList, setselectedCategoryList] = useState([]);
  const [SelectedAllCategory, setSelectedAllCategory] = useState(false);
  const [CategoryList, setCategoryList] = useState([]);
  const [viewLoading, setViewLoading] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [deletevisible, setdeletevisible] = React.useState(false);
  const [ReminderDeleteItem, setReminderDeleteItem] = React.useState("");
  const [searchStringProduct, setsearchStringProduct] = useState("");
  const showModal = () => setVisible1(true);
  const hideModal = () => setVisible1(false);
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  //   search
  const searchHeaderRef = React.useRef(null);
  //   List
  const [ReminderList, setReminderList] = useState([]);
  const [ReminderListTemp, setReminderListTemp] = useState([]);
  const [Isassending, setIsassending] = React.useState(false);
  const GoAddReminder = (ReminderId) => {
    navigation.push('AddMyReminders', { ReminderId });
  }
  const showModalDelete = (Items) => {
    console.log("Items344=>", Items)
    setReminderDeleteItem(Items)
    setTimeout(
      () => {
        setdeletevisible(true)
      },
      Platform.OS === 'ios' ? 300 : 0,
    );

  }
  const hideModalDelete = () => {
    setdeletevisible(false)
    setReminderDeleteItem(null)
  }
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
    width: mobileView ? '90%' : 400,
        alignSelf:'center',
  };
  const GetCategoryList = () => {
    setCategoryList([]);
    setselectedCategoryList([]);
    setSelectedAllCategory(false);
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      // console.log("user=>", user?.id)
      getallCategory(user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // console.log('PanditJi', res.data)
          setViewLoading(false);
          setCategoryList(res.data);
          SetIsRefresh(false)
        })
        .catch((err) => {
          setCategoryList([]);
          console.log(err)
          SetIsRefresh(false)
          setViewLoading(false);
        })
    }
    else {
      SetIsRefresh(false)
      setViewLoading(false);
    }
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
    // console.log('dfygsfdf', AllCategorylist)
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
    GetReminderList();
    setVisible(false);
  }
  const FilterByDate = () => {
    let ProductDataobj = [...ReminderList]
    // console.log("ProductDataobj", ProductDataobj)
    if (ProductDataobj.length > 0) {
      let Data = ProductDataobj?.sort((a, b) => a?.alarmDate.localeCompare(b?.alarmDate)).reverse()
      setReminderList(Data)
    }
  }
  const FilterByDateascending = () => {
    let ProductDataobj = [...ReminderList]
    if (ProductDataobj.length > 0) {
      let Data = ProductDataobj?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate)).reverse()
      setReminderList(Data)
      setIsassending(false)
    }
  }
  const FilterByDateDecending = () => {
    let ProductDataobj = [...ReminderList]
    if (ProductDataobj.length > 0) {
      let Data = ProductDataobj?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate))
      setReminderList(Data)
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
  const GetReminderList = () => {
    setReminderList([]);
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      // console.log("user=>", user?.id)
      getallmyReminder(searchStringProduct, user?.id, auth0Tokeninfo?.accessToken, selectedCategoryList)
        .then((res) => {
          SetIsRefresh(false)
          setViewLoading(false);
          // console.log("My Stuff res.data-", res.data)
          setReminderList(res.data);
          setReminderListTemp(res.data)
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setReminderList([]);
          console.log("My Stuff=>", err)
        })
    }
    else {
      setViewLoading(false);
      SetIsRefresh(false)
    }

  }
  const Deletereminder = (RememberID) => {
    hideModal()
    if (RememberID?._id != null && RememberID?._id != "") {
      if (user !== null && user !== "" && user !== undefined) {
        setViewLoading(true),
          deletereminder(user?.id, RememberID?._id, auth0Tokeninfo?.accessToken)
            .then((res) => {
              setViewLoading(false);
              if (res?.data?.responseType === "Success") {
                GetReminderList();
                // ToastAndroid.show("Alerm deleted successfully", ToastAndroid.LONG);
                "ios" === Platform.OS ? Toast.show('Alerm deleted successfully', Toast.LONG) : ToastAndroid.show('Alerm deleted successfully', ToastAndroid.LONG);
              }
            })
            .catch((err) => {
              setViewLoading(false);
              console.log(err)
            })
      }
    }
  }
  const onRefresh = React.useCallback(() => {
    // SetIsRefresh(true)
    GetCategoryList();
    setselectedCategoryList([]);
    setSelectedAllCategory(false);
    GetReminderList();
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
          let ProductDataobj = [...ReminderListTemp]
          setReminderList(ProductDataobj)
        }}
        onClear={() => {
          console.log(`Clearing input!`);
          let ProductDataobj = [...ReminderListTemp]
          setReminderList(ProductDataobj)
        }}
        onGetAutocompletions={async text => {
          console.log("Text.length", text.length)
          if (text) {
            let ProductDataobj = [...ReminderListTemp]
            const results = ProductDataobj.filter((user) => {
              return user.name.toLowerCase().startsWith(text.toLowerCase());
            });
            setReminderList(results)
            return;
          } else {
            let ProductDataobj = [...ReminderListTemp]
            setReminderList(ProductDataobj)
            return;

          }
        }}
      />
      <Provider>
        <ScrollView refreshControl={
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
                <Text style={styles.headertext}>My Reminders</Text>
              </View>
              <TouchableOpacity onPress={() => searchHeaderRef.current.show()}>
                <AntDesign name="search1" size={22} color={Color.black} />
              </TouchableOpacity>
            </View>
            <View style={styles.row5}>
              {/* <View>
                <TouchableOpacity
                  style={styles.alarmbtn}
                  onPress={() => {
                    navigation.push('AddMyReminders', {});
                  }}
                // onPress={() => { GoAddReminder() }}
                >
                  <Ionicons name="alarm" size={18} color="white" />
                  <Text style={styles.alarmtext}>Add</Text>
                </TouchableOpacity>
              </View> */}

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
                  {/* <TouchableOpacity style={styles.alignItems} onPress={() => { FilterByDate(); closePopover(); }}>
                    <MaterialCommunityIcons
                      name="sort"
                      size={20}
                      color={Color.themeblue}
                    />
                    <Text style={styles.filter1}>By Date</Text>
                  </TouchableOpacity> */}
                  <TouchableOpacity style={styles.alignItems} onPress={() => { Isassending ? FilterByDateascending() : FilterByDateDecending(); closePopover(); }}>
                    <MaterialCommunityIcons
                      name={Isassending ? "sort-ascending" : "sort-descending"}
                      size={20}
                      color={Color.themeblue}
                    />
                    <Text style={styles.filter1}>By Date</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.alignItems} onPress={() => {
                    setTimeout(
                      () => {
                        closePopover();
                      },
                      Platform.OS === 'ios' ? 300 : 0,
                    );
                    setTimeout(
                      () => {
                        toggle();
                      },
                      Platform.OS === 'ios' ? 1000 : 0,
                    );

                  }}>
                    <AntDesign name={'copy1'} size={20} color={Color.themeblack} />
                    <Text style={styles.filter1}>Category</Text>
                  </TouchableOpacity>
                </Popover>
              </View>
              <BottomSheet
                visible={visible}
                onBackButtonPress={DiscardCategory}
                onBackdropPress={DiscardCategory}>
                <View style={styles.maincard}>
                  {CategoryList.length > 0 ?
                    <View style={styles.bottomsheet}>
                      <Text style={styles.complaintitletext}>Select Category</Text>
                      <View style={styles.checkboxcontainer}>
                        {/* <CheckBox
                          disabled={false}
                          value={SelectedAllCategory}
                          onValueChange={(e) => setAllcategory(e)}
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
                    <View style={styles.cardcontainer}>
                      <View style={styles.FlatListContainer}>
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
                              {/* <CheckBox
                                disabled={false}
                                value={item.isDeleted}
                                onValueChange={(e) => { CategorycheckBoxupdate(item) }}
                              /> */}
                              <Checkbox.Android
                                status={item.isDeleted ? 'checked' : 'unchecked'}
                                onPress={() => {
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
            <View style={styles.SimilarData}>
              <FlatList
                keyboardDismissMode={'on-drag'}
                data={ReminderList}
                numColumns={mobileView ? 1 : 2}
                renderItem={({ item }) => (
                  <MyReminderItem
                    item={item}
                    onarrowiconPress={() => {
                      navigation.push('MainCategory', {});
                    }}
                    // onPressEdit={() => {
                    //   navigation.push('EditReminders', {});
                    // }}
                    onPressEdit={GoAddReminder}
                    // onPressRemove={(RememberID) => { Deletereminder(RememberID) }}
                    onPressRemove={(RememberID) => { showModalDelete(RememberID) }}
                    onPressImage={(ProductID) => { navigation.push('Mystuff_Detail', { ProductID }) }}
                  />
                )}
                keyExtractor={({ item }, index) => index.toString()}
              />
            </View>
          </View>

        </ScrollView>
      </Provider>
      <Modal
        visible={deletevisible}
        onDismiss={hideModalDelete}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modalheader}>
            <Text style={styles.modalheadertext}>Delete {ReminderDeleteItem?.name} ?</Text>
          </View>
          <View style={styles.modaltext}>
            <Text style={styles.modaltexttext}>do you want to delete {ReminderDeleteItem?.name} ?</Text>
            <View style={styles.flexbutton}>
              <Ripple style={styles.canclebtn} onPress={hideModalDelete}>
                <Text style={styles.textcolor}>Cancel</Text>
              </Ripple>
              <Ripple style={styles.okbtn} onPress={() => { Deletereminder(ReminderDeleteItem), hideModalDelete() }}
              >
                <Text style={styles.textcolor}>OK</Text>
              </Ripple>
            </View>
          </View>
        </View>
      </Modal>
      <Height height={50} />
      <MainTabScreen active='home' />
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
  checkboxcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 17,
    marginVertical: 5,
    width: '50%',
  },
  ButtonContainer: {
    width: '100%',

  },
  buttonText: {
    fontWeight: '600',
    flex: 1,
    fontSize: 16,
  },
  alignItems: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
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
  // checkboxcontainer: {
  //   width: '90%',
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   marginHorizontal: 17,
  //   marginVertical: 5,
  // },
  btnrow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 15,
  },
  buttonContainer3: {
    marginHorizontal: 3,
    marginVertical: 5,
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
  row5: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 15,
  },
  alarmtext: {
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: Color.white,
    lineHeight: 20,
    marginLeft: 5,
  },
  alarmbtn: {
    backgroundColor: Color.themeColor,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow,
    height: 40,
    width: 80,
    borderRadius: 10,
  },
  complaintitletext: {
    fontFamily: 'Poppins-Medium',
    lineHeight: 25,
    color: '#000',
    fontSize: SIZES.font18,
    marginLeft: 15,
    width: '50%',
  },
  complaintext: {
    color: '#fff',
    fontSize: SIZES.font14,
  },
  complainbtn1: {
    backgroundColor: '#05A473',

    paddingVertical: 9,
    paddingHorizontal: 10,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 5,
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
    elevation: 1,
    // marginBottom: 5,
  },
  complainbtn2: {
    backgroundColor: '#FF0100',

    paddingVertical: 9,
    paddingHorizontal: 10,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 5,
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
    elevation: 1,
    // marginBottom: 5,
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
  card: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    paddingLeft: 14,
  },
  filter1: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 22,
    marginVertical: 5,
    marginLeft: 5,
  },
  content: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 120,
  },
  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  talkBubble2: {
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 8.32,
    elevation: 1,
  },
  talkBubble: {
    backgroundColor: 'transparent',
    top: -20,
    // right: 5,
    elevation: 0,
  },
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
    paddingHorizontal: 15,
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

export default MyReminders;
