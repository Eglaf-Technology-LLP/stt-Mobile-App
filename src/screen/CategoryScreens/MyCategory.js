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
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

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
// Constants
import { Color, SIZES } from '../../constants/Constants';
import Loader from '../../components/Loader';
import config from '../../../config';

const MyCategory = ({ navigation }) => {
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

  const [expanded5, setExpanded5] = React.useState(true);

  const handlePress5 = () => setExpanded5(!expanded5);
  const handlePressEditCategory = (CategoryItem) => {
    navigation.navigate('EditCategory', { CategoryItem });
  };


  const [expanded, setExpanded] = React.useState(true);
  const handlePress = () => setExpanded(!expanded);

  const [visible, setVisible] = React.useState(false);
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const [visible1, setVisible1] = React.useState(false);
  const [CategoryList, setCategoryList] = useState([]);
  const [viewLoading, setViewLoading] = useState(false);
  const showModal = () => setVisible1(true);
  const hideModal = () => setVisible1(false);


  const [Issnackbar, setIssnackbar] = React.useState(false);
  const onToggleSnackBar = () => setIssnackbar(!Issnackbar);
  const onDismissSnackBar = () => setIssnackbar(false);
  const [SnackbarMessage, setSnackbarMessage] = useState('');

  const containerStyle = {
    backgroundColor: 'white',
    // padding: 20,
    marginHorizontal: 30,
    borderRadius: 10,
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      GetCategoryList();
      //TempCall();
    });
  }, []);


  const TempCall =()=>{
    debugger;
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
    debugger;
    setCategoryList([]);
    setViewLoading(true);
    AsyncStorage.getItem("UserId")
      .then((value) => {
        value = "620202488a12a21da0b536fe";
        if (value !== "" && value != undefined && value != null) {
          fetch(config.apiUrl + "Category/AppCategoryListwithsubcategory?&searchString=" + "",
            {
              method: "GET",
              headers: {
                'Content-Type': 'application/json',
                "userCompanyID": value,
              },
            })
            .then((resp) => {
              resp.json().then((result) => {
                debugger;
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

  const onDeleteCategory = () => {
    setViewLoading(true);
    AsyncStorage.getItem("UserId")
      .then((value) => {
        value = "620202488a12a21da0b536fe";
        if (value !== "" && value != undefined && value != null) {
          fetch(config.apiUrl + "Category/AppDeleteByUserCompanyId?userCompanyID=" + value,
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
                hideModal();
                setViewLoading(false);
                if (result === true) {
                  setSnackbarMessage("Your All Caregory is Delete ");
                  setIssnackbar(true);
                  GetCategoryList();
                }
                else {
                  setViewLoading(false);
                  setSnackbarMessage(" Your Caregory is Safe ");
                }
              });

            }).catch((error) => {
              hideModal();
              setViewLoading(false);
              setIssnackbar(true);
              setSnackbarMessage(" Your Caregory is Safe ");
            });

        }
        else {
          setViewLoading(false);
          hideModal();
        }

      })

  }

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <Loader visible={viewLoading} />
      <SearchHeader
        ref={searchHeaderRef}
        placeholder="Search..."
        placeholderColor="gray"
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
      <Provider>
        <ScrollView>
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
                    navigation.navigate('AddNewCategory', {});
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
                    onPress={openPopover}>
                    <Entypo
                      name="dots-three-vertical"
                      size={20}
                      color="black"
                    />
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
                    <TouchableOpacity
                      style={styles.filter1}
                      onPress={() => {
                        closePopover();
                        showModal();
                      }}>
                      <Text style={styles.MainTitle}>Delete All</Text>
                    </TouchableOpacity>

                    <List.Section>
                      <List.Accordion
                        title="Edit"
                        titleStyle={styles.MainTitle}
                        style={styles.sidebarItem}>
                        {
                          CategoryList.length > 0 ?
                            CategoryList.map((item) => (
                              <List.Item
                                title={item.name}
                                onPress={() => {
                                  closePopover();
                                  handlePressEditCategory(item);
                                }}
                              />
                            ))
                            : <></>
                        }

                        {/* <List.Item
                          onPress={handlePressTShirt}
                          title="My self"

                        />
                        <List.Item onPress={handlePressTShirt} title="House" />
                        <List.Item
                          onPress={handlePressTShirt}
                          title="Children"
                        />
                        <List.Item onPress={handlePressTShirt} title="Mama" /> */}
                      </List.Accordion>
                    </List.Section>
                  </Popover>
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
                            navigation.navigate('HomeScreen');
                          }}
                        /> */}
                        {item.subCategoryModelList.map((subCategory) => (
                          <List.Item style={styles.liststyle} style={{}} title={subCategory.name} />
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
                <Button style={styles.okbtn} onPress={(e) => { onDeleteCategory() }}>
                  <Text style={styles.textcolor}>OK</Text>
                </Button>
              </View>
            </View>
          </View>
        </Modal>
      </Provider>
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
    </SafeAreaView>


  );
};
const styles = StyleSheet.create({
  maintitle: {
    fontSize: 16,
    color: Color.black,
    fontFamily: 'Poppins-Medium',
    lineHeight: 23,
  },
  liststyle: {
    paddingVertical: 0,
    color: Color.black,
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
