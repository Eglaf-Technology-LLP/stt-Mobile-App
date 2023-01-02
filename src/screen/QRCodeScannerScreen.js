import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Dimensions, Text, Image, SafeAreaView, Platform, Alert, PermissionsAndroid, Vibration, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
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
import Geolocation from 'react-native-geolocation-service';
import NetInfo from "@react-native-community/netinfo";
import RNAndroidLocationEnabler from 'react-native-android-location-enabler';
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
    const getOneTimeLocation = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, data1) => {
        const res = await axios.get('https://geolocation-db.com/json/')
        console.log("Praveen=>vxg", res.data)
        if (res.data !== null && res.data !== undefined && res.data !== "") {
            let currentLatitude = res.data?.latitude;
            let currentLongitude = res.data?.longitude;
            CreateQrCodeScanhistory(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, currentLatitude, currentLongitude, data1)
        }
    }
    const mapDispatchToProps = async (value) => {
        await dispatch({ type: 'update_redux', payload: value });
    };
    const GetProductarticleCombinations = (targetId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url, data1) => {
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
                            getOneTimeLocation(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, data1)
                        }
                        else if (res.data?.targetType === "productqrcodeattributes") {
                            // console.log("res.data?.targetType = ", res.data?.targetType)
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
        // console.log("PraveenUrl", mapId)
        try {
            if (mapId !== null && mapId !== undefined && mapId !== "") {
                if (ProductID !== null && ProductID !== "" && ProductID !== undefined) {
                    let url = Url
                    // console.log("ProductID=>302", ProductID)
                    // console.log("combinationID=>325", combinationID)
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
        if (OfflineScanHistory?.length > 0) {
            OfflineScanHistory.map((item) => {
                if (item?.userID === user?.id) {
                    temp.push(item)
                }
            })
        }
        setofflinehistoryData(temp)
    }
    const onSuccess = async ({ data }) => {
        let options = { quality: 0.5, base64: true };
        let data1 = await cameraRef.current.takePictureAsync(options);
        let ScanImage = data1?.uri
        let temp = OfflineScanHistory;
        let Url = data
        let tep = {
            userID: user?.id,
            id: uuid.v4(),
            Url: Url,
            HistoryName: "URL" + (offlinehistoryData?.length + 1),
            createdDate: (new Date())
        }
        temp.push(tep)
        await mapDispatchToProps({ OfflineScanHistory: temp })
        setViewLoading(true)
        SetopenCamera(false)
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
            if (isConnected === true && coustomerSetting.isScanUrlOpen === true) {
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
            else if (isConnected === false || coustomerSetting.isScanUrlOpen === false) {
                navigation.navigate('ScanDetail', { Url, ScanImage, tep })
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
            console.log("ScanImageurl", ScanhistoryModel)
            createQrCodeScanhistory(user?.id, ScanhistoryModel, auth0Tokeninfo?.accessToken)
                .then((res) => {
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
                            onOpen(mapId, ProductID, combinationID, Url, SID)
                        }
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
                    <RNCamera
                        ref={cameraRef}
                        style={{
                            flex: 1,
                            width: '100%',
                            height: '100%',
                        }}
                        barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
                        // onBarCodeRead={(e) => { barcodeRecognized(e) }}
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
