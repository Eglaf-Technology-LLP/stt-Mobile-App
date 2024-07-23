import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  FlatList,
  Alert,
  Share,
  Clipboard,
  Platform,
  PermissionsAndroid,
  ToastAndroid
} from 'react-native';
import Toast from 'react-native-root-toast';

// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button, RadioButton } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';

import { Popover, usePopover } from 'react-native-modal-popover';
// Constants
import { Color, Shadow, SIZES, numberoftext, mobileView } from '../../constants/Constants';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
  // Share,
} from '../../components/Button';
import { Qrcodeitem } from '../../components/Items';
// iconsList
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { deleteQrcode, getallQrCodeType, getMyQrcode } from '../../app/Api/QrCodeApi/api';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import QRCode from 'react-native-qrcode-svg';
import RNFetchBlob from 'rn-fetch-blob';
import moment from 'moment';
import RNFS from 'react-native-fs';
// import { frontURL } from '../../../config';
import { useData } from '../../constants/dominurl';
const MyQRCode = ({ route }) => {
  const { frontURL} = useData();
  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [isModalVisible, setModalVisible] = useState(false);
  // const [data, setString] = useClipboard();
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();

  const [value, setValue] = React.useState('first');
  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [viewLoadingDelete, setViewLoadingDelete] = useState(false);
  const [ProductData, setProductData] = useState([])
  const [ProductDataTemp, setProductDataTemp] = useState([])
  const [PerPageCount, setPerPageCount] = useState(20);
  const [TotalCount, setTotalCount] = useState(0);
  const [SortColumnType, setSortColumnType] = useState('Desc');
  const [SortColumn, setSortColumn] = useState('addeddate');
  const [CurrentPageNo, setCurrentPageNo] = useState(1);
  const [QrCodeName, setQrCodeName] = useState('');
  const [OwnerName, setOwnerName] = useState('');
  const [CategoryId, setCategoryId] = useState('');
  const [subcategoryId, setsubcategoryId] = useState('');
  const [sharehidePass, setshareHidePass] = useState(true);

  const [ProductDetalis, setProductDetalis] = useState(null)

  let svg = useRef(null)
  useEffect(() => {
    GetMyQrcode();
    const unsubscribe = navigation.addListener('focus', () => {
      GetMyQrcode();
    });

    return unsubscribe;
  }, []);
  const GetMyQrcode = async () => {
    setProductData([]);
    if (user !== null && user !== "" && user !== undefined) {
      setModalVisible(false);
      setViewLoading(true);
      console.log("user=>", user?.id)
      getMyQrcode(user?.id, auth0Tokeninfo?.accessToken, SortColumn, SortColumnType, CurrentPageNo, PerPageCount, QrCodeName, CategoryId, OwnerName, subcategoryId)
        .then((res) => {
          SetIsRefresh(false)
          setViewLoading(false)
          setViewLoadingDelete(false)
          console.log("My Stuff res.data-", res.data)
          setProductData(res.data?.qrCodeListResource);
          setProductDataTemp(res.data?.qrCodeListResource)
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setProductData([]);
          console.log("My Stuff=>", err)
        })
    }
    else {
      setViewLoading(false);
      SetIsRefresh(false)
    }

  }
  const onFilter = () => {

    let ProductDataTempobj = [...ProductDataTemp]
    let ProductDataobj = [...ProductData]
    console.log("value", value)
    if (value === "Alphabet") {
      if (ProductDataobj.length > 0) {
        let Data = ProductDataobj?.sort((a, b) => a?.name.localeCompare(b?.name))
        setProductData(Data)
      }
    }
    else if (value === "Date") {
      if (ProductDataobj.length > 0) {
        let Data = ProductDataobj?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate)).reverse()
        setProductData(Data)
      }
    }

    closePopover()
    return;
  }
  const onPressQRcode = (items) => {
    console.log("QrCodeItem=>", items)
    setProductDetalis(items)

    setTimeout(
      () => {
        setModalVisible(true);
      },
      Platform.OS === 'ios' ? 300 : 0,
    );

  };
  const toggleModalclose = () => {
    setProductDetalis(null)
    setModalVisible(false);
  };
  const deletemyQrcode = (PID) => {
    console.log("PID=>", PID)
    if (user !== null && user !== "" && user !== undefined) {
      // setViewLoadingDelete(true);
      console.log("user=>", user?.id)

      Alert.alert(
        "Are you sure?",
        "You won't be able to revert this!",
        [

          {
            text: "Cancel",
            onPress: () => console.log("Cancel Pressed"),
            style: "cancel"
          },
          {
            text: "OK", onPress: () => {
              deleteQrcode(user?.id, PID, auth0Tokeninfo?.accessToken)
                .then((res) => {
                  setModalVisible(false);
                  console.log("Deleteres=", res.data)
                  if (res.data === true) {
                    GetMyQrcode()
                  }

                })
                .catch((err) => {
                  setViewLoadingDelete(false)
                  console.log("My Delete=>", err)
                })
            }
          }
        ]
      );
    }
    else {
      setViewLoadingDelete(false);
      SetIsRefresh(false)
    }

  };
  const EditQrcode = (items) => {
    if (items !== null && items !== undefined && items !== "") {
      setModalVisible(false);
      items.qrCodeType = items?.qrCodeType.toLowerCase()

      if (items?.qrCodeType === "url") {
        navigation.push('Url', { items })
      }
      else if (items?.qrCodeType === "text") {
        navigation.push('TextPage', { items })
      }
      else if (items?.qrCodeType === "contacts") {
        navigation.push('contacts', { items })
      }
      else if (items?.qrCodeType === "email") {
        navigation.push('Email', { items })
      }
      else if (items?.qrCodeType === "sms") {
        navigation.push('Sms', { items })
      }
      else if (items?.qrCodeType === "calendar") {
        navigation.push('Calendar', { items })
      }
      else if (items?.qrCodeType === "Geo") {
        navigation.push('Geo', { items })
      }
      else if (items?.qrCodeType === "SmartApp") {
        navigation.push('SmartApp', { items })
      }
      else if (items?.qrCodeType === "wifi") {
        navigation.push('Wifi', { items })
      }
      else if (items?.qrCodeType === "phone") {
        navigation.push('Phone', { items })
      }
      else if (items?.qrCodeType === "myqr") {
        navigation.push('MyQr', { items })
      }
    }

  }

  const onitemDownload = async () => {
    try {
      const { config, fs } = RNFetchBlob;
      let PictureDir = Platform.OS == 'ios' ? fs.dirs.DocumentDir : fs.dirs.DownloadDir;
      const file_path = PictureDir + `/Qrcode_${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
      svg.toDataURL((data) => {
        RNFS.writeFile(file_path, data, 'base64')
          .then(() =>
            "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG));
      });

    }
    catch (error) {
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
      console.log("error", error)
    }
  };

  const writeToClipboard = (url) => {
    //To copy the text to clipboard
    console.log("rajnai", url)
    Clipboard.setString(url);
    // ToastAndroid.show("QRCode Url Copied to Clipboard", ToastAndroid.LONG);
    "ios" === Platform.OS ? Toast.show('QRCode Url Copied to Clipboard', Toast.LONG) : ToastAndroid.show('QRCode Url Copied to Clipboard', ToastAndroid.LONG);
    // Clipboard.setString('')

  };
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
            <Text style={styles.icontext}>My QR Code</Text>
          </View>
          <View style={styles.searchicons}>
            <TouchableOpacity
              style={styles.filterbtn}
              onPress={() => { navigation.push('CreateQrCode'); }}
            >
              <MaterialCommunityIcons name="qrcode-plus" size={30} color={Color.black} />
            </TouchableOpacity>
            {/* <TouchableOpacity
              style={styles.filterbtn}
              ref={touchableRef}
              onPress={openPopover}
              >
              <AntDesign name="filter" size={18} color="red" />
              <Text style={styles.filter}>Filter</Text>
            </TouchableOpacity> */}
            {/*
            <View style={styles.buttonContainer3}>
              <LeftIconButtons
                title={'filter'}
                icon={'filter'}
                color={Color.red}
                ref={touchableRef}
                backgroundColor={Color.white}
                onPress={openPopover}
              />
            </View> */}
            {/* <Popover
              contentStyle={styles.content}
              arrowStyle={styles.arrow}
              placement="bottom"
              backgroundStyle={styles.background}
              visible={popoverVisible}
              onClose={closePopover}
              fromRect={popoverAnchorRect}
              supportedOrientations={['portrait', 'landscape']}>
              <RadioButton.Group
                onValueChange={newValue => setValue(newValue)}
                value={value}>
                <Text style={styles.FilterBy}> Filter By</Text>
                <View style={styles.radiobuttonitem}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                    <RadioButton value="Alphabet" />
                    <Text style={styles.subtext}>Alphabet</Text>
                  </View>
                  <View style={styles.flexrow}>
                    <FontAwesome
                      name="sort-amount-asc"
                      size={16}
                      color="grey"
                      style={styles.iconmargin}
                    />
                    <FontAwesome
                      name="sort-amount-desc"
                      size={16}
                      color="grey"
                      style={styles.iconmargin}
                    />
                  </View>
                </View>
                <View style={styles.radiobuttonitem}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                    <RadioButton value="Date" />
                    <Text style={styles.subtext}>Date</Text>
                  </View>
                  <View style={styles.flexrow}>
                    <FontAwesome
                      name="sort-amount-asc"
                      size={16}
                      color="grey"
                      style={styles.iconmargin}
                    />
                    <FontAwesome
                      name="sort-amount-desc"
                      size={16}
                      color="grey"
                      style={styles.iconmargin}
                    />
                  </View>
                </View>
              </RadioButton.Group>
              <View style={styles.flex5}></View>
              <View style={styles.flex1}>
                <Ripple
                  onPress={(e) => { setValue('first'); closePopover() }}
                  rippleContainerBorderRadius={50}
                  style={styles.btn3Container}>
                  <Text style={styles.textallow}>CANCEL</Text>
                </Ripple>
                <Ripple
                  rippleContainerBorderRadius={50}
                  style={styles.btn3Container}
                  // onPress={closePopover}
                  onPress={onFilter}
                >
                  <Text style={styles.textallow}>OK</Text>
                </Ripple>
              </View>
            </Popover> */}
          </View>
        </View>
        <View>
          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              contentContainerStyle={styles.SimilarData}
              data={ProductData}
              numColumns={mobileView ? 1 : 2}
              renderItem={({ item, index }) => (
                // item.qrCodeTypeDetail.map((Itembj) => {
                //   console.log("Itembj=>400", Itembj)
                // }),
                <Qrcodeitem paddingHorizontal={mobileView ? 0 : index % 2 === 0 ? 10 : 0} onPressQRcode={onPressQRcode} item={item} index={index} />
              )}
              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>

          <Modal isVisible={isModalVisible}>
            <View style={styles.containerStyle}>
              <View style={styles.modalheader}>
                <Text style={styles.icontext}>
                  <Entypo name="link" size={20} /> {ProductDetalis?.qrCodeType}
                </Text>
                <View style={styles.closeicon}>
                  <AntDesign
                    name="closecircle"
                    size={22}
                    color={Color.red}
                    onPress={toggleModalclose}
                  />
                </View>
              </View>
              <View style={styles.modalcontant}>
                <Text style={styles.linktext}>{ProductDetalis?.name}</Text>
                <View style={styles.qrimg}>
                  {/* <Image
                    source={require('../../assets/Images/QRcode.png')}
                    style={styles.QRCodeImage}
                  /> */}
                  {
                    ProductDetalis?.codeString ?
                      <QRCode
                        // value={ProductDetalis?.codeString}
                        value={frontURL + ProductDetalis?.codeString}
                        size={160}
                        getRef={(ref) => (svg = ref)}
                      /> : <></>
                  }

                </View>
                <View style={styles.iconbtnposition}>
                  <View style={styles.editdeletecontainer}>
                    <RoundIconButton icon="circle-edit-outline" color={Color.themeblue}
                      onPress={(e) => { EditQrcode(ProductDetalis) }} />
                  </View>
                  <View style={styles.editdeletecontainer}>
                    <RoundIconButton icon="trash-can" color={Color.red} onPress={(e) => { deletemyQrcode(ProductDetalis?._id) }} />
                  </View>
                </View>
                <View style={styles.btnrow}>
                  {/* <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      title={'Open'}
                      icon={'folderopen'}
                      color={Color.white}
                      backgroundColor={Color.themeblue}
                    />
                  </View> */}
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      title={'Copy'}
                      icon={'copy1'}
                      color={Color.white}
                      backgroundColor={Color.themeColor}
                      showLoader={false}
                      // onPress={(e) => { writeToClipboard(ProductDetalis?.codeString) }}
                      onPress={(e) => { (writeToClipboard(frontURL+ ProductDetalis?.codeString)) }}
                    />
                  </View>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      title={'Download'}
                      icon={'download'}
                      color={Color.white}
                      backgroundColor={Color.themepink}
                      showLoader={false}
                      onPress={(e) => { onitemDownload(frontURL+ ProductDetalis?.codeString) }}
                    />
                  </View>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      title={'share'}
                      // onPress={onShare}
                      onPress={(e) => { onShare(frontURL+ ProductDetalis?.codeString) }}
                      showLoader={false}
                      icon={sharehidePass ? 'sharealt' : 'sharealt'}
                      backgroundColor={sharehidePass ? Color.greybtn : Color.greybtn}
                      color={sharehidePass ? Color.white : Color.white}
                    />
                  </View>

                </View>
                <View style={styles.btnrow2}>
                  <View style={styles.buttonContainer3}>
                    {/* <LeftIconButton
                      title={'Copy'}
                      icon={'copy1'}
                      color={Color.white}
                      backgroundColor={Color.themeColor}
                      showLoader={false}
                    /> */}
                  </View>
                </View>
              </View>
              {/* <View style={styles.modalheader2}>
                <Text style={styles.icontext}>
                  <Entypo name="link" size={20} /> URL
                </Text>

              </View> */}
            </View>
          </Modal>
        </View>
      </ScrollView>
      <Height height={50} />
      <MainTabScreen active='home' />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  SimilarData: {
    paddingHorizontal: 10,
  },
  textallow: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: Color.themeblack,
    lineHeight: 20,
  },
  subtext: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 18,
    marginLeft: 5,
  },
  filter1: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 22,
    marginVertical: 5,
    marginLeft: 5,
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
    width: 40,
    borderRadius: 8,
  },
  iconbtnposition: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
  closeicon: {
    position: 'absolute',
    right: 10,
    top: 16,
  },
  linktext: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    lineHeight: 22,
    marginVertical: 10,
    color: Color.black,
  },
  buttonContainer3: {
    marginHorizontal: 3,

  },
  editdeletecontainer: {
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
    justifyContent: 'space-between',
  },

  flex5: {
    borderTopColor: Color.gray,
    borderTopWidth: 0.5,
  },
  btn3Container: {
    marginHorizontal: 8,
    paddingHorizontal: 5,
    height: 20,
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
    color: Color.black,
  },

  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  content: {
    paddingHorizontal: 5,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 200,
  },
  containerStyle: {
    backgroundColor: 'white',
    width: mobileView ? '100%' : 400,
    alignSelf: 'center',
    borderRadius: 10,
  },
  modaltext: {
    padding: 10,
  },
  modalheader: {
    backgroundColor: Color.gray,
    paddingHorizontal: 6,
    paddingVertical: 15,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'center',
  },
  modalheader2: {
    backgroundColor: Color.gray,
    paddingHorizontal: 6,
    paddingVertical: 15,
    marginTop: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignItems: 'center',
  },
  modalbg: {
    backgroundColor: Color.white,
    borderRadius: 5,
    padding: 10,
  },
  textArea: {
    backgroundColor: 'white',
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    borderRadius: 4,
    marginHorizontal: 17,
    paddingHorizontal: 10,
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    elevation: 2,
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
    ...Shadow,
    paddingLeft: 10,
    paddingRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  icontext: {
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    lineHeight: 25,
    textAlign: 'center',
    color: Color.black,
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
  btnrow2: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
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

export default MyQRCode;
