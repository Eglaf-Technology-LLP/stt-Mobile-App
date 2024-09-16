import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Dimensions, Text, Image, SafeAreaView, Platform, Alert, PermissionsAndroid, Vibration, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
// styles
import MainStyle from '../Style/Styles';
import axios from "axios";
import { useDispatch, useSelector } from 'react-redux';
import { RNCamera } from 'react-native-camera';
import uuid from 'react-native-uuid';
// iconsList
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import { createQrCodeScanhistory, getQrcodestring, getProductarticleCombination, getshorturldetails } from '../app/Api/ScanHistoryApi/api';
import { GetIPConfigurationDetails } from '../app/Api/LoginApi/api';
import Loader from '../components/Loader';
import NetInfo from "@react-native-community/netinfo";
import { baseURL, ipify } from '../../config'

let Sound = require('react-native-sound');
Sound.setCategory('Playback');
let audio = new Sound(
    baseURL + 'beep-01a.mp3',
    // "https://api.qrcode-stt.com/beep-01a.mp3",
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



    // const getOneTimeLocation = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, PersonalScanData) => {
    //     console.log("PersonalProductyId===?>", ProductID)
    //     const res = await axios.get('https://geolocation-db.com/json/')
    //     console.log("Praveen=>vxg", res.data)
    //     if (res.data !== null && res.data !== undefined && res.data !== "") {
    //         let currentLatitude = `${res.data?.latitude}`;
    //         let currentLongitude = `${res.data?.longitude}`;
    //         console.log("currentLatitude==>", currentLatitude)
    //         console.log("currentLongitude==>", currentLongitude)
    //         CreateQrCodeScanhistory(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, currentLatitude.toString(), currentLongitude.toString(), PersonalScanData)
    //         setViewLoading(false);
    //     }
    //     else {
    //         setViewLoading(false)
    //     }
    // }

    const getOneTimeLocation = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, PersonalScanData) => {
        const res = await axios.get(ipify);
        if (res?.data !== null && res?.data !== undefined && res?.data !== "" && res?.data.ip != null) {
            try {
                let ipDetails = await GetIPConfigurationDetails(res?.data.ip);
                if(ipDetails?.data != null && ipDetails?.data !== "" && ipDetails?.data != undefined){
                    console.log("ipDetails?.data ==>" , ipDetails?.data);
                    let City =ipDetails?.data?.city ? ipDetails?.data?.city : "";
                    let Country=ipDetails?.data?.country ? ipDetails?.data?.country : "";
                    let Postcode=ipDetails?.data?.postal ? ipDetails?.data?.postal : "";
                    await CreateQrCodeScanhistory(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, City, Country,Postcode.toString() , PersonalScanData)
                    setViewLoading(false);
                }
                else{
                    await CreateQrCodeScanhistory(mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, "","","", PersonalScanData)
                    setViewLoading(false);
                }

            }
            catch (error) {
                setViewLoading(false);
            }
        }
        else {
            setViewLoading(false)
        }
    }
    const mapDispatchToProps = async (value) => {
        await dispatch({ type: 'update_redux', payload: value });
    };
    const GetProductarticleCombinations = (targetId, mapId, Qrcodetype, QrcodeCombinationORdetails, Url) => {
        if (targetId !== null && targetId !== "" && targetId !== undefined) {
            setViewLoading(true)
            getProductarticleCombination(targetId, auth0Tokeninfo?.accessToken)
                .then(async (res) => {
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
            console.log("targetId===>183", targetId)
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
            let mapId = data.split('/').at(-1);
            setViewLoading(true);
            SetopenCamera(false);
            console.log("shorturlid==>", mapId);
            if (mapId !== null && mapId !== "" && mapId !== undefined && mapId.length === 5) {
                const shorturldetails = await getshorturldetails(mapId);
                console.log("shorturlid==>", mapId);
                if (shorturldetails !== null &&
                    shorturldetails !== "" &&
                    shorturldetails !== undefined &&
                    shorturldetails?.data !== "" &&
                    shorturldetails?.data !== undefined &&
                    shorturldetails?.data !== "") {
                    const mapIdnew = shorturldetails?.data?.mapId;
                    const render = shorturldetails?.data?.render;
                    const maptarget = shorturldetails?.data?.maptarget;

                    if (mapIdnew !== null && mapIdnew !== null && mapIdnew !== undefined &&
                        render !== null && render !== null && render !== undefined &&
                        maptarget !== null && maptarget !== null && maptarget !== undefined
                    ) {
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
                            setViewLoading(true);
                            SetopenCamera(false);

                            if (maptarget === "article") {
                                if (render === "details") {
                                    let ProductID = mapIdnew;
                                    let combinationID = ""
                                    console.log("Rp146")
                                    setproductID(mapIdnew)
                                    setMapId(mapIdnew)
                                    await getOneTimeLocation(mapId, ProductID, combinationID, maptarget, render, Url)
                                    setViewLoading(false);
                                    console.log("318")
                                }
                                else if (render === "Combination") {
                                    setMapId(mapIdnew)
                                    GetProductarticleCombinations(mapIdnew, mapIdnew, maptarget, render, Url)
                                    setViewLoading(false);
                                }
                            }
                            else if (maptarget === "product") {
                                setMapId(mapIdnew)
                                console.log("155")
                                getProductid(mapIdnew, mapIdnew, maptarget, render, Url)
                                setViewLoading(false);
                            }
                            else if (maptarget === "personal") {
                                console.log("shorturldetails mapIdnew==>", mapIdnew);
                                let ProductID = mapIdnew;
                                let combinationID = ""
                                setproductID(mapIdnew)
                                setMapId(mapId)
                                getProductidPersonal(mapIdnew, mapIdnew, ProductID, combinationID, maptarget, render, Url)
                                setViewLoading(false);

                            }
                            else {
                                console.log("158")
                                let ProductID = "";
                                let combinationID = ""
                                setMapId(mapId)
                                setproductID('')
                                // setViewLoading(false)
                                await getOneTimeLocation(mapId, ProductID, combinationID, maptarget, render, Url);
                                setViewLoading(false);
                            }
                        }
                        else {
                            setViewLoading(false);
                            setTimeout(() => {
                                audio.pause();
                                Vibration.cancel();
                            }, 300)
                            navigation.push('ScanDetail', { Url, ScanImage, tep })
                        }

                    }
                    setViewLoading(false)
                }
                else {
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
                        setTimeout(() => {
                            audio.pause();
                            Vibration.cancel();
                        }, 300)
                        navigation.push('ScanDetail', { Url, ScanImage, tep })
                        setViewLoading(false)
                    }
                    else {
                        setTimeout(() => {
                            audio.pause();
                            Vibration.cancel();
                        }, 300)
                        navigation.push('ScanDetail', { Url, ScanImage, tep })
                        setViewLoading(false)
                    }
                }
                setViewLoading(false)
            }
            else {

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
                    setTimeout(() => {
                        audio.pause();
                        Vibration.cancel();
                    }, 300)
                    navigation.push('ScanDetail', { Url, ScanImage, tep })
                    setViewLoading(false)
                }
                else {
                    setTimeout(() => {
                        audio.pause();
                        Vibration.cancel();
                    }, 300)
                    navigation.push('ScanDetail', { Url, ScanImage, tep })
                    setViewLoading(false)
                }

            }
        }
        else {
            setViewLoading(false)
            Alert.alert("Qr Code Data Empty !")
            navigation.push('MyHomes')
        }
    }
    const CreateQrCodeScanhistory = async (mapId, ProductID, combinationID, Qrcodetype, QrcodeCombinationORdetails, Url, City, Country,Postcode, PersonalScanData) => {
        if (user !== null && user !== "" && user !== undefined) {
            let shorturlold = Url.split('/').at(-1);
            console.log('user=>', user?.id)
            var ScanhistoryModel = {
                "UserCompanyID": user?.id,
                "QrCodeID": "",
                "Latitude": "",
                "Longitude": "",
                "City": City,
                "County": Country,
                "Country": Country,
                'Postcode': Postcode,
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