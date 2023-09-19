import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Dimensions, Text, Image, SafeAreaView, Platform, Alert, PermissionsAndroid, Vibration, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
// import { request, PERMISSIONS } from 'react-native-permissions';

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
import NetInfo from "@react-native-community/netinfo";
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
    const [isBarcodeScannerEnabled, setisBarcodeScannerEnabled] = useState(true)
    const [mapID, setMapId] = useState('')
    const cameraRef = useRef();
    const backButtonClick = () => {
        navigation.push('MyStuff');
    }
    useEffect(() => {
        // request(Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA).then((result) => {
        // })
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
            SetopenCamera(true)
            setisBarcodeScannerEnabled(true)
        });
        return unsubscribe;
    }, []);
    const getOneTimeLocation = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, PersonalScanData) => {
        console.log("PersonalProductyId===?>", ProductID)
        const res = await axios.get('https://geolocation-db.com/json/')
        console.log("Praveen=>vxg", res.data)
        if (res.data !== null && res.data !== undefined && res.data !== "") {
            let currentLatitude = `${res.data?.latitude}`;
            let currentLongitude = `${res.data?.longitude}`;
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
                    console.log("PraveenError==>", err)
                    setViewLoading(false)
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
                            setisBarcodeScannerEnabled(true)
                            setViewLoading(false)
                        }
                        else {
                            Linking.openURL("https://" + PersonalScanData?.website)
                            SetopenCamera(true)
                            setisBarcodeScannerEnabled(true)
                            setViewLoading(false)
                        }
                    }
                    else if (PersonalScanData.qrCodeType === "Email") {
                        let url = `mailto:${PersonalScanData.email}?subject=${PersonalScanData.subject}&body=${PersonalScanData?.desctiption}`
                        Linking.openURL(url);
                        SetopenCamera(true)
                        setisBarcodeScannerEnabled(true)
                        setViewLoading(false)
                    }
                    else if (PersonalScanData.qrCodeType === "Phone") {
                        let url = `tel:${PersonalScanData.phoneNo}`
                        Linking.openURL(url);
                        SetopenCamera(true)
                        setisBarcodeScannerEnabled(true)
                        setViewLoading(false)
                        // Linking.sendIntent("android.settings.WIFI");
                    }
                    else if (PersonalScanData.qrCodeType === "SMS") {
                        let url = `sms:${PersonalScanData.phoneNo}?body=${PersonalScanData.desctiption}`
                        Linking.openURL(url);
                        SetopenCamera(true)
                        setisBarcodeScannerEnabled(true)
                        setViewLoading(false)
                    }
                    else if (PersonalScanData.qrCodeType === "Text" || PersonalScanData.qrCodeType === "Calendar" || PersonalScanData.qrCodeType === "Wifi" || PersonalScanData.qrCodeType === "MyQR") {
                        console.log("PersonalScanData.qrCodeType=>", PersonalScanData.qrCodeType)
                        navigation.push('PersonalScan_Details', { PersonalScanData })
                        // SetopenCamera(true)
                        // setisBarcodeScannerEnabled(true)
                        setViewLoading(false)
                    }
                }
                else if (ProductID !== null && ProductID !== "" && ProductID !== undefined) {
                    let url = Url
                    // console.log("ProductID=>302", ProductID)
                    // console.log("combinationID=>325", combinationID)  setViewLoading(false)
                    // SetopenCamera(true)
                    // setisBarcodeScannerEnabled(true)
                    navigation.push('Product_Detail', { ProductID, combinationID, url, SID })
                    setViewLoading(false)
                }
                else {
                    let ProductID = null;
                    let url = Url
                    let combinationID = CombinationID;
                    navigation.push('Product_Detail', { ProductID, combinationID, url, SID })
                    // SetopenCamera(true)
                    // setisBarcodeScannerEnabled(true)
                    setViewLoading(false)
                }
            }
            else {
                setViewLoading(false)
                SetopenCamera(true)
                setisBarcodeScannerEnabled(true)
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
            setisBarcodeScannerEnabled(true)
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
    const onSuccess = async (data, image) => {
        console.log("image===>", image)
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
                if (mapId !== null && mapId !== undefined && mapId !== "") {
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
                else {
                    setTimeout(() => {
                        audio.pause();
                        Vibration.cancel();
                    }, 300)
                    navigation.push('ScanDetail', { Url, ScanImage, tep })
                    // SetopenCamera(true)
                    // setisBarcodeScannerEnabled(true)
                    setViewLoading(false)
                }
            }
            else {
                // console.log("Praveen upadhyay")
                setTimeout(() => {
                    audio.pause();
                    Vibration.cancel();
                }, 300)
                navigation.push('ScanDetail', { Url, ScanImage, tep })
                // SetopenCamera(true)
                // setisBarcodeScannerEnabled(true)
                setViewLoading(false)
            }
        }
        else {
            // SetopenCamera(true)
            // setisBarcodeScannerEnabled(true)
            setViewLoading(false)
            Alert.alert("Qr Code Data Empty !")
            navigation.push('MyHomes')
        }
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
                'TargetID': mapId ? mapId : "",
                'TargetType': Qrcodetype ? Qrcodetype : "",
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
                        // SetopenCamera(true)
                        // setisBarcodeScannerEnabled(true)
                        Alert.alert("History Not Generated")
                        navigation.push('SideDrower')
                    }
                })
                .catch((err) => {
                    // SetopenCamera(true)
                    // setisBarcodeScannerEnabled(true)
                    console.log('PraveenError=>', err)
                    setViewLoading(false)
                    Alert.alert("Authentication Faild Please Login Again")
                    navigation.push('SideDrower')
                })
        }
        else {
            // SetopenCamera(true)
            // setisBarcodeScannerEnabled(true)
            setViewLoading(false)
            console.log("usernotFound")
            navigation.push('SideDrower')
        }
    }
    const barcodeRecognized = async ({ barcodes, image }) => {
        if (barcodes.length > 0) {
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
                        getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url)
                    }
                }
                else if (isConnected === false || coustomerSetting.isScanUrlOpen === false) {
                    SetopenCamera(false)
                    setTimeout(() => {
                        audio.pause();
                        Vibration.cancel();
                    }, 300)
                    navigation.push('ScanDetail', { Url, ScanImage, tep })
                    // SetopenCamera(true)
                    // setisBarcodeScannerEnabled(true)
                    setViewLoading(false)
                }
            }
            else {
                // SetopenCamera(true)
                // setisBarcodeScannerEnabled(true)
                setViewLoading(false)
                Alert.alert("Qr Code Data Empty !")
                navigation.push('MyHomes')
            }
        }
    }
    const takePicture = async ({ data }) => {
        console.log("Dateghszdfsj=>", data)
        if (isBarcodeScannerEnabled === true) {
            setisBarcodeScannerEnabled(false)
            if (cameraRef.current) {
                const options = { quality: 0.5, base64: true, pauseAfterCapture: true };
                const Image = await cameraRef.current.takePictureAsync(options);
                console.log("data.uri", Image.uri);
                if (Image) {
                    SetopenCamera(false)
                    setViewLoading(true)
                    onSuccess(data, Image.uri)
                }
            }
        }

    };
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
                    onBarCodeRead={takePicture}
                    ref={cameraRef}
                    captureAudio={false}
                >
                </RNCamera>
            ) : <></>}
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
