import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Dimensions, Text, Image, SafeAreaView, Platform, Alert, PermissionsAndroid, Vibration, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
// styles
import MainStyle from '../Style/Styles';
import CameraModel from '../components/CameraModel';
import { Color } from '../constants/Constants';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useDispatch, useSelector } from 'react-redux';
import { RNCamera } from 'react-native-camera';
import uuid from 'react-native-uuid';
// iconsList
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import QRCodeScanner from 'react-native-qrcode-scanner';
import { createQrCodeScanhistory, getQrcodestring, getProductarticleCombination } from '../app/Api/ScanHistoryApi/api';
import Loader from '../components/Loader';
// import Geolocation from '@react-native-community/geolocation';
import Geolocation from 'react-native-geolocation-service';
import NetInfo from "@react-native-community/netinfo";
import RNAndroidLocationEnabler from 'react-native-android-location-enabler';
import { scanImageUploadFile } from '../app/Api/OtherApi/api'
import moment from 'moment';
import { baseURL } from '../../config'

let Sound = require('react-native-sound');
Sound.setCategory('Playback');
console.log(" baseURL+'wwwroot/POSAlert.wav", baseURL + 'POSAlert.wav')
let audio = new Sound(
  // 'https://ttflavours-admin-dev.eagletechsolutions.uk/Alert.wav',
  baseURL + 'beep-01a.mp3',
  //baseURL+'POSAlert.wav',
  null,
  error => {
    if (error) {
      console.log('failed to load the sound', error);
      return;
    }
    // if loaded successfully
    console.log(
      'duration in seconds: ' +
      audio.getDuration() +
      'number of channels: ' +
      audio.getNumberOfChannels(),
    );
  },
);

