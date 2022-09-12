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
// import { RNCamera } from 'react-native-camera';
// iconsList

import QRCodeScanner from 'react-native-qrcode-scanner';
import { createQrCodeScanhistory } from '../app/Api/ScanHistoryApi/api';
import Loader from '../components/Loader';
const QRCodeScannerScreen = ({ route }) => {

  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [openCamera, SetopenCamera] = useState(true)
  let scanner = useRef(null);
  const [isError, SetError] = useState(false)
  const [viewFocused, setViewFocused] = useState(false);
  const [ScanImage, setScanImage] = useState('')
  const [viewLoading, setViewLoading] = useState(false);

  const backButtonClick = () => {
    //navigation.navigate('SideDrower');
    navigation.navigate('MyStuff');
  }
  useEffect(() => {
    // try {
    //   scanner.reactivate();
    //   console.log("30,=>", "call Done")
    //   const unsubscribe = navigation.addListener('focus', () => {
    //     scanner.reactivate()
    //     console.log("32,=>", "call Done")
    //   });

    //   return unsubscribe;
    // } catch (error) {
    //   console.log("36,=>", error)
    // }
    // hasAndroidPermission()
  }, []);

  // const hasAndroidPermission = async () => {
  //   console.log("call")
  //   const permission =
  //     PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION;

  //   const hasPermission =
  //     await PermissionsAndroid.check(permission);
  //   if (hasPermission) {
  //     return true;
  //   }

  //   const status = await PermissionsAndroid.request(permission);
  //   console.log("status", status)
  //   return status === 'granted';

  // }
  const onSuccess = ({ data }) => {
    console.log("Data =", data)
    console.log("auth0Tokeninfo 30 =>", auth0Tokeninfo)

    if (data !== null && data !== "" && data !== undefined) {
      setViewLoading(true)
      var regex = /[?&]([^=#]+)=([^&#]*)/g,
        params = {},
        match;
      while ((match = regex.exec(data))) {
        params[match[1]] = match[2]
        // console.log(match[1], match[2])
      }
      const { mapId, render, maptarget } = params
      console.log("mapId", mapId)
      let ProductID = mapId;
      let Qrcodetype = maptarget;
      let QrcodeCombinationORdetails = render
      let Url = data;
      console.log("ProductID=>", ProductID)
      console.log("Qrcodetype=>", Qrcodetype)
      console.log("QrcodeCombinationORdetails=>", QrcodeCombinationORdetails)
      console.log("Url=>", Url)
      // navigation.navigate('ScanDetail', { Url,ProductID,Qrcodetype,QrcodeCombinationORdetails})
      CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url)
    }
    else {
      setViewLoading(false)
      Alert.alert("please repeat qrcode again!")
      navigation.navigate('SideDrower')
    }
    // "https://stt-temp.eagletechsolutions.uk/productdetails?mapId=62ea0c668162c79d6bc3e55c&render=details&maptarget=article"
    // var regex = /[?&]([^=#]+)=([^&#]*)/g,
    //   params = {},
    //   match;
    // while ((match = regex.exec(data))) {
    //   params[match[1]] = match[2]
    //   console.log(match[1], match[2])
    // }
    // const { mapId } = params
    // console.log("mapId", mapId)
    // let ProductID = mapId
    // if (mapId !== null && mapId !== "" && mapId !== "") {
    //   navigation.navigate('Product_Detail', { ProductID })
    // }
    // else {
    //   navigation.navigate('SideDrower')
    // }

    // console.log("call")
    // console.log("Data=" ,data)

  }
  const CreateQrCodeScanhistory = (ProductID, Qrcodetype, QrcodeCombinationORdetails, Url) => {
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true)
      console.log('user=>', user?.id)
      var ScanhistoryModel = {
        "UserCompanyID": user?.id,
        "QrCodeID": "",
        "Latitude": "Lat123",
        "Longitude": 'Log123',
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
      console.log("ScanhistoryModel=>", ScanhistoryModel)
      console.log("auth0Tokeninfo => ", auth0Tokeninfo)
      createQrCodeScanhistory(user?.id, ScanhistoryModel, auth0Tokeninfo?.accessToken)
        .then((res) => {
          setViewLoading(false)
          console.log("updatemy res.data", res.data)
          if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
            let SID = res.data?._id
            navigation.navigate('ScanDetail', { Url, SID, ScanImage })
          }
          else {
            setViewLoading(false)
            Alert.alert("please repeat qrcode again!")
            navigation.navigate('SideDrower')
          }

        })
        .catch((err) => {
          console.log(err)
          setViewLoading(false)
          Alert.alert("please repeat qrcode again!")
          navigation.navigate('SideDrower')
        })
    }
    else {
      console.log("usernotFound")
      navigation.navigate('SideDrower')
    }
  }
  // const setQrData = (Id) => {
  // }
  // const cameraRef = useRef();
  // const takePicture = async () => {
  // const options = { quality: 0.5, base64: true };
  // const data = await cameraRef.current.takePictureAsync(options);
  // setScanImage(data?.uri);
  // console.log("data.uri=>45", data?.uri);
  // // SetopenCamera(false)
  // };
  // const onBarCodeRead = ( barcodes ) => {
  // // takePicture();
  // console.log("barcodes=>", barcodes.data)
  // // barcodes.forEach((barcode) => {
  // if (barcodes !== null && barcodes !== "" && barcodes !== undefined) {
  // var regex = /[?&]([^=#]+)=([^&#]*)/g,
  // // console.log("regex",regex)
  // params = {},
  // match;
  // while ((match = regex.exec(barcodes?.data))) {
  // params[match[1]] = match[2]
  // console.log("match[1], match[2]", match[1], match[2])
  // }
  // // barcodes.forEach(barcode => console.log(barcode.data))
  // const { mapId, render, maptarget } = params
  // console.log("mapId", mapId)
  // let ProductID = mapId;
  // let Qrcodetype = maptarget;
  // let QrcodeCombinationORdetails = render
  // let Url = barcodes?.data;
  // console.log("ProductID=>", ProductID)
  // console.log("Qrcodetype=>", Qrcodetype)
  // console.log("QrcodeCombinationORdetails=>", QrcodeCombinationORdetails)
  // console.log("Url=>", Url)
  // // navigation.navigate('ScanDetail', { Url,ProductID,Qrcodetype,QrcodeCombinationORdetails})
  // CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url)
  // }
  // else {
  // Alert.alert("please repeat qrcode again!")
  // navigation.navigate('SideDrower')
  // }
  // // })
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
          <QRCodeScanner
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
          />
          {/* <CameraModel
            isError={isError}
            setQrData={qrdata => setQrData(qrdata)}
            visible={openCamera}
            close={backButtonClick}
          /> */}
          {/* <RNCamera
            ref={cameraRef}
            style={{
              flex: 1,
              width: '100%',
              height: '100%', marginTop: 60
            }}
            // onGoogleVisionBarcodesDetected={(e) => { barcodeRecognized(e), takePicture() }}
            // onBarCodeRead={(e)=>{barcodeRecognized.bind(e)}}
            onBarCodeRead={onBarCodeRead.bind()}
            reactivate={false}
          >
          </RNCamera> */}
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
