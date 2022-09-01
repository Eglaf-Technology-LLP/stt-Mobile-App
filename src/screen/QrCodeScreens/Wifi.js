import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
} from 'react-native';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
import { Dropdown } from 'react-native-element-dropdown';
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';

import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';

import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

import { getQrcodestring, qrcodeTypesave, updateqrcodeTypestring, getallWifiType, qrcodeTypeUpdate } from '../../app/Api/QrCodeApi/api';
import { baseURL } from '../../../config';
import QRCode from 'react-native-qrcode-svg';

const Wifi = ({ route }) => {
  const { items } = route.params;
  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [WifiTypeList, setWifiTypeList] = useState([]);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [QRcodeName, setQRcodeName] = useState('');
  const [QRcodeNameError, setQRcodeNameError] = useState('');
  const [WifiType, setWifiType] = useState('');
  const [WifiTypeError, setWifiTypeError] = useState('');
  const [WifiPassword, setWifiPassword] = useState('');
  const [WifiPasswordError, setWifiPasswordError] = useState('');
  const [Networkname, setNetworkname] = useState('');
  const [NetworknameError, setNetworknameError] = useState('');
  const [Qrcodetypedata, setQrcodetypedata] = useState(null);
  const renderLabel = () => {
    if (value || isFocus) {
      return (
        <Text style={[styles.label, isFocus && { color: 'blue' }]}>
          Dropdown label
        </Text>
      );
    }
    return null;
  };
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox

  useEffect(() => {
    getAllWifiTypelist();
  }, []);
  useEffect(() => {
    QrcodeDetalis();
    const unsubscribe = navigation.addListener('focus', () => {
      QrcodeDetalis();
    });
    return unsubscribe;
  }, []);

  const getAllWifiTypelist = () => {
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      getallWifiType(auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("Type=", res.data)
          if (res?.data?.length > 0) {
            let tempType = [];
            for (let index = 0; index < res.data.length; index++) {
              const element = res.data[index];
              let Type = {
                label: element.text,
                value: element.value
              }
              tempType.push(Type)
            }

            if (tempType?.length > 0) {
              let Data = tempType?.sort((a, b) => a.label.localeCompare(b.label))
              setWifiTypeList(Data)
            }

          }
          SetIsRefresh(false)
          setViewLoading(false);

        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          console.log("MyWifiType", err)
        })
    }
    else {
      setViewLoading(false);
      SetIsRefresh(false)
    }
  }
  const onChangeQrcodename = (e) => {
    setQRcodeNameError('')
    setQrcodetypedata(null)

    setQRcodeName(e.nativeEvent.text)
  }
  const onChangeNetworkname = (e) => {
    setNetworknameError('')
    setQrcodetypedata(null)
    setNetworkname(e.nativeEvent.text)
  }
  const onChangeWifiPassword = (e) => {
    setWifiPasswordError('')
    setQrcodetypedata(null)
    setWifiPassword(e.nativeEvent.text)
  }

  const handleSubmitPress = () => {
    if (user !== null && user !== "" && user !== undefined) {

      if (!QRcodeName) {
        setQRcodeNameError("Please fill Qrcode Name")
        return;
      }

      let qrcodeTypeModel = {
        "UserCompanyID": user?.id,
        "QrCodeType": "Wifi",
        "TargetType": "personalqrcode",
        "Name": QRcodeName,
        "Website": "",
        "Desctiption": "",
        "Subject": Networkname,
        "CategoryID": "",
        "SubCategoryID": "",
        "IsCategoryStatic": false,
        "PhoneNo": "",
        "TargetID": "0",
        "StartDate": new Date(),
        "EndDate": new Date(),
        "Location": "",
        "isStatic": toggleCheckBox,
        "Password": WifiPassword,
        "WifiType": WifiType,
        "Organization": "",
        "Address": "",
        "Email": "",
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
        "QrCodeType": "Wifi",
        "TargetType": "personalqrcode",
        "Name": QRcodeName,
        "Website": "",
        "Desctiption": "",
        "Subject": Networkname,
        "CategoryID": "",
        "SubCategoryID": "",
        "IsCategoryStatic": false,
        "PhoneNo": "",
        "TargetID": "0",
        "StartDate": new Date(),
        "EndDate": new Date(),
        "Location": "",
        "isStatic": toggleCheckBox,
        "Password": WifiPassword,
        "WifiType": WifiType,
        "Organization": "",
        "Address": "",
        "Email": "",
        "IsMobileApp": true

      }
      console.log("qrcodeTypeModel ,", JSON.stringify(qrcodeTypeModel))
      setViewLoading(true)
      qrcodeTypeUpdate(qrcodeTypeModel, user?.id, items?._id, auth0Tokeninfo?.accessToken)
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
  const QrcodeDetalis = () => {
    if (items !== null && items !== undefined && items !== "") {
      console.log("items=", items)
      setQRcodeName(items?.name)
      setToggleCheckBox(items?.isStatic)
      setNetworkname(items?.subject)
      setWifiPassword(items?.password)
      setValue(items?.wifiType)
    }
  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}>
        <ScrollView>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View>
              <View style={styles.icontext}>
                <Feather name="wifi" size={21} color={Color.black} />
                <Text style={styles.text}> Wifi</Text>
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
              {QRcodeNameError.length > 0 && <Text style={{ color: "red" }}>{QRcodeNameError}</Text>}
            </View>
            <View style={styles.ColInput}>
              <Text style={styles.labelInput}>
                Enter below the Email contents
              </Text>
              <TextInput
                placeholder="SSID / Network name"
                style={styles.Textbox}
                value={Networkname}
                onChange={(e) => { onChangeNetworkname(e) }}
              />
              {NetworknameError.length > 0 && <Text style={{ color: "red" }}>{NetworknameError}</Text>}
              <TextInput placeholder="Password"
                style={styles.Textbox}
                value={WifiPassword}
                onChange={(e) => { onChangeWifiPassword(e) }}
              />
              {WifiPasswordError.length > 0 && <Text style={{ color: "red" }}>{WifiPasswordError}</Text>}
              <View style={styles.container}>
                <Dropdown
                  style={styles.Textbox}
                  // style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={WifiTypeList}
                  search={false}
                  maxHeight={170}
                  labelField="label"
                  valueField="value"
                  placeholder={!isFocus ? 'Select item' : '...'}
                  searchPlaceholder="Search..."
                  value={value}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={item => {
                    setWifiTypeError('')
                    setWifiType(item.value);
                    setIsFocus(false);
                  }}
                />
                {WifiTypeError.length > 0 && <Text style={{ color: "red" }}>{WifiTypeError}</Text>}
              </View>
              <View style={styles.checkboxcontainer}>
                <CheckBox
                  disabled={false}
                  value={toggleCheckBox}
                  onValueChange={newValue => setToggleCheckBox(newValue)}
                />
                <Text style={styles.labelInput}>Hidden</Text>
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({

  checkboxcontainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 17,
    marginVertical: 5,
  },
  textArea: {
    backgroundColor: 'white',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    borderRadius: 10,
    marginHorizontal: 17,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    color: Color.black,
    elevation: 3,
    width: '90%',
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
    alignSelf: 'center',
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
    width: '95%',
    color: Color.black,
  },

  ModalBody: {
    paddingVertical: 16,
  },
  QRCodeImage: {
    height: 160,
    width: 160,
  },
});

export default Wifi;
