import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';

import AntDesign from 'react-native-vector-icons/AntDesign';

import Ionicons from 'react-native-vector-icons/Ionicons';


import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { getQrcodestring, qrcodeTypesave, updateqrcodeTypestring, qrcodeTypeUpdate } from '../../app/Api/QrCodeApi/api';
import { baseURL } from '../../../config';
import QRCode from 'react-native-qrcode-svg';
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
    setQrcodetypedata(null)
    setOrganization(e.nativeEvent.text)
  }
  const onChangeQrcodename = (e) => {
    setQRcodeNameError('')
    setQrcodetypedata(null)

    setQRcodeName(e.nativeEvent.text)
  }
  const onchangePhonenumber = (e) => {
    setQrcodetypedata(null)
    setPhoneNumberError('');
    setPhoneNumber(e.nativeEvent.text);
  }
  const onchangeMyAddress = (e) => {
    setMyAddressError('')
    setQrcodetypedata(null)
    setMyAddress(e.nativeEvent.text)
  }
  const onChangeMyEmail = (e) => {
    setMyEmailError('')
    setQrcodetypedata(null)
    setMyEmail(e.nativeEvent.text)
  }
  const onChangeOrganizationname = (e) => {
    setOrganizationnameError('')
    setQrcodetypedata(null)
    // console.log("text=>", e.nativeEvent.text)
    setOrganizationname(e.nativeEvent.text)
  }
  const onChangedesctiption = (e) => {
    setdesctiptionError('')
    setQrcodetypedata(null)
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
        "IsMobileApp": true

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
    let url = baseURL + 'PersonalQrCodedetails?mapId=' + PID + '&render=details&maptarget=personal';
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
      getQrcodestring(user?.id, PID, auth0Tokeninfo?.accessToken,)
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

      let qrcodeTypeModel = {
        "_id": items?._id,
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
        "IsMobileApp": true

      }
      console.log("qrcodeupdateTypeModel ,", JSON.stringify(qrcodeTypeModel))
      setViewLoading(true)
      qrcodeTypeUpdate(qrcodeTypeModel, user?.id, items._id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("qrcodeUpdateType=>", res.data)
          if (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "") {
            Qrcodestringadd(res?.data?._id)
          }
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
            />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Enter the below  Details
            </Text>
            <TextInput placeholder="Name" style={styles.Textbox}
              value={Organizationname}
              onChange={(e) => { onChangeOrganizationname(e) }} />
            <TextInput placeholder="Organization" style={styles.Textbox}
              value={Organization}
              onChange={(e) => { onChangeOrganization(e) }}
            />
            <TextInput placeholder="Address" style={styles.Textbox}
              value={MyAddress}
              onChange={(e) => { onchangeMyAddress(e) }} />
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
                style={styles.textArea}
                underlineColorAndroid="transparent"
                placeholder="Notes"
                onChange={(e) => { onChangedesctiption(e) }}
                value={desctiption}
              />
            </View>
          </View>
          <View style={styles.ColInput1}>
            {items?._id !== null && items?._id !== undefined && items?._id !== "" ?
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
                      />
                      : <QRCode
                        value={items?.codeString}
                        size={160}
                      />
                    }
                  </View>
                </View>
                <View style={styles.btnrow}>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      title={'Download'}
                      icon={'download'}
                      color={Color.white}
                      backgroundColor={Color.themepink}
                      showLoader={false}
                    />
                  </View>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      title={'Share'}
                      icon={'sharealt'}
                      color={Color.white}
                      backgroundColor={Color.greybtn}
                      showLoader={false}
                    />
                  </View>
                </View>
              </View>
              : <></>}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  textArea: {
    backgroundColor: 'white',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    borderRadius: 10,
    marginHorizontal: 17,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingHorizontal: 10,
    alignSelf: 'center',
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    color: Color.black,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    width: '95%',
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
    elevation: 6,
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
    marginTop: 0,
    marginBottom: 8,
    marginHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    alignSelf: 'center',
    borderRadius: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 20,
    fontSize: 16,
    fontWeight: '600',
    paddingTop: 10,
    paddingBottom: 10,
    width: '95%',
  },

  ModalBody: {
    paddingVertical: 16,
  },
  QRCodeImage: {
    height: 160,
    width: 160,
  },
});

export default MyQr;
