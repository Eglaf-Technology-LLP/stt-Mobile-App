import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Share,
  Platform,
  PermissionsAndroid,
  ToastAndroid
} from 'react-native';
import Toast from 'react-native-root-toast';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, Shadow, SIZES, numberoftext } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { getQrcodestrings, qrcodeTypesave, updateqrcodeTypestring, qrcodeTypeUpdate } from '../../app/Api/QrCodeApi/api';
import { baseURL, frontURL } from '../../../config';
import moment from 'moment';
import QRCode from 'react-native-qrcode-svg';
import RNFetchBlob from 'rn-fetch-blob';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import RNFS from 'react-native-fs';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const Sms = ({ route }) => {
  const { items } = route.params;
  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);

  const backButtonClick = () => {
    navigation.goBack()
  }
  const [isModalVisible, setModalVisible] = useState(false);
  const [QRcodeName, setQRcodeName] = useState('');
  const [QRcodeNameError, setQRcodeNameError] = useState('');

  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [PhoneNumberError, setPhoneNumberError] = useState('');
  const [desctiption, setdesctiption] = useState('');
  const [desctiptionError, setdesctiptionError] = useState('');
  const [Qrcodetypedata, setQrcodetypedata] = useState(null);
  let svgitem = useRef(null)
  let svg = useRef(null)
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  useEffect(() => {
    QrcodeDetalis();
    const unsubscribe = navigation.addListener('focus', () => {
      QrcodeDetalis();
    });
    return unsubscribe;
  }, []);
  const onChangeQrcodename = (e) => {
    setQRcodeNameError('')

    // console.log("text=>", e.nativeEvent.text.length)
    setQRcodeName(e.nativeEvent.text)
  }

  const onchangePhonenumber = (e) => {
    setPhoneNumberError('');
    setPhoneNumber(e.nativeEvent.text);
  }
  const onChangedesctiption = (e) => {
    setdesctiptionError('')
    // console.log("text=>", e.nativeEvent.text)
    setdesctiption(e.nativeEvent.text)
  }
  const handleSubmitPress = () => {
    if (user !== null && user !== "" && user !== undefined) {

      if (!QRcodeName) {
        setQRcodeNameError("Please fill Qrcode Name")
        return;
      }
      if (!PhoneNumber) {
        setPhoneNumberError("Please fill Phone Number")
        return;
      }
      if (!desctiption) {
        setdesctiptionError("Please fill Desctiption ")
        return;
      }

      let qrcodeTypeModel = {
        "UserCompanyID": user?.id,
        "QrCodeType": "SMS",
        "TargetType": "personalqrcode",
        "Name": QRcodeName,
        "Website": "",
        "Desctiption": desctiption,
        "Subject": "",
        "CategoryID": "",
        "SubCategoryID": "",
        "IsCategoryStatic": false,
        "PhoneNo": PhoneNumber,
        "TargetID": "0",
        "StartDate": new Date(),
        "EndDate": new Date(),
        "Location": "",
        "isStatic": false,
        "Password": "",
        "WifiType": "",
        "Organization": "",
        "Address": "",
        "Email": "",
        "IsMobileApp": true,
        "IsPublished": true,

      }
      console.log("qrcodeTypeModel ,", JSON.stringify(qrcodeTypeModel))
      setViewLoading(true)
      qrcodeTypesave(qrcodeTypeModel, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("qrcodeType=>", res.data)
          if (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "") {
            Qrcodestringadd(res?.data?._id)
          }
        })
        .catch((err) => {
          console.log("qrcodeTypeerr=>", err)
          setViewLoading(false)
          if (err?.data?.status === 404) {

          }
          console.log(err.data)
        })
    }

  };
  const Qrcodestringadd = (PID) => {

    // let url = baseURL + 'PersonalQrCodedetails?mapId=' + PID;
    let url = frontURL + 'PersonalQrCodedetails?mapId=' + PID + '&render=details&maptarget=personal';
    let Qrcodestring = {
      _id: PID,
      UserCompanyID: user?.id,
      TargetID: PID,
      CodeString: url,
      IsDeleted: false,
    }
    updateqrcodeTypestring(Qrcodestring, user?.id, PID, auth0Tokeninfo?.accessToken)
      .then((res) => {
        console.log("stuff=>", res.data)
        if (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "") {
          GetQrcodestring(PID)
        }
      })
      .catch((err) => {
        if (err?.data?.status === 404) {

        }
        setViewLoading(false)
        console.log(err.data)
      })

  }
  const GetQrcodestring = (PID) => {

    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      console.log("user=>", user?.id)
      getQrcodestrings(user?.id, PID, auth0Tokeninfo?.accessToken,)
        .then((res) => {
          setViewLoading(false)
          console.log("My Qrcoddestring-", res.data)
          setQrcodetypedata(res.data)
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          console.log("My Stuff=>", err)
        })
    }

  }
  const handleUpdatePress = () => {
    if (user !== null && user !== "" && user !== undefined) {

      if (!QRcodeName) {
        setQRcodeNameError("Please fill Qrcode Name")
        return;
      }
      if (!PhoneNumber) {
        setPhoneNumberError("Please fill Phone Number")
        return;
      }
      if (!desctiption) {
        setdesctiptionError("Please fill Desctiption ")
        return;
      }
      let id = "";
      if (Qrcodetypedata?._id !== null && Qrcodetypedata?._id !== "" && Qrcodetypedata?._id !== undefined) {
        id = Qrcodetypedata?._id;
      }
      else {
        id = items?._id;
      }
      let qrcodeTypeModel = {
        "_id": id,
        "UserCompanyID": user?.id,
        "QrCodeType": "SMS",
        "TargetType": "personalqrcode",
        "Name": QRcodeName,
        "Website": "",
        "Desctiption": desctiption,
        "Subject": "",
        "CategoryID": "",
        "SubCategoryID": "",
        "IsCategoryStatic": false,
        "PhoneNo": PhoneNumber,
        "TargetID": "0",
        "StartDate": new Date(),
        "EndDate": new Date(),
        "Location": "",
        "isStatic": false,
        "Password": "",
        "WifiType": "",
        "Organization": "",
        "Address": "",
        "Email": "",
        "IsMobileApp": true,
        "IsPublished": true,

      }
      console.log("qrcodeTypeModel ,", JSON.stringify(qrcodeTypeModel))
      setViewLoading(true)
      qrcodeTypeUpdate(qrcodeTypeModel, user?.id, id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("qrcodeType=>", res.data)
          setViewLoading(false)
          // if (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "") {
          //   Qrcodestringadd(res?.data?._id)
          // }
        })
        .catch((err) => {
          console.log("qrcodeTypeerr=>", err)
          setViewLoading(false)
          if (err?.data?.status === 404) {

          }
          console.log(err.data)
        })
    }

  };
  const QrcodeDetalis = () => {
    if (items !== null && items !== undefined && items !== "") {
      console.log("items=", items)
      setQRcodeName(items?.name)
      setPhoneNumber(items?.phoneNo)
      setdesctiption(items?.desctiption)
    }
  }

  const onShare = async (Url) => {
    console.log("onshere", Url)
    try {
      const result = await Share.share({
        message: Url,
      });
      console.log(result)
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log(250)
          // shared with activity type of result.activityType
        } else {
          // shared
          console.log(254)
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
        console.log(258)
      }
    } catch (error) {
      alert(error.message);
    }
  };

  // const onDownload = async () => {
  //   try {

  //     // if (Platform.OS === "android" &&
  //     //   !(await hasAndroidPermission())) {
  //     //   return;
  //     // }
  //     const { config, fs } = RNFetchBlob;
  //     let PictureDir = fs.dirs.DownloadDir;
  //     // console.log("PictureDir", fs.dirs)
  //     const file_path = PictureDir + `/URL${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
  //     svg.toDataURL((data) => {
  //       // console.log("data ", data)
  //       fs.createFile(file_path, data, 'base64')
  //         .then((rep) => {
  //           console.log("rep", rep)
  //           // let savestring = 'QRCode saved to ' + rep ;
  //           // CameraRoll.save(file_path, 'photo')
  //           // ToastAndroid.show("QRCode saved", ToastAndroid.LONG);
  //           "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG);
  //           // alert(JSON.stringify(rep));
  //         })
  //         .catch((error) => {
  //           console.log("error-303", JSON.stringify(error))
  //           alert(JSON.stringify(error));
  //         });
  //     });

  //   } catch (error) {
  //     console.log("error=", error)
  //   }

  // }
  const onDownload = async () => {
    try {
      const { config, fs } = RNFetchBlob;
      let PictureDir = Platform.OS == 'ios' ? fs.dirs.DocumentDir : fs.dirs.DownloadDir;
      const file_path = PictureDir + `/Qrcode_${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
      svg.toDataURL((data) => {
        RNFS.writeFile(file_path, data, 'base64')
          .then(() =>
            "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG));
      });

    } catch (error) {
      console.log("error=", error)
    }

  }
  const onitemDownload = async () => {
    try {
      const { config, fs } = RNFetchBlob;
      let PictureDir = Platform.OS == 'ios' ? fs.dirs.DocumentDir : fs.dirs.DownloadDir;
      const file_path = PictureDir + `/Qrcode_${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
      svgitem.toDataURL((data) => {
        RNFS.writeFile(file_path, data, 'base64')
          .then(() =>
            "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG));
      });

    } catch (error) {
      console.log("error=", error)
    }

  }
  const hasAndroidPermission = async () => {
    const permission =
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE;

    const hasPermission =
      await PermissionsAndroid.check(permission);
    if (hasPermission) {
      return true;
    }

    const status = await PermissionsAndroid.request(permission);
    return status === 'granted';
  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{ paddingBottom: getBottomSpace() }}>
        <ScrollView>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View>
              <View style={styles.icontext}>
                <FontAwesome5 name="sms" size={21} color={Color.black} />
                <Text style={styles.text}> SMS</Text>
              </View>
            </View>
            <View style={styles.searchicons}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View>
            <View style={styles.ColInput}>
              <Text style={styles.labelInput}>QR Code Name</Text>
              <TextInput
                placeholder="Enter QR Code Name"
                style={styles.Textbox}
                value={QRcodeName}
                onChange={(e) => { onChangeQrcodename(e) }}
                maxLength={30}
              />
              {QRcodeNameError.length > 0 && <Text style={styles.errorText}>{QRcodeNameError}</Text>}
              <Text style={{ ...numberoftext, right: 10 }}>{QRcodeName?.length}/30</Text>
            </View>
            <View style={styles.ColInput}>
              <Text style={styles.labelInput}>
                Enter below the Phone Number
              </Text>
              <TextInput placeholder="Phone Number"
                // keyboardType={'number-pad'}
                keyboardType={'phone-pad'}
                style={styles.Textbox}
                value={PhoneNumber}
                onChange={(e) => { onchangePhonenumber(e) }} />
              {PhoneNumberError.length > 0 && <Text style={styles.errorText}>{PhoneNumberError}</Text>}
              <View style={styles.textAreaContainer}>
                <TextInput
                  multiline={true}
                  numberOfLines={6}
                  style={[styles.textArea, { textAlignVertical: 'top' }]}
                  underlineColorAndroid="transparent"
                  placeholder="Message"
                  value={desctiption}
                  onChange={(e) => { onChangedesctiption(e) }}
                  maxLength={300}
                />
                {desctiptionError.length > 0 && <Text style={styles.errorText}>{desctiptionError}</Text>}
                <Text style={{ ...numberoftext, right: 10 }}>{desctiption?.length}/300</Text>
              </View>
            </View>
            <View style={styles.ColInput1}>
              {(Qrcodetypedata?._id !== null && Qrcodetypedata?._id !== undefined) || (items?._id !== null && items?._id !== undefined && items?._id !== "") ?
                <View style={styles.buttonContainer}>
                  <LeftIconButton
                    title={'Update QR Code'}
                    color={Color.white}
                    backgroundColor={Color.themeColor}
                    onPress={handleUpdatePress}
                    showLoader={viewLoading}
                  />
                </View>

                : <View style={styles.buttonContainer}>
                  <LeftIconButton
                    title={'Create QR Code'}
                    color={Color.white}
                    backgroundColor={Color.themeColor}
                    onPress={handleSubmitPress}
                    showLoader={viewLoading}
                  />
                </View>
              }
            </View>
            {
              (Qrcodetypedata !== null && Qrcodetypedata !== undefined) || (items !== null && items !== undefined && items !== "") ?
                <View style={styles.bgModal}>
                  <View style={styles.ModalBody}>
                    <View style={styles.qrbackground}>
                      {/* <Image
                      source={require('../../assets/Images/QRcode.png')}
                      style={styles.QRCodeImage}

                    /> */}

                      {Qrcodetypedata !== null && Qrcodetypedata !== undefined ?
                        <QRCode
                          value={Qrcodetypedata?.codeString}
                          size={160}
                          getRef={(ref) => (svg = ref)}
                        />
                        : <QRCode
                          value={items?.codeString}
                          size={160}
                          getRef={(ref) => (svgitem = ref)}
                        />
                      }

                    </View>
                  </View>
                  <View style={styles.btnrow}>
                    {Qrcodetypedata !== null && Qrcodetypedata !== undefined ?
                      <>
                        <View style={styles.buttonContainer3}>
                          <LeftIconButton
                            title={'Download'}
                            icon={'download'}
                            color={Color.white}
                            backgroundColor={Color.themepink}
                            showLoader={false}
                            onPress={(e) => { onDownload(Qrcodetypedata?.codeString) }}
                          />
                        </View>
                        <View style={styles.buttonContainer3}>
                          <LeftIconButton
                            title={'Share'}
                            icon={'sharealt'}
                            color={Color.white}
                            backgroundColor={Color.greybtn}
                            showLoader={false}
                            onPress={(e) => { onShare(Qrcodetypedata?.codeString) }}
                          />
                        </View>
                      </>
                      : <>
                        <View style={styles.buttonContainer3}>
                          <LeftIconButton
                            title={'Download'}
                            icon={'download'}
                            color={Color.white}
                            backgroundColor={Color.themepink}
                            showLoader={false}
                            onPress={(e) => { onitemDownload(items?.codeString) }}
                          />
                        </View>
                        <View style={styles.buttonContainer3}>
                          <LeftIconButton
                            title={'Share'}
                            icon={'sharealt'}
                            color={Color.white}
                            backgroundColor={Color.greybtn}
                            showLoader={false}
                            onPress={(e) => { onShare(items?.codeString) }}
                          />
                        </View>
                      </>
                    }
                  </View>
                </View>
                : <></>}
          </View>
        </ScrollView>
        <Height height={50} />
      </KeyboardAwareScrollView>
      <MainTabScreen active='home' />

    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  textArea: {
    alignSelf: 'center',
    width: '95%',
    marginVertical: 5,
    backgroundColor: Color.white,
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    minHeight: Platform.OS === 'android' ? 100 : 100,
    fontFamily: 'Poppins-Medium',
  },
  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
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
  text: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },
  qrbackground: {
    backgroundColor: Color.white,
    height: 170,
    width: 170,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    elevation: 1,
  },
  btnrow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  buttonContainer3: {
    marginHorizontal: 7,
  },
  ColInput1: {
    alignItems: 'center',
  },
  bgModal: {
    alignItems: 'center',
    borderRadius: 18,
    marginBottom: 10,
    padding: 0,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '80%',
  },
  textallow: {
    color: Color.black,
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
    marginLeft: 0,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
    marginLeft: 15,
    marginVertical: 4,
    alignContent: 'center',
  },
  Textbox: {
    marginHorizontal: 10,
    marginVertical: 5,
    backgroundColor: Color.white,
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    paddingVertical: Platform.OS === 'android' ? 10 : 15,
    fontFamily: 'Poppins-Medium',
    width: '95%',
    // alignSelf: 'center',
    // marginVertical: 5,
    // paddingHorizontal: 10,
    // alignContent: 'center',
    // backgroundColor: 'white',
    // borderRadius: 10,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    // paddingHorizontal: 20,
    // fontSize: 14,
    // fontFamily: 'Poppins-Medium',
    // paddingTop: 10,
    // paddingBottom: 10,
    // width: '95%',
    // color: Color.black,
  },

  ModalBody: {
    paddingVertical: 16,
  },
  QRCodeImage: {
    height: 160,
    width: 160,
  },
  errorText: {
    color: Color.red,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
    marginLeft: 15,
    marginVertical: 4,
    alignContent: 'center',
  },
});

export default Sms;
