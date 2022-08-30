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
  Share,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { MyReminderItem } from '../../components/SavedProductItem';
import { ScanHistoryItem } from '../../components/ScanHistoryItem';
import Fabbutton from '../../components/Fabbutton';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
// import QRCode from 'react-native-qrcode-svg';

// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
  HorizontalButton,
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
import { getMystuffByID, updatemyMyWishList } from '../../app/Api/MyStuffApi/api';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// import { createQrCodeScanhistory } from '../app/Api/ScanHistoryApi/api';
import { createQrCodeScanhistory, getByIDQrCodeScanhistory, updateQrCodeScanhistory, updateQrCodeScanHistoryhistoryName, updateQrCodeScanHistoryIsWishList } from '../../app/Api/ScanHistoryApi/api';

const DEVICE_WIDTH = Dimensions.get(`window`).width;

const ScanDetail = ({ route }) => {
  const [ScanHistoryCreate, setScanHistoryCreate] = useState(route.params)
  console.log('ScanHistoryCreate=>', ScanHistoryCreate)
  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const { Url, SID } = route.params
  console.log(" route.params", route.params)
  const [TodayDate, setTodayDate] = useState(moment(new Date()).format('DD-MM-YYYY'))
  const [TodayTime, setTodayTime] = useState(moment(new Date()).format('hh:mm'))
  const backButtonClick = () => {
    navigation.goBack();
  };
  const [Histroyname, setHistroyname] = useState('URL')
  const [HistroynameError, setHistroynameError] = useState('')
  const [editnamevisible, seteditvisible] = React.useState(false);
  const [Qrcodescannerdetails, setQrcodescannerdetails] = React.useState(null);
  const [HeartActive, setHeartActive] = useState(true);
  const editnameshowModal = () => seteditvisible(true);
  const editnamehideModal = () => seteditvisible(false);
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
  };

  useEffect(() => {
    GetQrCodeScanhistory();
    // GetCreateScanHistoryDetails();
    const unsubscribe = navigation.addListener('focus', () => {
      // GetQrCodeScanhistory();

    });

    return unsubscribe;
  }, []);
  const GotoSaveProduct = (ProductDetail) => {
    console.log("ProductDetailvcxbvx", ProductDetail)
    navigation.navigate('AddNew', { ProductDetail });
  }
  // const OnHeartClick = () => {
  //   if (HeartActive === true) {
  //     setHeartActive(false);
  //   } else {
  //     setHeartActive(true);
  //   }
  // };
  // const CreateQrCodeScanhistory = () => {
  //   if (user !== null && user !== "" && user !== undefined) {
  //     console.log('user=>', user?.id)
  //     var ScanhistoryModel = {
  //       "UserCompanyID": user?.id,
  //       "QrCodeID": "",
  //       "Latitude": "Lat123",
  //       "Longitude": 'Log123',
  //       "City": "City123",
  //       "County": "county123",
  //       "Country": "country13",
  //       'Postcode': ScanHistoryCreate?.Url,
  //       'DeviceOS': Platform.OS === "ios" ? 'android' : 'ios',
  //       'IsSavedToSTT': false,
  //       // 'scanDate': new Date(),
  //       'TargetID': ScanHistoryCreate?.ProductID,
  //       'TargetType': ScanHistoryCreate?.Qrcodetype,
  //       'IsDeleted': false,
  //       'CreatedBy': user?.id,
  //       'UpdatedBy': user?.id,
  //       'CreatedDate': new Date(),
  //       'UpdatedDate': new Date(),
  //       'IsMyWishList': false,
  //       'HistoryName': "URL",
  //       'URL': ScanHistoryCreate?.Url
  //     }
  //     console.log("ScanhistoryModel=>", ScanhistoryModel)

  //     createQrCodeScanhistory(user?.id, ScanhistoryModel, "")
  //       .then((res) => {
  //         console.log("updatemy res.data", res.data)
  //         if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
  //           let SID = res.data?._id
  //           // navigation.navigate('ScanDetail', { Url, SID })
  //           navigation.navigate('Product_Detail', { ProductID })
  //         }
  //         else {
  //           navigation.navigate('SideDrower')
  //         }

  //       })
  //       .catch((err) => {
  //         console.log(err)
  //         navigation.navigate('SideDrower')
  //       })
  //   }
  //   else {
  //     console.log("usernotFound")
  //     navigation.navigate('SideDrower')
  //   }
  // }

  const GetQrCodeScanhistory = () => {
    if (user !== null && user !== "" && user !== undefined) {
      if (SID !== null && SID !== undefined && SID !== "") {
        getByIDQrCodeScanhistory(user?.id, SID, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("ScenData", res.data)
            if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
              setQrcodescannerdetails(res.data)
            }

          })
          .catch((err) => {
            console.log(err)
          })
      }
      else {
        console.log("SID Not Found")
      }
    }
    else {
      console.log("User Not Found")
    }


  }
  // share
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: Url,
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
  const OnHeartClick = () => {
    if (user !== null && user !== "" && user !== undefined) {
      if (Qrcodescannerdetails !== null && Qrcodescannerdetails !== undefined && Qrcodescannerdetails !== "") {
        let iswislist = false;
        if (Qrcodescannerdetails?.isMyWishList === false) {
          iswislist = true;
        }
        updateQrCodeScanHistoryIsWishList(user?.id, SID, iswislist, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("updatemy res.data", res.data)
            if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
              GetQrCodeScanhistory()

            }

          })
          .catch((err) => {
            console.log("156", err)
          })
      }

    }
    else {
      console.log("usernotFound")
    }
  }
  const onchangedhistroyname = (e) => {
    console.log("e=", e.nativeEvent.text)
    setHistroynameError('')
    setHistroyname(e.nativeEvent.text)
  }
  const OnhistoryNamechanged = () => {
    if (Histroyname === null || Histroyname === "" || Histroyname === undefined) {
      setHistroynameError("Please enter your name")
      return;
    }
    if (SID !== null && SID !== "" && SID !== undefined) {
      if (user !== null && user !== "" && user !== undefined) {
        if (Qrcodescannerdetails !== null && Qrcodescannerdetails !== undefined && Qrcodescannerdetails !== "") {
          updateQrCodeScanHistoryhistoryName(user?.id, SID, Histroyname, auth0Tokeninfo?.accessToken)
            .then((res) => {
              console.log("updatemy res.data", res.data)
              if (res.data?.responseType === 'Success') {
                seteditvisible(false)
                GetQrCodeScanhistory()

              }

            })
            .catch((err) => {
              console.log("156", err)
            })
        }
      }

    }
    else {
      console.log("usernotFound")
    }
  }
  const onOpen = () => {
    if (Qrcodescannerdetails?.targetID !== null && Qrcodescannerdetails?.targetID !== "" && Qrcodescannerdetails?.targetID !== undefined) {
      let ProductID = Qrcodescannerdetails?.targetID;
      console.log("ProductID=>", ProductID)
      navigation.navigate('Product_Detail', { ProductID })
    }
    else {
      let ProductID = null;
      navigation.navigate('Product_Detail', { ProductID })
    }
  }
  const GetProductDetlis = (ProductIDObj) => {
    console.log("ProductIDObj=>", ProductIDObj)
    if (ProductIDObj != null && ProductIDObj != "" && ProductIDObj != "undefined") {
      // setViewLoading(true);
      if (user !== null && user !== "" && user !== undefined) {
        console.log("user=>", user?.id)
        getMystuffByID(user?.id, ProductIDObj, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("resStuffDetalis=>", res.data)
            // setViewLoading(false);
            GotoSaveProduct(res?.data)
            SetIsRefresh(false)
          })
          .catch((err) => {
            console.log(err)
            SetIsRefresh(false)
          })
      }
      else {
        // setViewLoading(false);
        SetIsRefresh(false)
      }
    }

  }

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView>
        <View style={styles.maincontainer}>
          <View style={styles.header}>
            <Ripple style={styles.backarrow} onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View style={styles.icontext}>
              <Text style={styles.headertext}>Scan</Text>
            </View>
            <View style={{ width: 30, height: 30 }}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View style={styles.qrcodemaincontainer}>
            <View style={[styles.qricon]}>
              <MaterialCommunityIcons
                name="link"
                size={25}
                color={Color.black}
              />
            </View>

            <View style={styles.name}>
              <Text style={styles.textname}>{Histroyname}</Text>
              <Text style={styles.textdatetime}>{TodayDate} {TodayTime}</Text>
            </View>
            <View style={styles.editcontainer}>
              <View style={styles.hearticon}>
                <TouchableOpacity onPress={editnameshowModal}>
                  <MaterialIcons
                    name="edit"
                    size={20}
                    color={Color.themeblue}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.heartcontainer}>
              <View style={styles.hearticon}>
                {Qrcodescannerdetails?.isMyWishList === false ? (
                  <TouchableOpacity onPress={OnHeartClick}>
                    <AntDesign name="hearto" size={20} color={Color.pink} />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity onPress={OnHeartClick}>
                    <AntDesign name="heart" size={20} color={Color.pink} />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
          <View style={styles.linkcontainer}>
            <Text style={styles.linktext}>
              {Url}
            </Text>
          </View>
          <View style={styles.btnMaincontainer}>
            <View style={styles.btncontainer}>
              <HorizontalButton
                onPress={() => {
                  // CreateQrCodeScanhistory(),
                  onOpen()
                }}
                title={'Open'}
                color={Color.themeblue}
                backgroundColor={Color.white}
                icon={'folder-open'}
              />
            </View>
            <View style={styles.btncontainer}>
              <HorizontalButton
                title={'Share'}
                color={Color.greybtn}
                backgroundColor={Color.white}
                icon={'share-variant'}
                onPress={onShare}
              />
            </View>
            <View style={styles.btncontainer}>
              <HorizontalButton
                title={'Copy'}
                color={Color.black}
                backgroundColor={Color.white}
                icon={'content-copy'}
              />
            </View>
            <View style={styles.btncontainer}>
              <HorizontalButton
                title={'Save'}
                color={Color.themeColor}
                backgroundColor={Color.white}
                icon={'wallet'}
                onPress={(e) => { GetProductDetlis(Qrcodescannerdetails?.targetID) }}
              />
            </View>
          </View>
          <View style={styles.imgcontainer}>
            <View style={styles.qrcontainer}>
              <Image
                source={require('../../assets/Images/qr.png')}
                style={styles.qrimage}
              />
              {/* <QRCode
                value={Url}
                logoSize={120}
                style={styles.qrimage}
              /> */}
            </View>
          </View>
        </View>
      </ScrollView>
      <Fabbutton />
      <Modal
        visible={editnamevisible}
        onDismiss={editnamehideModal}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modaltext}>
            <View styles={styles.ColInput}>
              <Text style={styles.labelInput}>Enter New Name</Text>
              <TextInput placeholder="Enter New Name" style={styles.Textbox} value={Histroyname}
                onChange={(e) => { onchangedhistroyname(e) }} />
            </View>
            {HistroynameError.length > 0 ? <Text style={{ color: 'red' }}>{HistroynameError}</Text> : <></>}
            <View style={styles.flexbutton}>
              <Button style={styles.canclebtn} onPress={() => {
                setHistroynameError('');
                setHistroyname("URL");
                editnamehideModal();
              }}>
                <Text style={styles.canceltext}>Cancel</Text>
              </Button>
              <Button style={styles.okbtn} onPress={OnhistoryNamechanged}>
                <Text style={styles.oktext}>OK</Text>
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  ColInput: {
    marginTop: 5,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
  },
  flexbutton: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-SemiBold',
  },
  Textbox: {
    marginHorizontal: 17,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    elevation: 2,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
    width: '90%',
    color: Color.black,
  },
  canclebtn: {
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
  canceltext: {
    color: Color.white,
  },
  oktext: {
    color: Color.themeColor,
  },
  okbtn: {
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
  modaltext: {
    padding: 10,
  },
  modaltexttext: {
    fontSize: 18,
    color: 'black',
  },
  modalheadertext: {
    fontSize: 15,
    color: Color.white,
  },
  qrimage: {
    height: 200,
    width: 200,
  },
  imgcontainer: {
    alignItems: 'center',
  },
  qrcontainer: {
    backgroundColor: Color.white,
    borderRadius: 10,
    marginVertical: 30,
    marginHorizontal: 10,
    padding: 5,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  btnMaincontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
  },
  btncontainer: {
    width: '23%',
  },
  linktext: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    lineHeight: 19,
    color: Color.black,
  },
  linkcontainer: {
    backgroundColor: Color.white,
    paddingVertical: 10,
    marginVertical: 3,
    borderRadius: 10,
    paddingHorizontal: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  textdatetime: {
    color: Color.darkgray,
  },
  textname: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 15,
    lineHeight: 19,
    color: Color.black,
  },
  iconcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 4,
  },
  content: {
    width: 100,
    borderRadius: 5,
  },
  heartcontainer: {
    width: '10%',
    alignItems: 'center',
  },
  editcontainer: {
    width: '10%',
    alignItems: 'center',
  },
  name: {
    width: '70%',
    paddingHorizontal: 10,
  },
  qricon: {
    width: '10%',
    alignItems: 'center',
  },
  hearticon: {
    backgroundColor: 'white',
    elevation: 4,
    borderRadius: 50,
    height: 33,
    width: 33,
    justifyContent: 'center',
    alignItems: 'center',
  },

  qrcodemaincontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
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
    paddingVertical: 10,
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
  maincontainer: {
    paddingHorizontal: 15,
  },
});

export default ScanDetail;