const QRCodeScannerScreen = ({ route }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { user, auth0Tokeninfo, coustomerSetting, OfflineScanHistory } = useSelector(state => state.userReducer);
  console.log("OfflineScanHistory=>,", OfflineScanHistory)
  const [openCamera, SetopenCamera] = useState(true)
  let scanner = useRef(null);
  const [isError, SetError] = useState(false)
  const [viewFocused, setViewFocused] = useState(false);
  // const [ScanImage, setScanImage] = useState(null)
  const [viewLoading, setViewLoading] = useState(false);
  const [showLoading, SetshowLoading] = useState(false)
  const [interval, setintervalobj] = React.useState(null);
  const [CombinationID, setCombinationID] = React.useState('');
  const [productID, setproductID] = React.useState('');
  // const [networkState, setnetworkState] = React.useState(false);
  // console.log("setnetworkState=>",networkState)
  const [offlinehistoryData, setofflinehistoryData] = React.useState([]);
  const [isConnected, setIsConnected] = useState(false);
  // console.log("setofflinehistoryData=>",offlinehistoryData)
  const [mapID, setMapId] = useState('')
  const cameraRef = useRef();
  const backButtonClick = () => {
    navigation.navigate('MyStuff');
  }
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
    requestLocationPermission()
    offlinescanhistory()
    const unsubscribe = navigation.addListener('focus', () => {
      requestLocationPermission()
      offlinescanhistory()
      //   setintervalobj(interval)
      //   const interval1 = setInterval(() => {
      //     requestLocationPermission()
      //      .then((res) => {
      //         // console.log("resProductchatdata", res.data)
      //       })
      //       .catch((err) => { })
      //   }, 1000);
      //   setintervalobj(interval1)
      // return () => clearInterval(interval);
    });
    return unsubscribe;
  }, []);

  const mapDispatchToProps = async (value) => {
    await dispatch({ type: 'update_redux', payload: value });
  };

  // const getOneTimeLocation = async (ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, data1) => {
  //   Geolocation.getCurrentPosition(
  //     //Will give you the current location
  //     position => {
  //       console.log('getOneTimeLocation position', position);
  //       //getting the Longitude from the location json
  //       const currentLongitude = JSON.stringify(position.coords.longitude);
  //       //getting the Latitude from the location json
  //       const currentLatitude = JSON.stringify(position.coords.latitude);
  //       // getNearBySpot(currentLatitude, currentLongitude);
  //       CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, currentLatitude, currentLongitude, data1)
  //     },
  //     error => {
  //       SetopenCamera(true)
  //       setViewLoading(false)
  //       console.log("ErrorPraveen=>", error.message)
  //       alert(error.message);
  //       // console.log('getOneTimeLocation error', error.message?.toLowerCase());
  //       // if (error.message?.toLowerCase() === "location permission was not granted.") {
  //       //   console.log('getOneTimeLocation 67');
  //       //   setViewLoading(false)
  //       //   // requestLocationPermission();
  //       // }
  //       // else {
  //       //   alert(error.message);
  //       //   setViewLoading(false)
  //       // }

  //     },
  //     {
  //       enableHighAccuracy: false,
  //       timeout: 30000,
  //       maximumAge: 1000,
  //     },
  //   );
  //   // setViewLoading(false)
  // };
  const getOneTimeLocation = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, data1) => {
    Geolocation.getCurrentPosition(
      position => {
        console.log("Posision=?>", position);
        //getting the Longitude from the location json
        const currentLongitude = JSON.stringify(position.coords.longitude);
        //getting the Latitude from the location json
        const currentLatitude = JSON.stringify(position.coords.latitude);
        CreateQrCodeScanhistory(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, currentLatitude, currentLongitude, data1)
      },
      error => {
        // See error code charts below.
        console.log("ErrorPraveen=>", error.code, error.message);
        requestLocationPermission()
        SetopenCamera(true)
        setViewLoading(false)
        alert(error.message);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
    // }
    // })
    console.log(location);
  }

  const hasAndroidPermission = async () => {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    return granted;
  }
  const requestLocationPermission = async () => {
    if (Platform.OS === 'ios') {
    }
    else {
      try {
        // const granted = await hasAndroidPermission()
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          clearInterval(interval)
          //To Check, If Permission is granted
          RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
            interval: 1000,
            fastInterval: 500,
          })
            .then(data => {
              // console.log('Permission data', data);
              SetshowLoading(false);
              setViewLoading(false);
              SetopenCamera(true)
            })
            .catch(err => {
              SetopenCamera(true)
              SetshowLoading(false);
              setViewLoading(false)
              alert('Error' + err.message + ', Code : ' + err.code);
            });
        }
        else {
          clearInterval(interval)
          SetopenCamera(true)
          SetshowLoading(false);
          setViewLoading(false)
          console.log("call")
          Alert.alert("Permission :" + granted)
        }
      } catch (err) {
        clearInterval(interval)
        SetopenCamera(true)
        console.warn(err);
        console.log("err 111", err)
      }
    }
  }
  const GetProductarticleCombinations = (targetId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url, data1) => {
    if (targetId !== null && targetId !== "" && targetId !== undefined) {
      setViewLoading(true)
      getProductarticleCombination(targetId, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("ScenData Combination ", res.data)
          if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
            setproductID(res.data?.articleID)
            setCombinationID(res.data?._id)
            let ProductID = res.data?.articleID
            let combinationID = res.data?._id
            getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
          }
          else {
            setproductID("");
            setViewLoading(false)
          }
        })
        .catch((err) => {
          console.log(err)
          setViewLoading(false)
        })
    }
  }
  const getProductid = (targetId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url, data1) => {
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
              // setViewLoading(false)
              let ProductID = res?.data?.mainTargetID
              let combinationID = ""
              getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
            }
            else if (res.data?.targetType === "productqrcodeattributes") {
              console.log("res.data?.targetType = ", res.data?.targetType)
              if (res?.data?.targetID !== null && res?.data?.targetID !== undefined && res?.data?.targetID !== "") {
                GetProductarticleCombinations(res?.data?.targetID, mapId, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
              }
              else {
                let ProductID = res?.data?.mainTargetID
                let combinationID = ""
                getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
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
          console.log(err)
          setproductID('');
        })
    }

  }
  const onOpen = (mapId, ProductID, combinationID, Url, SID) => {
    console.log("PraveenUrl", mapId)
    try {
      if (mapId !== null && mapId !== undefined && mapId !== "") {
        if (ProductID !== null && ProductID !== "" && ProductID !== undefined) {
          let url = Url
          console.log("ProductID=>302", ProductID)
          console.log("combinationID=>325", combinationID)
          navigation.navigate('Product_Detail', { ProductID, combinationID, url, SID })
          setViewLoading(false)
        }
        else {
          let ProductID = null;
          let url = Url
          let combinationID = CombinationID;
          navigation.navigate('Product_Detail', { ProductID, combinationID, url, SID })
          setViewLoading(false)
        }
      }
      else {
        setViewLoading(false)
        SetopenCamera(true)
        if (Url.slice(0, 4) === 'http') {
          Linking.openURL(Url);
        }
        else {
          Linking.openURL("https://" + Url)
        }
      }
    } catch (error) {
      console.log("ErrorMessege=>", error)
      setViewLoading(false)
      SetopenCamera(true)
    }
  }
  const offlinescanhistory = () => {
    let temp = []
    OfflineScanHistory.map((item) => {
      if (item?.userID === user?.id) {
        temp.push(item)
      }
    })
    setofflinehistoryData(temp)

  }

  const onSuccess = async ({ data }) => {
    console.log("qrCodeScanAction=>", coustomerSetting)
    clearInterval(interval)
    if (coustomerSetting?.qrCodeScanAction === "vibrate") {
      setTimeout(() => {
        // Vibration.vibrate()
        Vibration.vibrate()
      }, 300);
    }
    else if (coustomerSetting?.qrCodeScanAction === "beep") {
      audio.setVolume(1);
      audio.play(success => {
        console.log("success-", success)
        if (success) {
          // setPlaying(false);
          console.log('successfully finished playing');
        } else {
          // setPlaying(false);
          console.log('playback failed due to audio decoding errors');
        }
      });

    }
    else if (coustomerSetting?.qrCodeScanAction === "mute") {
    }

    const options = { quality: 0.5, base64: true };
    const data1 = await cameraRef.current.takePictureAsync(options);
    console.log("Data1=>", data1?.uri)
    if (data !== null && data !== "" && data !== undefined) {
      setViewLoading(true)
      SetopenCamera(false)
      var regex = /[?&]([^=#]+)=([^&#]*)/g,
        params = {},
        match;
      while ((match = regex.exec(data))) {
        params[match[1]] = match[2]
      }
      const { mapId, render, maptarget } = params
      console.log("mapId", mapId)
      let Qrcodetype = "";
      let QrcodeCombinationORdetails = "";
      let Url = data;
      console.log("maptarget=>", maptarget)
      // console.log("Qrcodetype=>", Qrcodetype)
      // console.log("QrcodeCombinationORdetails=>", QrcodeCombinationORdetails)
      // console.log("Url=>", Url)
      // if (mapId !== null && mapId !== undefined && mapId !== "") {
      //   ProductID = mapId;
      // }
      if (isConnected === true) {
        if (maptarget !== null && maptarget !== undefined && maptarget !== "") {
          Qrcodetype = maptarget;
        }
        if (render !== null && render !== undefined && render !== "") {
          QrcodeCombinationORdetails = render;
        }
        if (maptarget === "article") {
          if (render === "details") {
            let ProductID = mapId;
            let combinationID = ""
            console.log("146")
            setproductID(mapId)
            setMapId(mapId)
            getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
          }
          else if (render === "Combination") {
            setMapId(mapId)
            console.log("150")
            GetProductarticleCombinations(mapId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
          }
        }
        else if (maptarget === "product") {
          setMapId(mapId)
          console.log("155")
          getProductid(mapId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
        }
        else {
          console.log("158")
          let ProductID = "";
          let combinationID = ""
          setMapId(mapId)
          setproductID('')
          // setViewLoading(false)
          getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
        }
      }
      else if (isConnected === false) {
        console.log("NetworkError=>", isConnected)
        console.log("uuid.v4();=>", uuid.v4())
        // 8713f76a-32df-473d-9046-135d69b55752
        let ScanImage = data1?.uri
        let SID = ""
        let temp = OfflineScanHistory;
        let tep = {
          userID: user?.id,
          id: uuid.v4(),
          Url: Url,
          HistoryName: "URL" + (offlinehistoryData?.length + 1),
          // createdDate: moment(new Date()).add(1,'day')
          createdDate: (new Date())
        }
        temp.push(tep)
        // temp.push({ userID: user?.id  })
        // temp.map((userid) => {
        //   console.log("temp1=>", userid)
        //   if (user?.id === userid?.userID) {
        //     let ID = []
        //     let tep = {
        //       id: (OfflineScanHistory?.length + 1),
        //       Url: Url,
        //       HistoryName: "URL" + (OfflineScanHistory?.length + 1),
        //       createdDate: new Date()
        //     }
        //     userid?.userID.push(tep)
        //   }
        // })
        await mapDispatchToProps({ OfflineScanHistory: temp })
        navigation.navigate('ScanDetail', { Url, SID, ScanImage, tep })

      }
      // navigation.navigate('ScanDetail', { Url,ProductID,Qrcodetype,QrcodeCombinationORdetails})
      // CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url)
      // getOneTimeLocation(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
    }
    else {
      SetopenCamera(true)
      setViewLoading(false)
      Alert.alert("Qr Code Data Empty !")
      navigation.navigate('MyHomes')
    }
  }
  const CreateQrCodeScanhistory = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, LatitudeObj, LongitudeObj, data1) => {
    // getOneTimeLocation()
    if (user !== null && user !== "" && user !== undefined) {
      // console.log("usersfbjd=>",user.id)
      // const options = { quality: 0.5, base64: true };
      // const data1 = await cameraRef.current.takePictureAsync(options);
      // console.log("data1", data1)
      // setViewLoading(true)
      console.log('user=>', user?.id)
      var ScanhistoryModel = {
        "UserCompanyID": user?.id,
        "QrCodeID": "",
        "Latitude": LatitudeObj,
        "Longitude": LongitudeObj,
        "City": "City123",
        "County": "county123",
        "Country": "country13",
        'Postcode': "PostCode123",
        'DeviceOS': Platform.OS === "ios" ? 'ios' : 'android',
        'IsSavedToSTT': false,
        'scanDate': new Date(),
        'TargetID': ProductID,
        'TargetType': Qrcodetype,
        'IsDeleted': false,
        'CreatedBy': user?.id,
        'UpdatedBy': user?.id,
        'CreatedDate': new Date(),
        'UpdatedDate': new Date(),
        'IsMyWishList': false,
        'HistoryName': "URL",
        'URL': Url
      }
      // console.log("ScanImagesize", ScanImageObj.base64)
      console.log("ScanImageurl", ScanhistoryModel)

      // setViewLoading(false)
      createQrCodeScanhistory(user?.id, ScanhistoryModel, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // setViewLoading(false)
          // SetopenCamera(false)
          console.log("updatemy res.data", res.data)
          if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
            let SID = res.data?._id;
            console.log("ScanImageObj?.uri", data1?.uri)
            let ScanImage = data1?.uri;
            // if (data1 !== null && data1 !== "" &&
            //   data1 !== undefined && res.data?._id !== null &&
            //   res.data?._id !== undefined && res.data?._id !== "") {
            // fileUploadScanPost(SID, data1, Url)
            // onOpen(Url, SID, ScanImage)
            // navigation.navigate('ScanDetail', { Url, SID, ScanImage })
            if (coustomerSetting.isScanUrlOpen === false) {
              navigation.navigate('ScanDetail', { Url, SID, ScanImage })
              setViewLoading(false)
            }
            else if (coustomerSetting.isScanUrlOpen === true) {
              console.log("PraveenUpadhyay1")
              onOpen(mapId, ProductID, combinationID, Url, SID)
            }
            // }
            // else {
            //   // setViewLoading(false)
            //   // SetopenCamera(true)
            //   // navigation.navigate('ScanDetail', { Url, SID, ScanImage })
            //   // onOpen(Url, SID, ScanImage)
            //   if (coustomerSetting.isScanUrlOpen === false) {
            //     navigation.navigate('ScanDetail', { Url, SID, ScanImage })
            //   }
            //   else if (coustomerSetting.isScanUrlOpen === true) {
            //     onOpen(mapId, ProductID, combinationID, Url, SID)
            //     console.log("PraveenUpadhyay")
            //   }
            // }
          }
          else {
            setViewLoading(false)
            SetopenCamera(true)
            Alert.alert("History Not Generated")
            navigation.navigate('SideDrower')
          }

        })
        .catch((err) => {
          SetopenCamera(true)
          console.log(err)
          setViewLoading(false)
          Alert.alert("Authentication Faild Please Login Again")
          navigation.navigate('SideDrower')
        })
    }
    else {
      SetopenCamera(true)
      setViewLoading(false)
      console.log("usernotFound")
      navigation.navigate('SideDrower')
    }
  }
  const ScreenHeight = Dimensions.get("window").height - 110;
  const fileUploadScanPost = (SID, ScanImageObj, Url) => {
    let temp = []
    console.log("File", ScanImageObj.data)
    let tep = {
      'path': ScanImageObj.uri,
      'sourceURL': ScanImageObj.uri,
      'data': ScanImageObj.base64,
      // 'size': 11235
    }
    temp.push(tep)
    let UploadModel = {
      'TargetID': SID,
      'TargerType': 'scanImage',
      'FileList': temp,
      'FilePathList': []
    }
    let jsonStrigyfimodel = JSON.stringify(UploadModel)
    // console.log('datafg', jsonStrigyfimodel)
    scanImageUploadFile(jsonStrigyfimodel, user?.id, auth0Tokeninfo?.accessToken)
      .then((res) => {
        SetopenCamera(true)
        setViewLoading(false)
        console.log("res 332", res.data)
        if (res?.data.responseType === 'Success') {
          let ScanImage = ScanImageObj?.uri;
          // console.log("ScanImage=>",ScanImage)
          if (coustomerSetting === false) {
            navigation.navigate('ScanDetail', { Url, SID, ScanImage })
          }
          else {
            navigation.navigate('ScanDetail', { Url, SID, ScanImage })
          }
          // navigation.navigate('ScanDetail', { Url, SID, ScanImage })
        }
      });
  }
  // const setQrData = (Id) => {
  // }

  // const takePicture = async () => {
  //   const options = { quality: 0.5, base64: true };
  //   const data = await cameraRef.current.takePictureAsync(options);
  //   setScanImage(data?.uri);
  //   console.log("data.uri=>45", data?.uri);
  //   // SetopenCamera(false)
  // };
  // const onBarCodeRead = async (barcodes) => {
  //   // takePicture();
  //   const options = { quality: 0.5, base64: true };
  //   const data = await cameraRef.current.takePictureAsync(options);
  //   setScanImage(data?.uri);
  //   console.log("data.uri=>45", data?.uri);
  //   console.log("barcodes=>", barcodes.data)
  //   // barcodes.forEach((barcode) => {
  //   if (barcodes !== null && barcodes !== "" && barcodes !== undefined) {
  //     var regex = /[?&]([^=#]+)=([^&#]*)/g,
  //       // console.log("regex",regex)
  //       params = {},
  //       match;
  //     while ((match = regex.exec(barcodes?.data))) {
  //       params[match[1]] = match[2]
  //       console.log("match[1], match[2]", match[1], match[2])
  //     }
  //     // barcodes.forEach(barcode => console.log(barcode.data))
  //     const { mapId, render, maptarget } = params
  //     console.log("mapId", mapId)
  //     let ProductID = mapId;
  //     let Qrcodetype = maptarget;
  //     let QrcodeCombinationORdetails = render
  //     let Url = barcodes?.data;
  //     console.log("ProductID=>", ProductID)
  //     console.log("Qrcodetype=>", Qrcodetype)
  //     console.log("QrcodeCombinationORdetails=>", QrcodeCombinationORdetails)
  //     console.log("Url=>", Url)
  //     // navigation.navigate('ScanDetail', { Url,ProductID,Qrcodetype,QrcodeCombinationORdetails})
  //     // CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url)
  //   }
  //   else {
  //     Alert.alert("please repeat qrcode again!")
  //     navigation.navigate('SideDrower')
  //   }
  //   // })
  // };

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <Loader visible={viewLoading} />
      {openCamera ? (
        <View
          style={{
            height: ScreenHeight,
            width: '100%',
            position: 'absolute',
            zIndex: 1000,
          }}>
          {/* <QRCodeScanner
            reactivate={viewFocused}
            showMarker={viewFocused}
            reactivateTimeout={5}
            // reactivate={false}
            // ref={cameraRef}
            // ref={(node) => { this.scanner = node }}
            // ref={(node) => { console.log("node", node); scanner = node }}
            onRead={(e) => { onSuccess(e) }}
            cameraStyle={{ height: '100%', marginTop: 60 }}

            topContent={
              <View style={styles.HeaderContainer}>
                <Text style={styles.textBold}>STT  System </Text>
                <MaterialIcons name='qr-code-scanner' size={35} color='black' />
              </View>
            }
          /> */}
          {/* <CameraModel
            isError={isError}
            setQrData={qrdata => setQrData(qrdata)}
            visible={openCamera}
            close={backButtonClick}
          /> */}
          <RNCamera
            ref={cameraRef}
            style={{
              flex: 1,
              width: '100%',
              height: '100%',
            }}
            barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
            // onGoogleVisionBarcodesDetected={(e) => { barcodeRecognized(e), takePicture() }}
            // onBarCodeRead={(e)=>{barcodeRecognized.bind(e)}}
            onBarCodeRead={(e) => { onSuccess(e) }}
            reactivate={false}
            captureAudio={false}
          >
          </RNCamera>
        </View>
      ) : (
        <></>
      )}
      {/* <StatusBar backgroundColor={Color.themeColor} /> */}
      <Height height={50} />
      <MainTabScreen active='camera' />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  signtitle: {
    color: '#01337C',
    fontSize: 23,
    textAlign: 'center',
    fontWeight: '400',
  },
  margin: {
    marginHorizontal: 15,
    marginVertical: 15,
  },

  maincontainer: {
    flex: 1,
    paddingBottom: 61,
    backgroundColor: '#FBFBFB',
  },
});

export default QRCodeScannerScreen;
