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
  TextInput,
  Dimensions,
  // Share,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Share from 'react-native-share';
// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { MyReminderItem } from '../../components/SavedProductItem';
import { ScanHistoryItem } from '../../components/ScanHistoryItem';
import Fabbutton from '../../components/Fabbutton';
import Loader from '../../components/Loader';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import { Badge, Modal, Button } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import {
  Popover,
  usePopover,
  PopoverController,
} from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, Shadow, SIZES, numberoftext } from '../../constants/Constants';
import { deleteQrCodeScanHistory, getallQrCodeScanhistory, updateQrCodeScanHistoryIsWishList, updateQrCodeScanHistoryhistoryName } from '../../app/Api/ScanHistoryApi/api';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { baseURL } from '../../../config';
import moment from 'moment';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import { Buffer } from 'buffer';
// const utf8 = require('utf8');
// let binaryToBase64 = require('binaryToBase64');

const DEVICE_WIDTH = Dimensions.get(`window`).width;


const ScanHistory = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack();
  };
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox

  // modal
  const [editnamevisible, seteditvisible] = React.useState(false);
  const [deletevisible, setdeletevisible] = React.useState(false);
  const [viewLoading, setViewLoading] = useState(false);
  const [ScanData, setscandata] = useState(null)
  const [Histroyname, setHistroyname] = useState('')
  const [HistroynameError, setHistroynameError] = useState('')
  const [CItem, setCItem] = useState(null)
  const [Subitem, setSubitem] = useState(null)
  const [SelectedElement, setSelectedElement] = React.useState([]);
  const [SelectedElementurlandid, setSelectedElementurlandid] = React.useState([]);
  console.log("setSelectedElementurlandid=>", SelectedElementurlandid.length)

  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
  };
  useEffect(() => {
    GetallQrCodeScanhistory();
    const unsubscribe = navigation.addListener('focus', () => {
      GetallQrCodeScanhistory();

    });

    return unsubscribe;
  }, [user?.id]);
  //   endmodal

  // Popover

  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();

  // Share
  const onShare = async (items) => {
    console.log("items =", items)
    try {
      const result = await Share.open({
        url: items,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const onPressShare = async (items) => {
    console.log("items =", items)

    let historyItem = [...SelectedElementurlandid]

    let ShareItem = await historyItem.map((x => x.url));

    let filesheritem = [];
    ShareItem.map(async (item) => {
      // let test = Buffer.from(item, 'utf-8').toString('base64')
      // console.log("url1-> ", encodedAuth)
      // let test2 = Buffer.from(test, 'base64').toString('utf8')
      // console.log("url2-> ", test2)
      filesheritem.push(item)
    })
    // console.log("historyitrm =", historyItem)
    // console.log("test=>", ShareItem)
    // let temp = []
    // let tempstring = "";
    // historyItem.map((item, i) => {
    //   temp.push(item.url)
    // })
    // console.log("temp=>", temp)
    //console.log("i" ,i)

    // temp.push("file://"+item.url)
    // temp.push({url: "data:<data_type>/<file_extension>;base64,<base64_data>"})
    // temp.push(item.url)
    // if(i === 0){
    //   tempstring += item.url;
    // }
    // else{
    //   tempstring += ","+ item.url;
    // }
    console.log("filesheritem=>", filesheritem)
    try {
      const result = await Share.open({
        urls: filesheritem,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
        } else {
        }
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {
      alert(error.message);
    }
    return Promise.resolve();
  };

  //   search
  const searchHeaderRef = React.useRef(null);
  const [ProductData, setProductData] = useState([]);
  console.log("Data1234=>", ProductData)
  const [allHistoryDataList, setAllHistoryDataList] = useState([])


  const GetallQrCodeScanhistory = () => {
    if (user !== null && user !== "" && user !== undefined) {
      console.log("Starttime =", new Date().getMinutes() +
        '' + new Date().getSeconds())
      setViewLoading(true);
      getallQrCodeScanhistory(user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          setViewLoading(false);
          console.log("response.data=>",res.data)
          if (res.data !== null) {
            console.log("Endtime =", new Date().getMinutes() +
              '' + new Date().getSeconds())
            let Data = res.data?.sort((a, b) => Date.parse(a?.currentDate) - Date.parse(b?.currentDate)).reverse()
            console.log("Endtime163 =", new Date().getMinutes() +
              '' + new Date().getSeconds())
            setProductData(Data)

          }

        });
    }
  }
  const OnHeartClick = (items) => {
    console.log("items-", items)
    if (items !== null && items !== "" && items !== undefined) {
      if (user !== null && user !== "" && user !== undefined) {
        let iswislist = false;
        if (items?.isMyWishList === false) {
          iswislist = true;
        }
        updateQrCodeScanHistoryIsWishList(user?.id, items?._id, iswislist, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("updatemy res.data", res.data)
            if (res.data?.responseType === "Success") {
              GetallQrCodeScanhistory()

            }

          })
          .catch((err) => {
            console.log("156", err)
          })
      }
      else {
        console.log("usernotFound")
      }
    } else {
      console.log("item not found")
    }
  }
  const OnDeleteClick = () => {
    if (ScanData !== null && ScanData !== "" && ScanData !== undefined) {
      if (user !== null && user !== "" && user !== undefined) {
        setViewLoading(true)
        deleteQrCodeScanHistory(user?.id, ScanData?._id, auth0Tokeninfo?.accessToken)
          .then((res) => {
            hideModalDelete()
            console.log("updatemy res.data", res.data)
            if (res.data?.responseType === 'Success') {
              GetallQrCodeScanhistory()
            }

          })
          .catch((err) => {
            console.log("156", err)
            hideModalDelete()
          })
      }
      else {
        console.log("usernotFound")
        setViewLoading(false)
      }
    } else {
      console.log("item not found")
    }
  }

  const OnhistoryNamechanged = () => {
    if (Histroyname === null || Histroyname === "" || Histroyname === undefined) {
      setHistroynameError("Please enter your name")
      return;
    }
    if (ScanData !== null && ScanData !== "" && ScanData !== undefined) {
      if (user !== null && user !== "" && user !== undefined) {
        updateQrCodeScanHistoryhistoryName(user?.id, ScanData?._id, Histroyname, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("updatemy res.data", res.data)
            if (res.data?.responseType === 'Success') {
              HideModalEdit()
              seteditvisible(false)
              GetallQrCodeScanhistory()
            }
            else {
              console.log("207", res.data?.message)
            }

          })
          .catch((err) => {
            console.log("212", err)
          })

      }

    }
    else {
      console.log("usernotFound")
    }
  }

  const showModalDelete = (items) => {
    console.log("items-", items?._id)
    setscandata(items)
    setdeletevisible(true)
  }
  const onscanClickScanDetail = (items) => {
    console.log("items-", items)

    let Url = items?.url;
    let SID = items?._id;
    let UrlName = items?.historyName
    // let ScanImage = baseURL + items?.scanImage
    let ScanImage = '';
    navigation.navigate('ScanDetail', { SID: SID, Url: Url, UrlName: UrlName, ScanImage: ScanImage });
  }

  const showModalEdit = (items) => {
    console.log("itemsEdit-", items?._id)
    setscandata(items)
    setHistroyname(items?.historyName)
    seteditvisible(true)
  }
  const HideModalEdit = () => {
    setscandata(null)
    seteditvisible(false)
  }
  const onchangedhistroyname = (e) => {
    // console.log("e=", e.nativeEvent.text)
    setHistroynameError('')
    setHistroyname(e.nativeEvent.text)
  }

  const hideModalDelete = () => {
    setscandata(null)
    setdeletevisible(false)
  }


  // console.log("SelectedElement", SelectedElement.length)
  const selectedElement = (item) => {
    let CategoryIds = [...SelectedElement]
    let selectedElementurlandid = [...SelectedElementurlandid]
    let test = CategoryIds.includes(item?._id);
    console.log("test314=>", test)
    if (test === false) {
      CategoryIds.push(item?._id)
      selectedElementurlandid.push(item)
    }
    else {
      console.log("item?._id=>", item?._id)
      // CategoryIds.pop(item?._id)
      CategoryIds = CategoryIds.filter(x => x !== item?._id)
      selectedElementurlandid.pop(item)
    }
    setSelectedElement(CategoryIds)
    setSelectedElementurlandid(selectedElementurlandid)
    // return Promise.resolve();

    // let AllProductData = [...ProductData]
    // if (AllProductData.length > 0) {
    //   AllProductData.map((items, i) => {
    //     items.qrCodeScanHistoryList.map((itemobj) => {
    //       if (item._id === itemobj._id) {
    //         if (itemobj.isDeleted === true) {
    //           CategoryIds.pop(itemobj);
    //           itemobj.isDeleted = false;
    //         } else {
    //           CategoryIds.push(itemobj);
    //           itemobj.isDeleted = true;
    //         }
    //       }
    //     })
    //   })
    //   setSelectedElement(CategoryIds)
    //   setProductData(AllProductData)
    // }
  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <Loader visible={viewLoading} />
      <ScrollView nestedScrollEnabled={true} >
        <View>
          <View style={styles.header}>
            <Ripple style={styles.backarrow} onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View style={styles.icontext}>
              <Text style={styles.headertext}>Scan History</Text>
            </View>
            <View>
              {SelectedElement.length > 0 ?
                <TouchableOpacity style={styles.iconcontainer}
                  onPress={() => { onPressShare(SelectedElement); }}>
                  <FontAwesome name="share-alt" size={18} color={Color.greybtn} />
                  <Text style={styles.text}>Share</Text>
                </TouchableOpacity>
                : <></>}
            </View>
          </View>
          <View>
            {
              ProductData.length > 0 && ProductData.map((items, i) => (
                <>
                  {items?.qrCodeScanHistoryList.length && items?.qrCodeScanHistoryList !== null ?

                    <>
                      <View style={{ justifyContent: 'space-between', flexDirection: 'row' }} key={'main' + i}>
                        <View style={styles.HeaderTitle} key={"Date" + i}>
                          <Text style={styles.LabelText}>{(moment(items?.currentDate).calendar()).split("at")[0]}</Text>
                        </View>

                      </View>
                      <View style={styles.SimilarData} key={'sub' + i}>
                        {
                          items?.qrCodeScanHistoryList.map((itemhistorydata, index) => (
                            <ScanHistoryItem
                              tracksViewChanges={false}
                              key={'subitem' + index}
                              item={itemhistorydata}
                              onPressdelete={() => {
                                // showModal();
                                showModalDelete(itemhistorydata);
                              }}
                              onscanClick={() => {
                                onscanClickScanDetail(itemhistorydata)
                                // navigation.navigate('ScanDetail', {});

                              }}
                              onPressedit={() => {
                                // navigation.navigate('ScanDetail', {});
                                showModalEdit(itemhistorydata)
                              }}
                              onPressShare={() => { onShare(itemhistorydata?.url) }}
                              onPressSave={() => {
                                // navigation.navigate('SaveQrCode', {});
                                navigation.navigate('AddNew', { CItem, Subitem });
                              }}
                              // OnHeartClick={() => { OnHeartClick(itemhistorydata); }}
                              selectedelement={selectedElement}
                              SelectedElement={SelectedElement}
                            />

                          ))
                        }
                      </View>


                      {/* <View style={styles.SimilarData} key={"item" + i}>
                        <FlatList
                          keyboardDismissMode={'on-drag'}
                          data={items?.qrCodeScanHistoryList}
                          renderItem={({ item }) => (
                            <ScanHistoryItem
                              item={item}
                              onPressdelete={() => {
                                // showModal();
                                showModalDelete(item);
                              }}
                              onscanClick={() => {
                                onscanClickScanDetail(item)
                                // navigation.navigate('ScanDetail', {});

                              }}
                              onPressedit={() => {
                                // navigation.navigate('ScanDetail', {});
                                showModalEdit(item)
                              }}
                              onPressShare={() => { onShare(item?.url) }}
                              onPressSave={() => {
                                // navigation.navigate('SaveQrCode', {});
                                navigation.navigate('AddNew', { CItem, Subitem });
                              }}
                              OnHeartClick={() => { OnHeartClick(item); }}
                              selectedelement={selectedElement}
                              SelectedElement={SelectedElement}
                            />
                          )}
                          keyExtractor={({ item }, index) => index.toString()}
                        />
                      </View> */}
                    </>
                    : <></>
                  }
                </>
              ))
            }

          </View>


        </View>
      </ScrollView>

      <Fabbutton />
      {/* modal */}
      <Modal
        visible={deletevisible}
        onDismiss={hideModalDelete}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modalheader}>
            <Text style={styles.modalheadertext}>Delete ?</Text>
          </View>
          <View style={styles.modaltext}>
            <Text style={styles.modaltexttext}>do you want to delete?</Text>
            <View style={styles.flexbutton}>
              <Ripple style={styles.canclebtn} onPress={hideModalDelete}>
                <Text style={styles.textcolor}>Cancel</Text>
              </Ripple>
              <Ripple style={styles.okbtn} onPress={OnDeleteClick}>
                <Text style={styles.textcolor}>OK</Text>
              </Ripple>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        visible={editnamevisible}
        onDismiss={HideModalEdit}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modaltext}>
            <View styles={styles.ColInput}>
              <Text style={styles.labelInput}>Enter New Name</Text>
              <TextInput placeholder="Enter New Name" style={styles.Textbox} value={Histroyname}
                onChange={(e) => { onchangedhistroyname(e) }} maxLength={30} />
              <Text style={{ ...numberoftext, right: 10 }}>{Histroyname.length}/30</Text>
            </View>
            {HistroynameError.length > 0 ? <Text style={{ color: 'red' }}>{HistroynameError}</Text> : <></>}
            <View style={styles.flexbutton}>
              <Button style={styles.modalcanclebtn} onPress={() => {
                setHistroynameError('');
                setHistroyname('');
                HideModalEdit();
              }}>
                <Text style={styles.modalcanceltext}>Cancel</Text>
              </Button>
              <Button style={styles.modalokbtn} onPress={OnhistoryNamechanged}>
                <Text style={styles.modaloktext}>OK</Text>
              </Button>
            </View>
          </View>
        </View>
      </Modal>
      <Height height={50} />
      <MainTabScreen active='home' />
      {/* Endmodal */}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({

  textcolor: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 22,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 19,
    marginTop: 5,
    marginBottom: 0,
    marginHorizontal: 15,
    alignContent: 'center',
  },
  Textbox: {
    marginHorizontal: 17,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
    width: '90%',
    color: Color.black,
  },
  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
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
  modalcanclebtn: {
    marginTop: 20,
    padding: 0,
    marginRight: 10,
    color: 'black',
    backgroundColor: Color.themeColor,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  modalcanceltext: {
    color: Color.white,
  },
  modaloktext: {
    color: Color.themeColor,
  },
  modalokbtn: {
    borderWidth: 0.5,
    backgroundColor: Color.white,
    marginTop: 20,
    paddingVertical: 0,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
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
  modaltext: {
    padding: 15,
  },
  modalheader: {
    backgroundColor: 'red',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  LabelText: {
    color: Color.themeblack,
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 7,
    marginVertical: 4,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Regular',
  },
  checkboxcontainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 17,
    marginVertical: 5,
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
  row5: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
    paddingHorizontal: 15,
  },
  alarmtext: {
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 5,
    fontSize: SIZES.font16,
    color: 'white',
  },
  alarmbtn: {
    backgroundColor: '#05A473',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: 'black',
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.8,
    shadowRadius: 2.92,
    elevation: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
  },
  complaintitletext: {
    fontFamily: 'Poppins-Medium',
    lineHeight: 25,
    color: '#000',
    fontSize: SIZES.font18,
    marginLeft: 10,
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
  },
  filter1: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 19,
    marginVertical: 3,
  },
  content: {
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 110,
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
    backgroundColor: Color.white,
    marginHorizontal: 15,
    ...Shadow,
    borderRadius: 10,
  },
  text: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 20,
    marginLeft: 10,
  },
  iconcontainer: {
    // backgroundColor: Color.white,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    height: 40,
    // width: 80,
    borderRadius: 10,
    backgroundColor: Color.gray,
    borderRadius: 10,
    paddingHorizontal: 7
  },
});

export default ScanHistory;
