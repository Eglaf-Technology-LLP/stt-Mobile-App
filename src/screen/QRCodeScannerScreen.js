import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, StatusBar, Text, Image, SafeAreaView, Platform, Alert, PermissionsAndroid } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
// styles
import MainStyle from '../Style/Styles';
import CameraModel from '../components/CameraModel';
import { Color } from '../constants/Constants';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import { RNCamera } from 'react-native-camera';
// iconsList

import QRCodeScanner from 'react-native-qrcode-scanner';
import { createQrCodeScanhistory } from '../app/Api/ScanHistoryApi/api';
import Loader from '../components/Loader';
import Geolocation from '@react-native-community/geolocation';
import RNAndroidLocationEnabler from 'react-native-android-location-enabler';
import { scanImageUploadFile } from '../app/Api/OtherApi/api'
const QRCodeScannerScreen = ({ route }) => {

  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [openCamera, SetopenCamera] = useState(true)
  let scanner = useRef(null);
  const [isError, SetError] = useState(false)
  const [viewFocused, setViewFocused] = useState(false);
  // const [ScanImage, setScanImage] = useState(null)
  const [viewLoading, setViewLoading] = useState(false);
  const [showLoading, SetshowLoading] = useState(false)
  const cameraRef = useRef();
  const backButtonClick = () => {
    //navigation.navigate('SideDrower');
    navigation.navigate('MyStuff');
  }
  // useEffect(() => {
  //   // try {
  //   //   scanner.reactivate();
  //   //   console.log("30,=>", "call Done")
  //   //   const unsubscribe = navigation.addListener('focus', () => {
  //   //     scanner.reactivate()
  //   //     console.log("32,=>", "call Done")
  //   //   });

  //   //   return unsubscribe;
  //   // } catch (error) {
  //   //   console.log("36,=>", error)
  //   // }
  //   // hasAndroidPermission()
  //   // requestLocationPermission()
  // }, []);

  useEffect(() => {
    requestLocationPermission()
    const unsubscribe = navigation.addListener('focus', () => {
      requestLocationPermission()
    });

    return unsubscribe;
  }, []);

  const getOneTimeLocation = async (ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, data1) => {
    Geolocation.getCurrentPosition(
      //Will give you the current location
      position => {
        console.log('getOneTimeLocation position', position);
        //getting the Longitude from the location json
        const currentLongitude = JSON.stringify(position.coords.longitude);
        //getting the Latitude from the location json
        const currentLatitude = JSON.stringify(position.coords.latitude);
        // getNearBySpot(currentLatitude, currentLongitude);
        CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, currentLatitude, currentLongitude, data1)
      },
      error => {
        SetopenCamera(true)
        setViewLoading(false)
        alert(error.message);
        // console.log('getOneTimeLocation error', error.message?.toLowerCase());
        // if (error.message?.toLowerCase() === "location permission was not granted.") {
        //   console.log('getOneTimeLocation 67');
        //   setViewLoading(false)
        //   // requestLocationPermission();
        // }
        // else {
        //   alert(error.message);
        //   setViewLoading(false)
        // }

      },
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 1000,
      },
    );
    // setViewLoading(false)
  };

  const hasAndroidPermission = async () => {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      // {
      //   title: 'Location Access Required',
      //   message: 'This App needs to Access your location',
      //   buttonPositive: 'OK',
      // },
    );
    return granted;
  }
  const requestLocationPermission = async () => {
    // SetshowLoading(true);
    if (Platform.OS === 'ios') {
      //getOneTimeLocation();
    } else {
      try {
        const granted = await hasAndroidPermission()
        // const granted = await PermissionsAndroid.request(
        //   PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        //   // {
        //   //   title: 'Location Access Required',
        //   //   message: 'This App needs to Access your location',
        //   // },
        // );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          //To Check, If Permission is granted
          RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
            interval: 10000,
            fastInterval: 5000,
          })
            .then(data => {
              console.log('Permission data', data);
              SetshowLoading(false);
              setViewLoading(false);
              SetopenCamera(true)
              // setTimeout(() => {
              //   getOneTimeLocation();
              // }, 1000);
            })
            .catch(err => {
              SetopenCamera(true)
              SetshowLoading(false);
              setViewLoading(false)
              alert('Error ' + err.message + ', Code : ' + err.code);
            });
        }
        else {
          SetopenCamera(true)
          SetshowLoading(false);
          setViewLoading(false)
          console.log("call")

          Alert.alert("Permission :" + granted)
          // const result = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION)
          // console.log("result",result)
          // if (result === false) {
          //   const status = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION)
          //   console.log("134",status)
          //   if (status === 'never_ask_again') {
          //     // Your code
          //     requestLocationPermission()
          //   }
          //   else if (status === 'denied') {
          //     requestLocationPermission()
          //   }
          //   else if (status === 'granted') {
          //     // Your code
          //   }
          // }

          // if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {


          //   let test = await hasAndroidPermission()
          // }
          // else if (granted === PermissionsAndroid.RESULTS.DENIED) {
          //   console.log("granted", 136)
          //   let test = await hasAndroidPermission()
          // }


          // backButtonClick()
        }
      } catch (err) {
        // SetshowLoading(false);
        SetopenCamera(true)
        console.warn(err);
        console.log("err 111", err)
        // backButtonClick()
      }
    }
  }

  const onSuccess = async ({ data }) => {
    const options = { quality: 0.5, base64: true };
    const data1 = await cameraRef.current.takePictureAsync(options);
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
      let ProductID = "";
      let Qrcodetype = "";
      let QrcodeCombinationORdetails ="";
      let Url = data;
      console.log("ProductID=>", ProductID)
      console.log("Qrcodetype=>", Qrcodetype)
      console.log("QrcodeCombinationORdetails=>", QrcodeCombinationORdetails)
      console.log("Url=>", Url)
      if(mapId!==null&&mapId!==undefined&&mapId!==""){
        ProductID=mapId;
      }
      if(maptarget!==null&&maptarget!==undefined&&maptarget!==""){
        Qrcodetype=maptarget;
      }
      if(render!==null&&render!==undefined&&render!==""){
        QrcodeCombinationORdetails=render;
      }
      // navigation.navigate('ScanDetail', { Url,ProductID,Qrcodetype,QrcodeCombinationORdetails})
      // CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url)
      getOneTimeLocation(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
    }
    else {
      SetopenCamera(true)
      setViewLoading(false)
      Alert.alert("please repeat qrcode again!")
      navigation.navigate('MyHomes')
    }
  }

  const CreateQrCodeScanhistory = async (ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, LatitudeObj, LongitudeObj, data1) => {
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
            if (data1 !== null && data1 !== "" &&
              data1 !== undefined && res.data?._id !== null &&
              res.data?._id !== undefined && res.data?._id !== "") {
              fileUploadScanPost(SID, data1, Url)
            }
            else {
              setViewLoading(false)
              SetopenCamera(true)
              navigation.navigate('ScanDetail', { Url, SID, ScanImage })
            }
          }
          else {
            setViewLoading(false)
            SetopenCamera(true)
            Alert.alert("please repeat qrcode again!")
            navigation.navigate('SideDrower')
          }

        })
        .catch((err) => {
          SetopenCamera(true)
          console.log(err)
          setViewLoading(false)
          Alert.alert("please repeat qrcode again!")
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
          navigation.navigate('ScanDetail', { Url, SID, ScanImage })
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
            height: '100%',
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
              height: '100%', marginTop: 60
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
