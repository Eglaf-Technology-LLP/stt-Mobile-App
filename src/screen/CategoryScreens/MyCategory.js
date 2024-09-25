import React, { useState, useEffect } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  SearchBar,
  TextInput,
  ScrollView,
  Pressable,
  Platform
} from 'react-native';
// import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { Button, Menu, Divider, Provider, Modal, List, Snackbar } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
// Constants
import { Color, mobileView, Shadow, SIZES } from '../../constants/Constants';
import Loader from '../../components/Loader';
import { deleteallCategory, getallCategory, getallCategorywithsubCategory } from '../../app/Api/CategoryApi/api';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';

const MyCategory = ({ route }) => {
  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // console.log("auth0Tokeninfo",auth0Tokeninfo)
  const [isRefresh, SetIsRefresh] = useState(false)
  const [visible1, setVisible1] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [CategoryList, setCategoryList] = useState([]);
  const [CategoryListtempSearch, setCategoryListtempSearch] = useState([]);
  const [viewLoading, setViewLoading] = useState(false);
  const [Issnackbar, setIssnackbar] = React.useState(false);
  const [searchString, setsearchString] = useState("");
  const onToggleSnackBar = () => setIssnackbar(!Issnackbar);
  const onDismissSnackBar = () => setIssnackbar(false);
  const [SnackbarMessage, setSnackbarMessage] = useState('');
  const showModal = () => {
    setTimeout(
      () => {
        setVisible1(true)
      },
      Platform.OS === 'ios' ? 300 : 0,
    );
  };
  const hideModal = () => setVisible1(false);
  const searchHeaderRef = React.useRef(null);
  const backButtonClick = () => {
    navigation.goBack()
  }
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();

  const handlePressEditCategory = (CategoryItem) => {
    navigation.push('EditCategory', { CategoryItem });
  };

  const containerStyle = {
    backgroundColor: 'white',
    // padding: 20,
    marginHorizontal: 30,
    borderRadius: 10,
    width: mobileView ? '90%' : 400,
    alignSelf: 'center',
  };


  useEffect(() => {
    GetCategoryList();
    const unsubscribe = navigation.addListener('focus', () => {
      GetCategoryList();
      //TempCall();
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    GetCategoryList();
  }, [searchString]);
  const TempCall = () => {
    fetch("https://api.getaddress.io/find/EC2A2EW/1?api-key=33Q1_bbrK02fE3ib0Z5cgg34408",
      {
        method: "GET",
        headers: {
          'Content-Type': 'application/json',
        },
      })
      .then((resp) => {
        resp.json().then((result) => {
          debugger;

        });

      }).catch((error) => {
        debugger;
      });
    debugger;

  }
  const GetCategoryList = () => {
    setCategoryList([]);
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(false);
      console.log("user=>", user?.id)
      getallCategorywithsubCategory(user?.id, searchString, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // console.log("responsew>546=>",res?.data)
          setViewLoading(false);
          setCategoryList(res.data);
          setCategoryListtempSearch(res.data)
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

  const onDeleteCategory = () => {
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      console.log("user=>", user?.id)
      deleteallCategory(user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // console.log("respoanse",res.data)
          if (res?.data?.responseType === "Success") {
            setViewLoading(false);
            GetCategoryList();
            setSnackbarMessage("Deleted Successfully")
            setIssnackbar(true);
          }
          else {
            setSnackbarMessage('File Not Deleted')
            setIssnackbar(true);
          }
        })
        .catch((err) => {
          console.log(err)
          setViewLoading(false);
        })
    }
    else {
      setViewLoading(false);
    }
  }

  const showModalPop = () => {
    setTimeout(
      () => {
        setVisible(!visible)
      },
      Platform.OS === 'ios' ? 300 : 0,
    );
  };
  const hideModalpop = () => setVisible(false);
  return (
    <SafeAreaView style={MainStyle.safeAreaView} >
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
        onHide={() => {
          // console.log(`Hide Search Header`);
          let ProductDataobj = [...CategoryListtempSearch]
          setCategoryList(ProductDataobj)
        }}
        onClear={() => {
          console.log(`Clearing input!`);
          let ProductDataobj = [...CategoryListtempSearch]
          setCategoryList(ProductDataobj)
        }}
        onGetAutocompletions={async text => {
          if (text) {
            let ProductDataobj = [...CategoryListtempSearch]

            const results = ProductDataobj.filter((user) => {
              console.log("user=>", user)
              return user.name.toLowerCase().startsWith(text.toLowerCase());
            });
            setCategoryList(results)
            return;
          } else {
            console.log("text", text)
            let ProductDataobj = [...CategoryListtempSearch]
            setCategoryList(ProductDataobj)
            return;

          }
        }}
      />
      <Provider >
        <ScrollView onTouchEnd={hideModalpop}>
          <View>
            <View style={styles.header}>
              <Ripple
                style={styles.backarrow}
                onPress={backButtonClick}>
                <AntDesign name="arrowleft" size={21} color={Color.black} />
              </Ripple>

              <View style={styles.icontext}>
                <Text style={styles.headertext}>My Categories</Text>
              </View>
              <View style={styles.icon}>
                <TouchableOpacity
                  onPress={() => searchHeaderRef.current.show()}
                >
                  <Feather
                    name="search"
                    size={22}
                    color="black"
                    style={styles.margin}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    navigation.push('AddNewCategory', {});
                  }}>
                  <Feather
                    name="plus"
                    size={24}
                    color="black"
                    style={styles.margin}
                  />
                </TouchableOpacity>
                <View>
                  <TouchableOpacity
                    style={styles.filterbtn}
                    ref={touchableRef}
                    onPress={showModalPop}>
                    <Entypo
                      name="dots-three-vertical"
                      size={20}
                      color="black"
                    />
                  </TouchableOpacity>

                  {/* <Popover
                    contentStyle={styles.content}
                    arrowStyle={styles.arrow}
                    placement="bottom"
                    backgroundStyle={styles.background}
                    visible={popoverVisible}
                    onClose={closePopover}
                    fromRect={popoverAnchorRect}
                    supportedOrientations={['portrait', 'landscape']}
                  >
                    <TouchableOpacity
                      style={styles.filter1}
                      onPress={() => {
                        closePopover();
                        showModal();
                      }}>
                      <Text style={styles.MainTitle}>Delete All</Text>
                    </TouchableOpacity>
                    <List.Section >
                      <List.Accordion
                        title="Edit"
                        style={styles.sidebarItem}>
                        <View style={{ flex: 1, maxHeight: 300, zIndex: 1 }}>
                          <ScrollView contentContainerStyle={{ flexGrow: 1 }} >
                            {
                              CategoryList.length > 0 ?
                                CategoryList.map((item, i) => (
                                  <List.Item
                                    key={i}
                                    title={item.name}
                                    onPress={() => {
                                      closePopover();
                                      handlePressEditCategory(item);
                                    }}
                                  />
                                ))
                                : <></>
                            }
                          </ScrollView >
                        </View>
                      </List.Accordion>
                    </List.Section>

                  </Popover> */}
                </View>
              </View>
            </View>
            <View>
              <List.Section style={styles.color1}>
                {
                  CategoryList.length > 0 ?
                    CategoryList.map((item) => (
                      <List.Accordion
                        style={styles.color}
                        title={item.name}
                        titleStyle={styles.maintitle}
                        left={props => (
                          <View {...props} style={styles.Wbg}>
                            <Text style={styles.Wtext}>{item.name.charAt(0).toUpperCase()}</Text>
                          </View>
                        )}>
                        {/* <List.Item
                          style={styles.liststyle}
                          title={item.name}
                          onPress={() => {
                            navigation.push('HomeScreen');
                          }}
                        /> */}
                        {item.subCategoryModelList.map((subCategory) => (
                          <List.Item style={styles.listcontainer} titleStyle={styles.liststyle} title={subCategory.name} />
                        ))}
                      </List.Accordion>
                    ))
                    : <></>
                }
              </List.Section>
            </View>
          </View>
        </ScrollView>
        <Modal
          visible={visible1}
          onDismiss={hideModal}
          contentContainerStyle={containerStyle}>
          <View>
            <View style={styles.modalheader}>
              <Text style={styles.modalheadertext}>Delete ?</Text>
            </View>
            <View style={styles.modaltext}>
              <Text style={styles.modaltexttext}>
                do you want to delete all category?
              </Text>
              <View style={styles.flexbutton}>
                <Button style={styles.canclebtn} onPress={hideModal}>
                  <Text style={styles.textcolor}>Cancel</Text>
                </Button>
                <Button style={styles.okbtn} onPress={(e) => { hideModal(), onDeleteCategory() }}>
                  <Text style={styles.textcolor}>OK</Text>
                </Button>
              </View>
            </View>
          </View>
        </Modal>
      </Provider>
      {visible ?
        <View style={{ top: 50, right: 10, position: 'absolute', zIndex: 999, }}  >
          <View style={{ top: -12, right: 5, position: 'absolute', zIndex: 999 }}><Text style={{ ...Shadow, }}><AntDesign name="caretup" size={21} color={Color.white} /></Text></View>
          <View style={[styles.content, { ...Shadow, }]}>
            <TouchableOpacity
              style={styles.filter1}
              onPress={() => {
                hideModalpop();
                showModal();
              }}>
              <Text style={styles.MainTitle}>Delete All</Text>
            </TouchableOpacity>
            <List.Section >
              <List.Accordion
                title="Edit"
                style={styles.sidebarItem}>
                <ScrollView style={{ maxHeight: 300 }} contentContainerStyle={{ flexGrow: 1 }} >
                  {
                    CategoryList.length > 0 ?
                      CategoryList.map((item, i) => (
                        <List.Item
                          key={i}
                          title={item.name}
                          onPress={() => {
                            hideModalpop();
                            handlePressEditCategory(item);
                          }}
                        />
                      ))
                      : <></>
                  }
                </ScrollView >
              </List.Accordion>
            </List.Section>
          </View>

        </View>
        : <></>}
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
      <Height height={50} />
      <MainTabScreen active='home' />
    </SafeAreaView >


  );
};
const styles = StyleSheet.create({
  maintitle: {
    fontSize: 16,
    color: Color.black,
    fontFamily: 'Poppins-Medium',
    lineHeight: 23,
  },

  listcontainer: {
    height: 40,
    paddingVertical: 0,
    justifyContent: 'center',
  },
  liststyle: {

    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
  },
  backarrow: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    // elevation: 6,
    paddingLeft: 10,
    paddingRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
    ...Shadow,
  },
  headertext: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },
  icontext: {
    justifyContent: 'center',
    flexDirection: 'row',
  },
  color1: {
    // backgroundColor: 'white',
    marginHorizontal: 10,
    borderRadius: 10,
    marginVertical: 10,
  },
  color: {
    backgroundColor: Color.themebg,
    // borderBottomWidth:0.4,
    // borderColor:Color.ColorGrayBox,

  },
  delettext: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 18,
    marginLeft: 5,
  },
  sidebarItem: {
    paddingVertical: 0,
    marginTop: 0,
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  mainWrapper: {
    height: '100%',
    width: '100%',
    backgroundColor: Color.white,
    paddingBottom: 60,
  },
  container: {
    backgroundColor: Color.white,
    height: '100%',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  // MainTitle: {
  //   fontSize: 15,
  //   fontFamily: 'Poppins-Regular',
  //   color: Color.themeblack,
  //   lineHeight: 18,
  // },
  SubTitle: {
    color: '#1A1A1A',
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    // height: 20,
    // alignContent: 'center',
    // justifyContent: 'center',
  },

  filter1: {
    paddingHorizontal: 17,
    paddingTop: 15,
    paddingBottom: 8,
  },
  content: {
    padding: 0,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 150,
    maxHeight: 400,
  },
  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  textcolor: {
    color: Color.black,
    fontSize: SIZES.font12,
  },
  canclebtn: {
    borderWidth: 0.5,
    borderColor: 'black',
    marginTop: 20,
    padding: 0,
    marginRight: 10,
    color: 'black',
  },
  okbtn: {
    borderWidth: 0.5,
    backgroundColor: Color.gray,
    marginTop: 20,
    paddingVertical: 0,
  },
  modaltexttext: {
    fontSize: 18,
    color: 'black',
  },

  modalheadertext: {
    fontSize: 15,
    color: Color.white,
    fontFamily: 'Poppins-SemiBold',
    lineHeight: 20,
  },
  flexbutton: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modaltext: {
    padding: 10,
  },
  modalheader: {
    backgroundColor: 'red',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  margin: {
    marginHorizontal: 9,
  },
  icontext: {
    fontSize: 20,
  },
  icon: {
    flexDirection: 'row',
  },
  header: {
    flexDirection: 'row',
    height: 49,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
    paddingLeft: 20,
    paddingRight: 15,
  },
  Wtext: {
    fontSize: 15,
    color: 'white',
    fontFamily: 'Poppins-SemiBold',
    lineHeight: 20,
  },
  Wbg4: {
    height: 37,
    width: 37,
    backgroundColor: '#AF0020',
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Wbg3: {
    height: 37,
    width: 37,
    backgroundColor: '#888888',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Wbg2: {
    height: 37,
    width: 37,
    backgroundColor: '#89CA00',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Wbg1: {
    height: 37,
    width: 37,
    backgroundColor: '#FF2B1E',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Wbg1: {
    height: 37,
    width: 37,
    backgroundColor: '#FF2B1E',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Wbg: {
    height: 37,
    width: 37,
    backgroundColor: '#F2CF18',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    backgroundColor: Color.white,
    height: '100%',
  },
});

export default MyCategory;
