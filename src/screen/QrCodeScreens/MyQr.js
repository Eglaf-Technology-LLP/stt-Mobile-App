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
// styles
import Toast from 'react-native-root-toast';
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, Shadow, SIZES, numberoftext } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { getQrcodestrings, qrcodeTypesave, updateqrcodeTypestring, qrcodeTypeUpdate } from '../../app/Api/QrCodeApi/api';
import { baseURL, frontURL } from '../../../config';
import moment from 'moment';
import QRCode from 'react-native-qrcode-svg';
import RNFetchBlob from 'rn-fetch-blob';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';

const MyQr = ({ route }) => {
  const { items } = route.params;
  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [isModalVisible, setModalVisible] = useState(false);

  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [QRcodeName, setQRcodeName] = useState('');
  const [QRcodeNameError, setQRcodeNameError] = useState('');
  const [Organization, setOrganization] = useState('');
  const [OrganizationError, setOrganizationError] = useState('');
  const [MyAddress, setMyAddress] = useState('');
  const [MyAddressError, setMyAddressError] = useState('');
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [PhoneNumberError, setPhoneNumberError] = useState('');
  const [Qrcodetypedata, setQrcodetypedata] = useState(null);
  const [MyEmail, setMyEmail] = useState('');
  const [MyEmailError, setMyEmailError] = useState('');

  const [desctiption, setdesctiption] = useState('');
  const [desctiptionError, setdesctiptionError] = useState('');

  const [Organizationname, setOrganizationname] = useState('');
  const [OrganizationnameError, setOrganizationnameError] = useState('');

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

  const onChangeOrganization = (e) => {
    setOrganizationError('')
    setOrganization(e.nativeEvent.text)
  }
  const onChangeQrcodename = (e) => {
    setQRcodeNameError('')
    setQRcodeName(e.nativeEvent.text)
  }
  const onchangePhonenumber = (e) => {
    setPhoneNumberError('');
    setPhoneNumber(e.nativeEvent.text);
  }
  const onchangeMyAddress = (e) => {
    setMyAddressError('')
    setMyAddress(e.nativeEvent.text)
  }
  const onChangeMyEmail = (e) => {
    setMyEmailError('')
    setMyEmail(e.nativeEvent.text)
  }
  const onChangeOrganizationname = (e) => {
    setOrganizationnameError('')
    // console.log("text=>", e.nativeEvent.text)
    setOrganizationname(e.nativeEvent.text)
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

      let qrcodeTypeModel = {
        "UserCompanyID": user?.id,
        "QrCodeType": "MyQR",
        "TargetType": "personalqrcode",
        "Name": QRcodeName,
        "Website": "",
        "Desctiption": desctiption,
        "Subject": Organizationname,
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
        "Organization": Organization,
        "Address": MyAddress,
        "Email": MyEmail,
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
        "QrCodeType": "MyQR",
        "TargetType": "personalqrcode",
        "Name": QRcodeName,
        "Website": "",
        "Desctiption": desctiption,
        "Subject": Organizationname,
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
        "Organization": Organization,
        "Address": MyAddress,
        "Email": MyEmail,
        "IsMobileApp": true,
        "IsPublished": true,

      }
      console.log("qrcodeupdateTypeModel ,", JSON.stringify(qrcodeTypeModel))
      setViewLoading(true)
      qrcodeTypeUpdate(qrcodeTypeModel, user?.id, id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("qrcodeUpdateType=>", res.data)
          setViewLoading(false)
          // if (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "") {
          //   Qrcodestringadd(res?.data?._id)
          // }
        })
        .catch((err) => {
          console.log("qrcodeUpdateTypeerr=>", err)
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
      setdesctiption(items?.desctiption)
      setOrganizationname(items?.subject)
      setPhoneNumber(items?.phoneNo)
      setOrganization(items?.organization)
      setMyAddress(items?.address)
      setMyEmail(items?.email)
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

  const onDownload = async () => {
    try {

      // if (Platform.OS === "android" &&
      //   !(await hasAndroidPermission())) {
      //   return;
      // }
      const { config, fs } = RNFetchBlob;
      let PictureDir = fs.dirs.DownloadDir;
      // console.log("PictureDir", fs.dirs)
      const file_path = PictureDir + `/URL${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
      svg.toDataURL((data) => {
        // console.log("data ", data)
        fs.createFile(file_path, data, 'base64')
          .then((rep) => {
            console.log("rep", rep)
            // let savestring = 'QRCode saved to ' + rep ;
            // CameraRoll.save(file_path, 'photo')
            // ToastAndroid.show("QRCode saved", ToastAndroid.LONG);
            "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG);
            // alert(JSON.stringify(rep));
          })
          .catch((error) => {
            console.log("error-303", JSON.stringify(error))
            alert(JSON.stringify(error));
          });
      });

    } catch (error) {
      console.log("error=", error)
    }

  }
  const onitemDownload = async () => {
    try {

      // if (Platform.OS === "android" &&
      //   !(await hasAndroidPermission())) {
      //   return;
      // }
      const { config, fs } = RNFetchBlob;
      let PictureDir = fs.dirs.DownloadDir;
      // console.log("PictureDir", fs.dirs)
      const file_path = PictureDir + `/URL${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
      svgitem.toDataURL((data) => {
        // console.log("data ", data)
        fs.createFile(file_path, data, 'base64')
          .then((rep) => {
            console.log("rep", rep)
            // let savestring = 'QRCode saved to ' + rep ;
            // CameraRoll.save(file_path, 'photo')
            // ToastAndroid.show("QRCode saved", ToastAndroid.LONG);
            "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG);
            // alert(JSON.stringify(rep));
          })
          .catch((error) => {
            console.log("error-303", JSON.stringify(error))
            alert(JSON.stringify(error));
          });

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
      <ScrollView>
        <View style={styles.header}>
          <Ripple
            style={styles.backarrow}
            onPress={backButtonClick}>
            <AntDesign name="arrowleft" size={21} color={Color.black} />
          </Ripple>
          <View>
            <View style={styles.icontext}>
              <Ionicons name="qr-code-outline" size={21} color={Color.black} />
              <Text style={styles.text}> MyQr</Text>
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
            <Text style={{ ...numberoftext, right: 10 }}>{QRcodeName?.length}/30</Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Enter the below  Details
            </Text>
            <TextInput placeholder="Name" style={styles.Textbox}
              value={Organizationname}
              onChange={(e) => { onChangeOrganizationname(e) }}
              maxLength={60} />
            <Text style={{ ...numberoftext, right: 10 }}>{Organizationname?.length}/60</Text>
            <TextInput placeholder="Organization" style={styles.Textbox}
              value={Organization}
              onChange={(e) => { onChangeOrganization(e) }}
              maxLength={60}
            />
            <Text style={{ ...numberoftext, right: 10 }}>{Organization?.length}/60</Text>
            <TextInput placeholder="Address" style={[styles.Textbox, { textAlignVertical: 'top' }]}
              numberOfLines={3}
              multiline={true}
              value={MyAddress}
              onChange={(e) => { onchangeMyAddress(e) }}
              maxLength={90} />
            <Text style={{ ...numberoftext, right: 10 }}>{MyAddress?.length}/90</Text>
            <TextInput placeholder="Phone Number"
              keyboardType={'phone-pad'} style={styles.Textbox}
              value={PhoneNumber}
              onChange={(e) => { onchangePhonenumber(e) }} />
            <TextInput placeholder="Email" style={styles.Textbox}
              value={MyEmail}
              onChange={(e) => { onChangeMyEmail(e) }} />

            <View style={styles.textAreaContainer}>
              <TextInput
                multiline={true}
                numberOfLines={6}
                style={[styles.textArea, { textAlignVertical: 'top' }]}
                underlineColorAndroid="transparent"
                placeholder="Notes"
                onChange={(e) => { onChangedesctiption(e) }}
                value={desctiption}
                maxLength={300}
              />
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
              : <></>
          }
        </View>
      </ScrollView>
      <Height height={50} />
      <MainTabScreen active='home' />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  textArea: {
    // backgroundColor: 'white',
    // fontSize: 14,
    // fontFamily: 'Poppins-Medium',
    // borderRadius: 10,
    // marginHorizontal: 17,
    // marginVertical: 5,
    // paddingHorizontal: 10,
    // paddingHorizontal: 10,
    // alignSelf: 'center',
    // alignItems: 'flex-start',
    // textAlignVertical: 'top',
    // color: Color.black,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    // width: '95%',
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
    // elevation: 6,
    ...Shadow,
    paddingLeft: 10,
    paddingRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  icontext: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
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
    padding: 0,
    marginBottom: 10,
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
    // marginTop: 0,
    // marginBottom: 8,
    // marginHorizontal: 10,
    // alignContent: 'center',
    // backgroundColor: 'white',
    // alignSelf: 'center',
    // borderRadius: 10,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    // paddingHorizontal: 20,
    // fontSize: 16,
    // fontWeight: '600',
    // paddingTop: 10,
    // paddingBottom: 10,
    // width: '95%',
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

export default MyQr;
