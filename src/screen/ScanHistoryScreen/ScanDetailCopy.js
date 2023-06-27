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
  Platform,
  Share,
  ToastAndroid,
  Clipboard,
  Linking,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Toast from 'react-native-root-toast';
// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Fabbutton from '../../components/Fabbutton';
import { useSelector,useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import Loader from '../../components/Loader';
import QRCode from 'react-native-qrcode-svg';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
  HorizontalButton,
} from '../../components/Button';
import { Badge, Modal, Button } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { getMystuffByID, updatemyMyWishList } from '../../app/Api/MyStuffApi/api';
// Constants
import { Color, Shadow, SIZES, numberoftext, mobileView } from '../../constants/Constants';
// import { createQrCodeScanhistory } from '../app/Api/ScanHistoryApi/api';
import { createQrCodeScanhistory, getByIDQrCodeScanhistory, getQrcodestring, updateQrCodeScanhistory, updateQrCodeScanHistoryhistoryName, updateQrCodeScanHistoryIsWishList, getProductarticleCombination } from '../../app/Api/ScanHistoryApi/api';
import { baseURL } from '../../../config';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import NetInfo from "@react-native-community/netinfo";
const DEVICE_WIDTH = Dimensions.get(`window`).width;

const ScanDetail = ({ route }) => {
  const dispatch = useDispatch();
  // const [ScanHistoryCreate, setScanHistoryCreate] = useState(route.params)

  const navigation = useNavigation();
  const { user, auth0Tokeninfo, coustomerSetting, OfflineScanHistory } = useSelector(state => state.userReducer);
  const { Url, SID, UrlName, ScanImage, tep } = route.params
  console.log(" route.params", route.params)
  const [TodayDate, setTodayDate] = useState(moment(new Date()).format('DD-MM-YYYY'))
  const [TodayTime, setTodayTime] = useState(moment(new Date()).format('hh:mm'))
  const backButtonClick = () => {
    navigation.goBack();
  };
  const [Histroyname, setHistroyname] = useState(tep !== null && tep !== undefined && tep !== ""?tep?.HistoryName:UrlName !== null && UrlName !== undefined && UrlName !== "" ? UrlName : UrlName)
  const [HistroynameError, setHistroynameError] = useState('')
  const [editnamevisible, seteditvisible] = React.useState(false);
  const [Qrcodescannerdetails, setQrcodescannerdetails] = React.useState(null);
  const [Qrcodestringdetails, setQrcodestringdetails] = React.useState(null);
  const [CombinationID, setCombinationID] = React.useState('');
  const [productID, setproductID] = React.useState('');
  // const [networkState, setnetworkState] = React.useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [offlinehistoryData, setofflinehistoryData] = React.useState([]);
  console.log("setofflinehistoryData=>", offlinehistoryData)
  console.log("setproductID=>", mapID)
  const [mapID, setMapId] = useState('')
  console.log("setMapId=>", mapID)
  const [viewLoading, setViewLoading] = useState(false);
  const editnameshowModal = () => {
    setTimeout(
      () => {
        seteditvisible(true)
      },
      Platform.OS === 'ios' ? 300 : 0,
    );
   };
  const editnamehideModal = () => seteditvisible(false);
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
    width: mobileView ? '90%' : 400,
    alignSelf:'center',
  };
  useEffect(() => {
    NetInfo.fetch().then((state) => {
      setIsConnected(state.isInternetReachable);
    });
    NetInfo.addEventListener((state) => {
      //   console.warn('called');
      //   console.warn(state.isInternetReachable);
      setIsConnected(state.isInternetReachable);

    });
  }, []);

  useEffect(() => {
    GetQrCodeScanhistory();
    offlinescanhistory(OfflineScanHistory)
    getproductID()
    // GetCreateScanHistoryDetails();
    const unsubscribe = navigation.addListener('focus', () => {
      // GetQrCodeScanhistory();
      // getproductID()

    });

    return unsubscribe;
  }, []);
  const mapDispatchToProps = async (value) => {
    await dispatch({ type: 'update_redux', payload: value });
};
  const offlinescanhistory = (Data) => {
    let temp = []
    Data.map((item) => {
      if (item?.userID === user?.id) {
        temp.push(item)
      }
      console.log("temp5w3t=>", temp)
    })
    setofflinehistoryData(temp)

  }
  const GotoSaveProduct = (ProductDetail) => {
    console.log("ProductDetailvcxbvx", ProductDetail)

    navigation.push('AddNew', { Url, ProductDetail, SID });
  }

  const copyToClipboard = (item) => {
    Clipboard.setString(item)
    // ToastAndroid.show("Link Copied", ToastAndroid.LONG);
    "ios" === Platform.OS ? Toast.show('Link Copied', Toast.LONG) : ToastAndroid.show('Link Copied', ToastAndroid.LONG);
  }

  const GetQrCodeScanhistory = () => {
    if (user !== null && user !== "" && user !== undefined) {
      if (SID !== null && SID !== undefined && SID !== "") {
        setViewLoading(true)
        getByIDQrCodeScanhistory(user?.id, SID, auth0Tokeninfo?.accessToken)
          .then((res) => {
            setViewLoading(false)
            console.log("ScenData", res.data)
            if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
              setQrcodescannerdetails(res.data)
              setHistroyname(res.data?.historyName)
            }
          })
          .catch((err) => {
            setViewLoading(false)
            console.log(err)
          })
      }
      else {
        console.log("SID Not Found")
        setViewLoading(false)
      }
    }
    else {
      console.log("User Not Found")
      setViewLoading(false)
    }


  }

  const getproductID = () => {

    var regex = /[?&]([^=#]+)=([^&#]*)/g,
      params = {},
      match;
    while ((match = regex.exec(Url))) {
      params[match[1]] = match[2]
      // console.log(match[1], match[2])
    }
    const { mapId, render, maptarget } = params
    console.log("143", mapId)
    console.log("144", render)
    console.log("145", maptarget)
    if (maptarget === "article") {
      if (render === "details") {
        console.log("146")
        setproductID(mapId)
        setMapId(mapId)
      }
      else if (render === "Combination") {
        setMapId(mapId)
        console.log("150")
        GetProductarticleCombination(mapId)
      }
    }
    else if (maptarget === "product") {
      setMapId(mapId)
      console.log("155")
      getProductid(mapId)
    }
    // else if (maptarget === "product" && render === "Combination") {
    //   console.log("154")
    //   getProductid(mapId)
    // }
    else {
      console.log("158")
      setMapId(mapId)
      setproductID('')
      setViewLoading(false)
    }


  }
  const GetProductarticleCombination = (targetId) => {
    if (targetId !== null && targetId !== "" && targetId !== undefined) {
      setViewLoading(true)
      getProductarticleCombination(targetId, auth0Tokeninfo?.accessToken)
        .then((res) => {

          console.log("ScenData Combination ", res.data)
          if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
            setproductID(res.data?.articleID)
            setCombinationID(res.data?._id)
            setViewLoading(false)
          }
          else {
            setproductID("");
            setViewLoading(false)
          }
          setViewLoading(false)

        })
        .catch((err) => {
          console.log(err)
          setViewLoading(false)
        })
    }
    else {
      setViewLoading(false)
    }
  }
  const getProductid = (targetId) => {
    console.log("targetId = ", targetId)
    if (targetId !== null && targetId !== "" && targetId !== undefined) {
      setViewLoading(true)
      getQrcodestring(targetId, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("ScenData Product", res.data)
          console.log("res.data?.targetType", res.data?.targetType)
          if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
            if (res.data?.targetType === "productqrcode") {
              setproductID(res?.data?.mainTargetID);
              setViewLoading(false)
            }
            else if (res.data?.targetType === "productqrcodeattributes") {
              console.log("res.data?.targetType = 200", res.data?.targetID)
              if (res?.data?.targetID !== null && res?.data?.targetID !== undefined && res?.data?.targetID !== "") {
                console.log("res.data?.targetType = 199", res.data?.targetType)
                GetProductarticleCombination(res?.data?.targetID)
              }
              else {
                console.log("res.data?.targetType = 198", res.data?.targetType)
                setproductID(res?.data?.mainTargetID)
                setViewLoading(false)
              }
            }
            else {
              setViewLoading(false)
              setproductID('')
            }

          }
          else {
            setViewLoading(false)
            setproductID('')
          }

        })
        .catch((err) => {
          setViewLoading(false)
          console.log(err)
          setproductID('');
        })
    }
    else {
      setViewLoading(false)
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
            if (res.data?.responseType === "Success") {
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
   const OnhistoryNamechangedOffline = async (ScanData) => {
        console.log("ScandataHistoryName=>", ScanData.HistroyName)
        let OfflineScanHistoryData = [...OfflineScanHistory]
        if (Histroyname === null || Histroyname === "" || Histroyname === undefined) {
            setHistroynameError("Please enter Histroynames")
            return;
        }
        if (ScanData !== null && ScanData !== "" && ScanData !== undefined) {
            // setViewLoading(true)
            OfflineScanHistoryData.map((item) => {
                if (ScanData.id === item.id) {
                    ScanData.HistoryName = Histroyname;
                }
                seteditvisible(false)
            })
        }
        await mapDispatchToProps({ OfflineScanHistory: OfflineScanHistoryData })
        offlinescanhistory(OfflineScanHistoryData)
    }
  const OnhistoryNamechanged = () => {
    if (Histroyname === null || Histroyname === "" || Histroyname === undefined) {
      setHistroynameError("Please enter your name")
      return;
    }
    if (SID !== null && SID !== "" && SID !== undefined) {
      console.log("sid=>", SID)
      if (user !== null && user !== "" && user !== undefined) {
        if (Qrcodescannerdetails !== null && Qrcodescannerdetails !== undefined && Qrcodescannerdetails !== "") {
          updateQrCodeScanHistoryhistoryName(user?.id, SID, Histroyname, auth0Tokeninfo?.accessToken)
            .then((res) => {
              console.log("updatemy res.data", res.data)
              if (res.data?.responseType === 'Success') {

                GetQrCodeScanhistory()

              }
              seteditvisible(false)

            })
            .catch((err) => {
              seteditvisible(false)
              console.log("156", err)
            })
        }
        else {
          seteditvisible(false)
        }
      }
      else {
        seteditvisible(false)
      }

    }
    else {
      seteditvisible(false)
      console.log("usernotFound")
    }
  }
  const onOpen = () => {
    if (mapID !== null && mapID !== undefined && mapID !== "") {
      if (productID !== null && productID !== "" && productID !== undefined) {
        let ProductID = productID;
        let combinationID = CombinationID;
        let url = Url
        console.log("ProductID=>302", ProductID)
        console.log("combinationID=>325", combinationID)
        navigation.push('Product_Detail', { ProductID, combinationID, url, SID })
      }
      else {
        let ProductID = null;
        let url = Url
        let combinationID = CombinationID;
        navigation.push('Product_Detail', { ProductID, combinationID, url, SID })
      }
    }
    else {
      if (Url.slice(0, 4) === 'http') {
        Linking.openURL(Url);
      }
      else {
        Linking.openURL("https://" + Url)
      }
    }
  }

  const GetProductDetlis = (ProductIDObj) => {
    console.log("ProductIDObj=>", ProductIDObj)
    if (ProductIDObj != null && ProductIDObj != "" && ProductIDObj != "undefined") {
      setViewLoading(true);
      if (user !== null && user !== "" && user !== undefined) {
        console.log("user=>", user?.id)
        getMystuffByID(user?.id, ProductIDObj, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("resStuffDetalis=>", res.data)
            setViewLoading(false);
            GotoSaveProduct(res?.data)
          })
          .catch((err) => {
            console.log(err)
          })
      }
    }
    else {
      setViewLoading(false);
      // ToastAndroid.show("This QrCode ThirdParty QrCode", ToastAndroid.LONG);
      "ios" === Platform.OS ? Toast.show('This QrCode ThirdParty QrCode', Toast.LONG) : ToastAndroid.show('This QrCode ThirdParty QrCode', ToastAndroid.LONG);
      let Content = Url
      let UrlName = Qrcodescannerdetails?.historyName
      navigation.push('AddNew', { Content, Url, UrlName });
    }

  }

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <Loader visible={viewLoading} />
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
              <Text style={styles.textname}>{tep !== null && tep !== undefined && tep !== "" ? tep?.HistoryName : Qrcodescannerdetails?.historyName}</Text>
              <Text style={styles.textdatetime}>{tep !== null && tep !== undefined && tep !== "" ? moment(tep?.createdDate).format('DD-MM-YYYY') + " " + moment(tep?.createdDate).format('hh:mm A') : moment(Qrcodescannerdetails?.createdDate).format('DD-MM-YYYY') + " " + moment(Qrcodescannerdetails?.createdDate).format('hh:mm A')}</Text>
            </View>
            <View style={styles.heartcontainer}>
              {/* <View style={styles.hearticon}>
                {Qrcodescannerdetails?.isMyWishList === false ? (
                  <TouchableOpacity onPress={OnHeartClick}>
                    <AntDesign name="hearto" size={20} color={Color.pink} />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity onPress={OnHeartClick}>
                    <AntDesign name="heart" size={20} color={Color.pink} />
                  </TouchableOpacity>
                )}
              </View> */}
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
                onPress={(e) => copyToClipboard(Url)}
              />
            </View>
            <View style={styles.btncontainer}>
              <HorizontalButton
                title={'Save'}
                color={Color.themeColor}
                backgroundColor={Color.white}
                icon={'wallet'}
                // onPress={(e) => { GetProductDetlis(Qrcodescannerdetails?.targetID)}}
                onPress={(e) => { GetProductDetlis(productID) }}
              />
            </View>
          </View>
          <View style={styles.imgcontainer}>
            {ScanImage !== null && ScanImage !== "" && ScanImage !== undefined ?
              <View style={styles.qrcontainer}>
                <Image
                  source={{ uri: Platform.OS === 'ios' ? ScanImage : ScanImage }}
                  style={styles.qrimage}
                />
              </View>
              :
              <View style={styles.qrcontainer}>
                {/* <Image
                  source={require('../../assets/Images/qr.png')}
                  // source={{ uri: baseURL + Qrcodescannerdetails?.scanImage }}
                  style={styles.qrimage}
                /> */}
                <QRCode
                  value={Url}
                  size={200}
                  getRef={(ref) => (svg = ref)}
                />
              </View>}
            {/* : <></>} */}
          </View>
        </View>
      </ScrollView>
      
      <Modal
        visible={editnamevisible}
        onDismiss={editnamehideModal}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modaltext}>
            <View styles={styles.ColInput}>
              <Text style={styles.labelInput}>Enter New Name</Text>
              <TextInput placeholder="Enter New Name" style={styles.Textbox} value={Histroyname}
                onChange={(e) => { onchangedhistroyname(e) }} maxLength={30} />
              <Text style={{ ...numberoftext, right: 10 }}>{Histroyname?.length}/30</Text>
            </View>
            {HistroynameError?.length > 0 ? <Text style={{ color: 'red' }}>{HistroynameError}</Text> : <></>}
            <View style={styles.flexbutton}>
              <Button style={styles.canclebtn} onPress={() => {
                setHistroynameError('');
                // setHistroyname("URL");
                editnamehideModal();
              }}>
                <Text style={styles.canceltext}>Cancel</Text>
              </Button>
              <Button style={styles.okbtn} onPress={() => tep !== null && tep !== undefined && tep !== "" ? OnhistoryNamechangedOffline(tep) : OnhistoryNamechanged()}>
                <Text style={styles.oktext}>OK</Text>
              </Button>
            </View>
          </View>
        </View>
      </Modal>
      <Fabbutton />
      <Height height={50} />
      <MainTabScreen active='home' />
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
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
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
    ...Shadow,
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
