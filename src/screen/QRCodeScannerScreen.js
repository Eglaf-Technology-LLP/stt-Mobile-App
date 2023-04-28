import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Dimensions, Text, Image, SafeAreaView, Platform, Alert, PermissionsAndroid, Vibration, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { request, PERMISSIONS } from 'react-native-permissions';

// styles
import MainStyle from '../Style/Styles';
import axios from "axios";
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
// import Geolocation from 'react-native-geolocation-service';
import NetInfo from "@react-native-community/netinfo";
// import RNAndroidLocationEnabler from 'react-native-android-location-enabler';
import { scanImageUploadFile } from '../app/Api/OtherApi/api'
import { NetworkInfo } from "react-native-network-info";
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
const ScreenHeight = Dimensions.get("window").height - 110;
const QRCodeScannerScreen = ({ route }) => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const { user, auth0Tokeninfo, coustomerSetting, OfflineScanHistory } = useSelector(state => state.userReducer);
    const [openCamera, SetopenCamera] = useState(true)
    let scanner = useRef(null);
    const [isError, SetError] = useState(false)
    const [viewFocused, setViewFocused] = useState(false);
    const [viewLoading, setViewLoading] = useState(false);
    const [showLoading, SetshowLoading] = useState(false)
    const [interval, setintervalobj] = React.useState(null);
    const [CombinationID, setCombinationID] = React.useState('');
    const [productID, setproductID] = React.useState('');
    const [offlinehistoryData, setofflinehistoryData] = React.useState([]);
    const [isConnected, setIsConnected] = useState(false);
    const [PersonalScanData, setPersonalScanData] = useState("")
    const [mapID, setMapId] = useState('')
    const cameraRef = useRef();
    const backButtonClick = () => {
        navigation.push('MyStuff');
    }
    useEffect(() => {
        request(Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA).then((result) => {
        })
        NetInfo.fetch().then((state) => {
            setIsConnected(state.isInternetReachable);
        });
        NetInfo.addEventListener((state) => {
            setIsConnected(state.isInternetReachable);
        });
    }, []);
    useEffect(() => {
        offlinescanhistory()
        const unsubscribe = navigation.addListener('focus', () => {
            offlinescanhistory()
        });
        return unsubscribe;
    }, []);
    const getOneTimeLocation = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, PersonalScanData) => {
        console.log("PersonalProductyId===?>", ProductID)
        Alert.alert("90 TimeLocation ==> " + mapId);
        const res = await axios.get('https://geolocation-db.com/json/')
        // Alert.alert("92 line",res ,"success")
        console.log("Praveen=>vxg", res.data)
        if (res.data !== null && res.data !== undefined && res.data !== "") {
            Alert.alert("95 TimeLocation ==> " + res.data);
            let currentLatitude = `${res.data?.latitude}`;
            let currentLongitude = `${res.data?.longitude}`;
            Alert.alert("98 currentLatitude ==> " + currentLongitude);
            Alert.alert("99 currentLongitude ==> " + currentLongitude);
            CreateQrCodeScanhistory(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, currentLatitude.toString(), currentLongitude.toString(), PersonalScanData)
        }
    }
    const mapDispatchToProps = async (value) => {
        await dispatch({ type: 'update_redux', payload: value });
    };
    const GetProductarticleCombinations = (targetId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url) => {
        if (targetId !== null && targetId !== "" && targetId !== undefined) {
            setViewLoading(true)
            getProductarticleCombination(targetId, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    // console.log("ScenData Combination ", res.data)
                    if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
                        setproductID(res.data?.articleID)
                        setCombinationID(res.data?._id)
                        let ProductID = res.data?.articleID
                        let combinationID = res.data?._id
                        getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)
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
    const getProductid = (targetId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url) => {
        // console.log("targetId = ", targetId)
        if (targetId !== null && targetId !== "" && targetId !== undefined) {
            setViewLoading(true)
            getQrcodestring(targetId, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    // console.log("ScenData Product", res.data)
                    // console.log("res.data?.targetType", res.data?.targetType)
                    if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
                        if (res.data?.targetType === "productqrcode") {
                            setproductID(res?.data?.mainTargetID);
                            // setViewLoading(false)
                            let ProductID = res?.data?.mainTargetID
                            let combinationID = ""
                            getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)
                        }
                        else if (res.data?.targetType === "productqrcodeattributes") {
                            // console.log("res.data?.targetType = ", res.data?.targetType)
                            if (res?.data?.targetID !== null && res?.data?.targetID !== undefined && res?.data?.targetID !== "") {
                                GetProductarticleCombinations(res?.data?.targetID, mapId, Qrcodetype, QrcodeCombinationORdetails, Url)
                            }
                            else {
                                let ProductID = res.data?._id
                                let combinationID = ""
                                getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)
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
                    console.log("PraveenError==>",err)
                    setproductID('');
                })
        }

    }
    const getProductidPersonal = (targetId, mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url) => {
        if (targetId !== null && targetId !== "" && targetId !== undefined) {
            setViewLoading(true)
            getQrcodestring(targetId, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("ScenData Personal", res.data)
                    // setproductID(targetId)
                    // setPersonalScanData(res.data)
                    let PersonalScanData = res.data
                    getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, PersonalScanData)
                    setViewLoading(false)
                })
                .catch((err) => {
                    setViewLoading(false)
                    console.log(err)
                    // setproductID('');
                })
        }
        else {
            setViewLoading(false)
        }
    }
    const onOpen = (mapId, ProductID, combinationID, Url, SID, Qrcodetype, PersonalScanData) => {
        console.log("PraveenUrl", mapId)
        try {
            if (mapId !== null && mapId !== undefined && mapId !== "") {
                if (Qrcodetype === "personal") {
                    console.log("PraveenUrl", PersonalScanData)
                    if (PersonalScanData.qrCodeType === "URL") {
                        if (PersonalScanData?.website ? PersonalScanData.website.slice(0, 4) === 'http' : <></>) {
                            Linking.openURL(PersonalScanData?.website);
                            SetopenCamera(true)
                            setViewLoading(false)
                        }
                        else {
                            Linking.openURL("https://" + PersonalScanData?.website)
                            SetopenCamera(true)
                            setViewLoading(false)
                        }
                    }
                    else if (PersonalScanData.qrCodeType === "Email") {
                        let url = `mailto:${PersonalScanData.email}?subject=${PersonalScanData.subject}&body=${PersonalScanData?.desctiption}`
                        Linking.openURL(url);
                        SetopenCamera(true)
                        setViewLoading(false)
                    }
                    else if (PersonalScanData.qrCodeType === "Phone") {
                        let url = `tel:${PersonalScanData.phoneNo}`
                        Linking.openURL(url);
                        SetopenCamera(true)
                        setViewLoading(false)
                        // Linking.sendIntent("android.settings.WIFI");
                    }
                    else if (PersonalScanData.qrCodeType === "SMS") {
                        let url = `sms:${PersonalScanData.phoneNo}?body=${PersonalScanData.desctiption}`
                        Linking.openURL(url);
                        SetopenCamera(true)
                        setViewLoading(false)
                    }
                    else if (PersonalScanData.qrCodeType === "Text" || PersonalScanData.qrCodeType === "Calendar" || PersonalScanData.qrCodeType === "Wifi" || PersonalScanData.qrCodeType === "MyQR") {
                        console.log("PersonalScanData.qrCodeType=>", PersonalScanData.qrCodeType)
                        navigation.push('PersonalScan_Details', { PersonalScanData })
                        SetopenCamera(true)
                        setViewLoading(false)
                    }
                }
                else if (ProductID !== null && ProductID !== "" && ProductID !== undefined) {
                    let url = Url
                    // console.log("ProductID=>302", ProductID)
                    // console.log("combinationID=>325", combinationID)  setViewLoading(false)
                    SetopenCamera(true)
                    navigation.push('Product_Detail', { ProductID, combinationID, url, SID })
                    setViewLoading(false)
                }
                else {
                    let ProductID = null;
                    let url = Url
                    let combinationID = CombinationID;
                    navigation.push('Product_Detail', { ProductID, combinationID, url, SID })
                    SetopenCamera(true)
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
        if (OfflineScanHistory?.length > 0) {
            OfflineScanHistory.map((item) => {
                if (item?.userID === user?.id) {
                    temp.push(item)
                }
            })
        }
        setofflinehistoryData(temp)
    }
    const onSuccessNew = ({ data, image }) => {

        // setPermissionResult(data)
        console.log(image)
        alert(data)



    }
    const onSuccess = async ({ data, image }) => {
        // Alert.alert("457 line barcodes length " + barcodes.length);
        // barcodes.map(async (Item) => {
        // console.log("Item=>", Item)
        // if (data !== null && data !== "" && data !== undefined) {
            // Alert.alert("461 line barcodes data " + barcodes[0].rawData);
            // let data = barcodes[0].rawData
            // console.log("Itembarcodes=>", barcodes[0])
            console.log("data===>",data)
            alert('Success', data)
            if (coustomerSetting?.qrCodeScanAction === "vibrate") {
                setTimeout(() => {
                    Vibration.vibrate()
                }, 300);
            }
            else if (coustomerSetting?.qrCodeScanAction === "beep") {
                audio.setVolume(1);
                audio.play(success => {
                    console.log("success-", success)
                    if (success) {
                    } else {
                    }
                });
            }
            else if (coustomerSetting?.qrCodeScanAction === "mute") {
            }
            if (data !== null && data !== "" && data !== undefined) {
                // Alert.alert("479 Line",data ,"success")
                alert('Success326')
                setViewLoading(true)
                SetopenCamera(false)
                var regex = /[?&]([^=#]+)=([^&#]*)/g,
                    params = {},
                    match;
                while ((match = regex.exec(data))) {
                    params[match[1]] = match[2]
                }
                const { mapId, render, maptarget } = params
                let ScanImage = image
                let Url = data
                let temp = OfflineScanHistory;
                let tep = {
                    userID: user?.id,
                    id: uuid.v4(),
                    Url: Url,
                    HistoryName: "URL" + (offlinehistoryData?.length + 1),
                    createdDate: (new Date())
                }
                temp.push(tep)
                await mapDispatchToProps({ OfflineScanHistory: temp })
                // if (isConnected === true && coustomerSetting.isScanUrlOpen === true && mapId !== null && mapId !== undefined && mapId !== "")
                if (isConnected === true && coustomerSetting.isScanUrlOpen === true) {
                    setViewLoading(true)
                    SetopenCamera(false)
                    console.log("mapId", mapId)
                    let Qrcodetype = "";
                    let QrcodeCombinationORdetails = "";
                    let Url = data;
                    if (maptarget !== null && maptarget !== undefined && maptarget !== "") {
                        Qrcodetype = maptarget;
                    }
                    if (render !== null && render !== undefined && render !== "") {
                        QrcodeCombinationORdetails = render;
                    }
                    // Alert.alert("517 line barcodes maptarget " + maptarget);
                    // Alert.alert("518 line barcodes render " + render);
                    // Alert.alert("518 line barcodes render " + mapId);
                    alert('Success3265', mapId)
                    if (maptarget === "article") {
                        if (render === "details") {
                            let ProductID = mapId;
                            let combinationID = ""
                            console.log("146")
                            setproductID(mapId)
                            setMapId(mapId)
                            getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)
                        }
                        else if (render === "Combination") {
                            setMapId(mapId)
                            console.log("150")
                            GetProductarticleCombinations(mapId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url)
                        }
                    }
                    else if (maptarget === "product") {
                        setMapId(mapId)
                        console.log("155")
                        getProductid(mapId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url)
                    }
                    else if (maptarget === "personal") {
                        let ProductID = mapId;
                        let combinationID = ""
                        setproductID(mapId)
                        setMapId(mapId)
                        getProductidPersonal(mapId, mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)

                    }
                    else {
                        console.log("158")
                        let ProductID = "";
                        let combinationID = ""
                        setMapId(mapId)
                        setproductID('')
                        // setViewLoading(false)
                        getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)
                    }
                }
                else if (isConnected === false || coustomerSetting.isScanUrlOpen === false) {
                    setTimeout(() => {
                        audio.pause();
                        Vibration.cancel();
                    }, 300)
                    navigation.push('ScanDetail', { Url, ScanImage, tep })
                    SetopenCamera(true)
                    setViewLoading(false)
                }
                // navigation.push('ScanDetail', { Url,ProductID,Qrcodetype,QrcodeCombinationORdetails})
                // CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url)
                // getOneTimeLocation(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
            }
            else {
                SetopenCamera(true)
                setViewLoading(false)
                Alert.alert("Qr Code Data Empty !")
                navigation.push('MyHomes')
            }
        // }
    }
    const CreateQrCodeScanhistory = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, LatitudeObj, LongitudeObj, PersonalScanData) => {
        if (user !== null && user !== "" && user !== undefined) {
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
                'TargetID': mapId,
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
            console.log("ScanImageurl", ScanhistoryModel)
            createQrCodeScanhistory(user?.id, ScanhistoryModel, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("updatemy res.data", res.data)
                    if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
                        let SID = res.data?._id;
                        onOpen(mapId, ProductID, combinationID, Url, SID, Qrcodetype, PersonalScanData)
                    }
                    else {
                        setViewLoading(false)
                        SetopenCamera(true)
                        Alert.alert("History Not Generated")
                        navigation.push('SideDrower')
                    }
                })
                .catch((err) => {
                    SetopenCamera(true)
                    console.log('PraveenError=>',err)
                    setViewLoading(false)
                    Alert.alert("Authentication Faild Please Login Again")
                    navigation.push('SideDrower')
                })
        }
        else {
            SetopenCamera(true)
            setViewLoading(false)
            console.log("usernotFound")
            navigation.push('SideDrower')
        }
    }
    const barcodeRecognized = async ({ barcodes, image }) => {
        Alert.alert("457 line barcodes length " + barcodes.length);
        // barcodes.map(async (Item) => {
        // console.log("Item=>", Item)
        if (barcodes.length > 0) {
            Alert.alert("461 line barcodes data " + barcodes[0].rawData);
            let data = barcodes[0].rawData
            console.log("Itembarcodes=>", barcodes[0])
            if (coustomerSetting?.qrCodeScanAction === "vibrate") {
                setTimeout(() => {
                    Vibration.vibrate()
                }, 300);
            }
            else if (coustomerSetting?.qrCodeScanAction === "beep") {
                audio.setVolume(1);
                audio.play(success => {
                    console.log("success-", success)
                    if (success) {
                    } else {
                    }
                });
            }
            else if (coustomerSetting?.qrCodeScanAction === "mute") {
            }
            if (data !== null && data !== "" && data !== undefined) {
                // Alert.alert("479 Line",data ,"success")
                setViewLoading(true)
                SetopenCamera(false)
                var regex = /[?&]([^=#]+)=([^&#]*)/g,
                    params = {},
                    match;
                while ((match = regex.exec(data))) {
                    params[match[1]] = match[2]
                }
                const { mapId, render, maptarget } = params
                let ScanImage = image
                let Url = data
                let temp = OfflineScanHistory;
                let tep = {
                    userID: user?.id,
                    id: uuid.v4(),
                    Url: Url,
                    HistoryName: "URL" + (offlinehistoryData?.length + 1),
                    createdDate: (new Date())
                }
                temp.push(tep)
                await mapDispatchToProps({ OfflineScanHistory: temp })
                // if (isConnected === true && coustomerSetting.isScanUrlOpen === true && mapId !== null && mapId !== undefined && mapId !== "")
                if (isConnected === true && coustomerSetting.isScanUrlOpen === true) {
                    setViewLoading(true)
                    SetopenCamera(false)
                    console.log("mapId", mapId)
                    let Qrcodetype = "";
                    let QrcodeCombinationORdetails = "";
                    let Url = data;
                    if (maptarget !== null && maptarget !== undefined && maptarget !== "") {
                        Qrcodetype = maptarget;
                    }
                    if (render !== null && render !== undefined && render !== "") {
                        QrcodeCombinationORdetails = render;
                    }
                    Alert.alert("517 line barcodes maptarget " + maptarget);
                    Alert.alert("518 line barcodes render " + render);
                    Alert.alert("518 line barcodes render " + mapId);
                    if (maptarget === "article") {
                        if (render === "details") {
                            let ProductID = mapId;
                            let combinationID = ""
                            console.log("146")
                            setproductID(mapId)
                            setMapId(mapId)
                            getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)
                        }
                        else if (render === "Combination") {
                            setMapId(mapId)
                            console.log("150")
                            GetProductarticleCombinations(mapId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url)
                        }
                    }
                    else if (maptarget === "product") {
                        setMapId(mapId)
                        console.log("155")
                        getProductid(mapId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url)
                    }
                    else if (maptarget === "personal") {
                        let ProductID = mapId;
                        let combinationID = ""
                        setproductID(mapId)
                        setMapId(mapId)
                        getProductidPersonal(mapId, mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)

                    }
                    else {
                        console.log("158")
                        let ProductID = "";
                        let combinationID = ""
                        setMapId(mapId)
                        setproductID('')
                        // setViewLoading(false)
                        getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)
                    }
                }
                else if (isConnected === false || coustomerSetting.isScanUrlOpen === false) {
                    setTimeout(() => {
                        audio.pause();
                        Vibration.cancel();
                    }, 300)
                    navigation.push('ScanDetail', { Url, ScanImage, tep })
                    SetopenCamera(true)
                    setViewLoading(false)
                }
                // navigation.push('ScanDetail', { Url,ProductID,Qrcodetype,QrcodeCombinationORdetails})
                // CreateQrCodeScanhistory(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url)
                // getOneTimeLocation(ProductID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
            }
            else {
                SetopenCamera(true)
                setViewLoading(false)
                Alert.alert("Qr Code Data Empty !")
                navigation.push('MyHomes')
            }
        }
    }

    // const onSuccess = (e) => {
    //     Alert.alert(e.data)


    // };
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <Loader visible={viewLoading} />
            {openCamera ? (
                <RNCamera
                    style={{
                        flex: 1,
                        width: '100%',
                        height: '100%',
                    }}

                    barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
                    detectedImageInEvent={true}
                    // googleVisionBarcodeType={RNCamera.Constants.GoogleVisionBarcodeDetection.BarcodeType.QR_CODE}
                    // googleVisionBarcodeType={RNCamera.Constants.GoogleVisionBarcodeDetection.BarcodeType.ALL}
                    // onBarCodeRead={(e) => { onSuccess(e) }}
                    onBarCodeRead={onSuccess}
                    ref={cameraRef}
                    // onGoogleVisionBarcodesDetected={(e) => { barcodeRecognized(e) }}
                    // reactivate={false}
                    captureAudio={false}
                >
                </RNCamera>
            ) : <></>}
            {/* {openCamera ? (
                <View
                    style={{
                        height: ScreenHeight,
                        width: '100%',
                        position: 'absolute',
                        zIndex: 1000,
                    }}>

                        {
                            Platform.OS === "ios" ? 
                            <QRCodeScanner
                            onRead={onSuccess}
                            reactivate={true}
                            reactivateTimeout={2000}
                            containerStyle={{
                                alignItems: 'center',
                                justifyContent: 'center',
                             }}
                            cameraStyle={{
                                width: '100%',
                                height: '100%',
        
                            }}
        
                        />
                             :
                        
                    <RNCamera
                        ref={cameraRef}
                        style={{
                            flex: 1,
                            width: '100%',
                            height: '100%',
                        }}
                        
                        // barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
                        detectedImageInEvent={true}
                        // googleVisionBarcodeType={RNCamera.Constants.GoogleVisionBarcodeDetection.BarcodeType.QR_CODE}
                        // googleVisionBarcodeType={RNCamera.Constants.GoogleVisionBarcodeDetection.BarcodeType.ALL}
                        // onBarCodeRead={(e) => { onSuccess(e) }}
                        onBarCodeRead={(e) => { onSuccessNew(e) }}

                        // onGoogleVisionBarcodesDetected={(e) => { barcodeRecognized(e) }}
                        reactivate={false}
                        captureAudio={false}
                    >
                    </RNCamera>
                    }
                </View>
            ) : (
                <></>
            )} */}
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
