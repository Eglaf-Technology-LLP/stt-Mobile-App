import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    SafeAreaView,
    TextInput,
    Dimensions,
    Share,
    ToastAndroid,
    Clipboard,
    Linking,
    PermissionsAndroid,
    Platform
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Toast from 'react-native-root-toast';
// styles
import MainStyle from '../../Style/Styles';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import Loader from '../../components/Loader';
import QRCode from 'react-native-qrcode-svg';


// components
import {
    HorizontalButton,
} from '../../components/Button';
import { Badge, Modal, Button } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import axios from "axios";
import { getMystuffByID, updatemyMyWishList } from '../../app/Api/MyStuffApi/api';
// Constants
import { Color, Shadow, SIZES, numberoftext, mobileView } from '../../constants/Constants';
// import { createQrCodeScanhistory } from '../app/Api/ScanHistoryApi/api';
import { createQrCodeScanhistory, getByIDQrCodeScanhistory, getshorturldetails, getQrcodestring, updateQrCodeScanhistory, updateQrCodeScanHistoryhistoryName, updateQrCodeScanHistoryIsWishList, getProductarticleCombination } from '../../app/Api/ScanHistoryApi/api';
import { GetIPConfigurationDetails } from '../../app/Api/LoginApi/api';
import { ipify } from '../../../config'
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import NetInfo from "@react-native-community/netinfo";
import { sendEmail } from '../../components/ScanHistoryItem'
import * as AddCalendarEvent from 'react-native-add-calendar-event';
import Contacts from 'react-native-contacts';

const ScanDetail = ({ route }) => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const { user, auth0Tokeninfo, coustomerSetting, OfflineScanHistory } = useSelector(state => state.userReducer);
   
    const [Url, setUrl] = useState(route.params?.Url)
    const [ScanImage, setScanImage] = useState(route.params?.ScanImage)
    const [tep, settep] = useState(route.params?.tep)
    const backButtonClick = () => {
        navigation.goBack();
    };
    const [Histroyname, setHistroyname] = useState(tep ? tep?.HistoryName : "URL")
    const [HistroynameError, setHistroynameError] = useState('')
    const [editnamevisible, seteditvisible] = React.useState(false);
    const [CombinationID, setCombinationID] = React.useState('');
    const [productID, setproductID] = React.useState('');
    const [isConnected, setIsConnected] = useState(false);
    const [QrCodeType, setQrCodeType] = useState("")
    const [PersonalStatic, setPersonalStatic] = useState(null)
    const [Website, setWebsite] = useState(null)
    const [Address, setAddress] = useState(null)
    const [Desctiption, setDesctiption] = useState(null)
    const [Email, setEmail] = useState(null)
    const [EndDate, setEndDate] = useState(moment(new Date()).format("YYYY-MM-DD"))
    const [StartDate, setStartDate] = useState(moment(new Date()).format("YYYY-MM-DD"))
    const [Password, setPassword] = useState(null)
    const [Location, setLocation] = useState(null)
    const [Organization, setOrganization] = useState(null)
    const [PhoneNo, setPhoneNo] = useState(null)
    const [Officeno, setOfficeno] = useState(null)
    const [Subject, setSubject] = useState(null)
    const [WifiType, setWifiType] = useState(null)
    const [PersonalWrCodeType, setPersonalWrCodeType] = useState(null)
    const [PersonalScanData, setPersonalScanData] = useState("")
    const [offlinehistoryData, setofflinehistoryData] = React.useState([]);
    const [URLData, setURLData] = useState('')
    const [mapID, setMapId] = useState('')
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
        alignSelf: 'center',
    };
    useEffect(() => {
        NetInfo.fetch().then((state) => {
            setIsConnected(state.isInternetReachable);
        });
        NetInfo.addEventListener((state) => {
            setIsConnected(state.isInternetReachable);
        });
    }, []);
    useEffect(() => {
        console.log("callll===> ")
        offlinescanhistory(OfflineScanHistory)
        getproductID();
        const unsubscribe = navigation.addListener('focus', () => {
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
            // console.log("temp5w3t=>", temp)
        })
        setofflinehistoryData(temp)

    }
    const GotoSaveProduct = (ProductDetail, SID, ScanURL) => {
        console.log("ProductDetailvcxbvx", ProductDetail)
        console.log("SID", SID)
        console.log("ScanURL", ScanURL)
        navigation.push('AddNew', { ProductDetail, SID, ScanURL });
    }
    const copyToClipboard = (item) => {
        Clipboard.setString(item)
        // ToastAndroid.show("Link Copied", ToastAndroid.LONG);
        "ios" === Platform.OS ? Toast.show('Link Copied', Toast.LONG) : ToastAndroid.show('Link Copied', ToastAndroid.LONG);
    }
    const getproductID = async () => {

        // var regex = /[?&]([^=#]+)=([^&#]*)/g,
        //     params = {},
        //     match;
        // while ((match = regex.exec(Url))) {
        //     params[match[1]] = match[2]
        // }
        // const { mapId } = params;
        let mapId = Url.split('/').at(-1);
        console.log("mapId==>" , mapId)
        let render = "";
        let maptarget = "";
        let finalmapid = "";
        if (mapId !== null && mapId !== "" && mapId !== undefined && mapId.length === 5) {
            let shorturldetails = await getshorturldetails(mapId);
            console.log("shorturldetails===>", shorturldetails.data)
            if (shorturldetails !== null && shorturldetails !== "" && shorturldetails !== undefined) {
                maptarget = shorturldetails?.data?.maptarget;
                render = shorturldetails?.data?.render;
                finalmapid = shorturldetails?.data?.mapId;
            }
        }

        if (maptarget !== null && maptarget !== undefined && maptarget !== "") {
            setQrCodeType(maptarget)
        }
        if (maptarget === "article") {
            setURLData(Url)
            if (render === "details") {
                setproductID(finalmapid);
                setMapId(mapId);
                console.log("mapId190",mapId)
            }
            else if (render === "Combination") {
                setMapId(mapId);
                console.log("mapId194",mapId)
                GetProductarticleCombination(finalmapid);
            }
        }
        else if (maptarget === "product") {
            setURLData(Url)
            setMapId(mapId)
            console.log("155")
            getProductid(finalmapid)
        }
        else if (maptarget === "personal") {
            setMapId(mapId)
            setproductID(finalmapid)
            setURLData(Url)
            getProductidPersonal(finalmapid)
        }
        else {
            console.log("158")
            setMapId("")
            setproductID('')
            setViewLoading(false)
            if (Url.slice(0, 4) === 'http') {
                setPersonalWrCodeType("URL")
                setWebsite(Url)
                setURLData(Url)
            }
            else if (Url.slice(0, 3) === 'sms') {
                let temp = Url.split("?body=")
                console.log("temp[0]", temp[0])
                let url = `${temp[0].split("sms:")[1]}\n${temp[1]}`
                setPhoneNo(temp[0]);
                setDesctiption(temp[1]);
                setPersonalWrCodeType("SMS")
                setURLData(url)
            }
            else if (Url.slice(0, 3) === 'SMS') {
                let temp = Url.split(":")
                let url = `${temp[1]}\n${temp[2]}`
                setPhoneNo(temp[1]);
                setDesctiption(temp[2])
                setPersonalWrCodeType("SMS")
                setURLData(url)
            }
            else if (Url.slice(0, 4) === 'mail') {
                // `mailto:${MyEmail}?subject=${Emailsubject}&body=${description}`
                let temp = Url.split("?subject=")
                let temp1 = Url.split("&body=")
                let subject = temp1[0].split("?subject=")
                let email = temp[0].split("mailto:")
                let url = `Email : ${email[1]} \nSubject : ${subject[1]} \nMessage : ${temp1[1]}`
                setEmail(email[1])
                setSubject(subject[1])
                setDesctiption(temp1[1])
                setPersonalWrCodeType("Email")
                setURLData(url)
            }
            else if (Url.slice(0, 4) === 'MATM') {
                let temp = Url.split(";BODY:")
                let temp1 = Url.split(";SUB:")
                let url = `Email:${temp1[0]} \n Subject:${temp[0]} \n Message:${temp[1]}`
                setEmail(temp1[0])
                setSubject(temp[0])
                setDesctiption(temp[1])
                setPersonalWrCodeType("Email")
                setURLData(url)
            }
            else if (Url.slice(0, 3) === 'tel') {
                setPersonalWrCodeType("Phone")
                let url = Url.split("tel:")[1]
                setPhoneNo(url);
                setURLData(url)
            }
            else if (Url.slice(0, 15) === 'BEGIN:VCALENDAR') {
                let temp = Url.split(":")
                let startDateFind = (temp[3]).split("\nDTEND")
                let endDateFind = (temp[4]).split("\nSUMMARY")
                let title = temp[5].split("\nLOCATION")
                let location = temp[6].split("\nDESCRIPTION")
                let Description = temp[7].split("\nEND")
                console.log("startDateFind", temp[5].split("LOCATION"))
                let url = `Title: ${title[0]}\nStartDate: ${moment(startDateFind[0]).format('YYYY-MM-DD')} \nEndDate: ${moment(endDateFind[0]).format('YYYY-MM-DD')} \nLocation: ${location[0]}\nDescription ${Description[0]}`
                setStartDate(moment(startDateFind[0]).format('YYYY-MM-DD'))
                setEndDate(moment(endDateFind[0]).format('YYYY-MM-DD'))
                setLocation(location[0])
                setDesctiption(Description[0])
                setSubject(title[0])
                setPersonalWrCodeType("Calendar")
                setURLData(url)
            }
            else if (Url.slice(0, 11) === 'BEGIN:VCARD') {
                let temp = Url.split("\nEND:VCARD")
                let Address = temp[0].split("\nADR:;;")
                let DiscribeAddress = Address[1].split(";")
                let faxnumber = Address[0].split("\nTEL;TYPE=FAX")
                let officeno = faxnumber[0].split("\nTEL:")
                let phoneno = officeno[0].split("\nTEL;TYPE=CELL:")
                let External = phoneno[0].split("\nURL:")
                let Email = External[0].split("EMAIL;TYPE=INTERNET:")
                let orgnization = Email[0].split("\nORG:")
                let Title = orgnization[0].split("\nN:")
                let url = `${Title[1]}\n${orgnization[1]}${DiscribeAddress[0]}\n${DiscribeAddress[1]}\n${DiscribeAddress[2]}\n${DiscribeAddress[3]}\n${DiscribeAddress[4]}\n${phoneno[1]}\n${officeno[1]}\n${Email[1]}\n${External[1]}`
                setPersonalWrCodeType("MyQR")
                setURLData(url)
                setEmail(Email[1])
                setSubject(Title[1])
                setAddress()
                setPhoneNo(phoneno[1])
                setOfficeno(officeno[1])
                setOrganization(orgnization[1])
            }
            else if (Url.slice(0, 4) === 'WIFI') {
                // `WIFI:T:${WifiType};S:${Emailsubject};P:${WifiPassword};H:${false};`
                let ShowPassword = Url.split(";H:")
                let Password = ShowPassword[0].split(";P:")
                let Subject = Password[0].split(";S:")
                let WiFiType = Subject[0].split("WIFI:T:")
                let url = `NetWork Name: ${Subject[1]}\nWifi Type: ${WiFiType[1]}\nPassword:${Password[1]}/${ShowPassword[1]}`
                setPersonalWrCodeType("Wifi")
                setURLData(url)
            }
            else {
                setPersonalWrCodeType("Text")
                setURLData(Url)
            }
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
    const getProductidPersonal = (targetId) => {
        if (targetId !== null && targetId !== "" && targetId !== undefined) {
            setViewLoading(true)
            getQrcodestring(targetId, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("ScenData Personal", res.data)
                    // setproductID(targetId)
                    setPersonalScanData(res.data)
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
    const onShare = async () => {
        try {
            const result = await Share.share({
                message: URLData,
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
    const onchangedhistroyname = (e) => {
        console.log("e=", e.nativeEvent.text)
        setHistroynameError('')
        setHistroyname(e.nativeEvent.text)
    }
    const OnhistoryNamechanged = async (ScanData) => {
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
    const getOneTimeLocation = async (ProductIdObj) => {
            console.log("ProductIdObj==>" , ProductIdObj)
        try {
            setViewLoading(true)
            // const res = await axios.get('https://geolocation-db.com/json/')
            // console.log("Praveen=>vxg", res.data)
            const res = await axios.get(ipify);
            console.log("res=>res", res.data)
            if (res.data !== null && res.data !== undefined && res.data !== "") {
                let ipDetails = await GetIPConfigurationDetails(res?.data.ip);
                console.log("rp==>", ipDetails);
                // let currentLatitude = `${res.data?.latitude}`;
                // let currentLongitude = `${res.data?.longitude}`;
                // console.log("currentLatitude=>", currentLatitude)
                // console.log("currentLongitude=>", currentLongitude)

                let City = "";
                let Country = "";
                let Postcode = "";
                if (ipDetails?.data != null && ipDetails?.data !== "" && ipDetails?.data != undefined) {
                    City = ipDetails?.data?.city ? ipDetails?.data?.city : "";
                    Country = ipDetails?.data?.country ? ipDetails?.data?.country : "";
                    Postcode = ipDetails?.data?.postal ? ipDetails?.data?.postal : "";
                    CreateQrCodeScanhistory(ProductIdObj, City, Country, Postcode.toString())
                }
                else {
                    CreateQrCodeScanhistory(ProductIdObj, City, Country, Postcode.toString())
                }
            }
            else {

                setViewLoading(false)
            }
        } catch (error) {
            setViewLoading(false)
        }

    }
    const CreateQrCodeScanhistory = async (ProductIdObj, City, Country, Postcode) => {
        if (user !== null && user !== "" && user !== undefined) {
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
                'TargetID': mapID,
                'TargetType': QrCodeType,
                'IsDeleted': false,
                'CreatedBy': user?.id,
                'UpdatedBy': user?.id,
                'CreatedDate': new Date(),
                'UpdatedDate': new Date(),
                'IsMyWishList': false,
                'HistoryName': "URL",
                'URL': Url
            }
            console.log("ScanImageurl", JSON.stringify(ScanhistoryModel))
            createQrCodeScanhistory(user?.id, JSON.stringify(ScanhistoryModel), auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("updatemy res.data", res.data)
                    if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
                        let SID = res.data?._id;
                        if (ProductIdObj !== null) {
                            GetProductDetlis(SID)
                        }
                        else {
                            onOpen(SID)
                        }
                    }
                    else {
                        setViewLoading(false)
                        Alert.alert("History Not Generated")
                        navigation.push('SideDrower')
                    }
                })
                .catch((err) => {
                    console.log(err?.data)
                    setViewLoading(false)
                })
        }
        else {
            setViewLoading(false)
        }
    }
    const onOpen = async (SID) => {
        console.log("SID=====>", SID)
        if (mapID !== null && mapID !== undefined && mapID !== "") {
            if (QrCodeType === "personal") {
                setViewLoading(false)
                if (PersonalScanData.qrCodeType === "URL") {
                    if (PersonalScanData?.website ? PersonalScanData.website.slice(0, 4) === 'http' : <></>) {
                        Linking.openURL(PersonalScanData?.website);
                    }
                    else {
                        Linking.openURL("https://" + PersonalScanData?.website)
                    }
                }
                else if (PersonalScanData.qrCodeType === "Email") {
                    let url = `mailto:${PersonalScanData.email}?subject=${PersonalScanData.subject}&body=${PersonalScanData?.desctiption}`
                    Linking.openURL(url);
                }
                else if (PersonalScanData.qrCodeType === "Phone") {
                    let url = `tel:${PersonalScanData.phoneNo}`
                    // Linking.openURL(url);
                    setTimeout(() => {
                        Linking.openURL(url);
                    }, 1000);
                    // Linking.sendIntent("android.settings.WIFI");
                }
                else if (PersonalScanData.qrCodeType === "SMS") {
                    let url = `sms:${PersonalScanData.phoneNo}?body=${PersonalScanData.desctiption}`
                    Linking.openURL(url);
                }
                else if (PersonalScanData.qrCodeType === "Text" || PersonalScanData.qrCodeType === "Calendar" || PersonalScanData.qrCodeType === "Wifi" || PersonalScanData.qrCodeType === "MyQR") {
                    console.log("PersonalScanData.qrCodeType=>", PersonalScanData.qrCodeType)
                    navigation.push('PersonalScan_Details', { PersonalScanData })
                }
            }
            else if (productID !== null && productID !== "" && productID !== undefined) {
                console.log("productIDPraveen=>", productID)
                setViewLoading(false)
                let ProductID = productID;
                let combinationID = CombinationID;
                let url = Url
                console.log("ProductID=>302", ProductID)
                console.log("combinationID=>325", combinationID)
                navigation.push('Product_Detail', { ProductID, combinationID, url, SID })
            }
            else {
                setViewLoading(false)
            }

        }
        else {
            setViewLoading(false)
            Linking.openURL(Url);
            //     if (Url.slice(0, 4) === 'http') {
            //         Linking.openURL(Url);
            //     }
            //     else {
            //         Linking.openURL("https://" + Url)
            //     }
        }
    }
    const GetProductDetlis = (SID) => {
        if (mapID !== null && mapID !== undefined && mapID !== "") {
            if (QrCodeType === "personal") {
                setViewLoading(false);
                let Content = URLData
                let UrlName = tep?.HistoryName
                navigation.push('AddNew', { Content, UrlName });
            }
            else {
                if (productID != null && productID != "" && productID != "undefined") {
                    if (user !== null && user !== "" && user !== undefined) {
                        console.log("user=>", user?.id)
                        getMystuffByID(user?.id, productID, auth0Tokeninfo?.accessToken)
                            .then((res) => {
                                console.log("resStuffDetalis=>", res.data)
                                setViewLoading(false)
                                GotoSaveProduct(res?.data, SID, Url)
                            })
                            .catch((err) => {
                                setViewLoading(false)
                                console.log(err)
                            })
                    }
                    else {
                        setViewLoading(false)
                    }
                }
                else {
                    setViewLoading(false);
                }
            }
        }
        else {
            setViewLoading(false);
            // ToastAndroid.show("This QrCode ThirdParty QrCode", ToastAndroid.LONG);
            console.log("Praveen Upadhyay====>", URLData)
            let Content = Url
            // let Content = URLData
            let UrlName = tep?.HistoryName
            let ScanURL = ''
            navigation.push('AddNew', { Content, UrlName });
        }
    }
    const OpenStaticUrl = async (Id) => {
        // Linking.openURL(Url);
        if (PersonalWrCodeType === "URL") {
            if (Website ? Website.slice(0, 4) === 'http' : <></>) {
                Linking.openURL(Website);
            }
            else {
                Linking.openURL("https://" + Website)
            }
        }
        else if (PersonalWrCodeType === "Email") {
            let url = `mailto:${Email}?subject=${Subject}&body=${Desctiption}`
            Linking.openURL(url);
        }
        else if (PersonalWrCodeType === "Phone") {
            let url = `tel:${PhoneNo}`
            Linking.openURL(url);
        }
        else if (PersonalWrCodeType === "SMS") {
            let url = `sms:${PhoneNo}?body=${Desctiption}`
            Linking.openURL(url);
        }
        else if (PersonalWrCodeType === "Calendar") {
            console.log("endDateDate=>", EndDate)
            console.log("StartDat=>", StartDate)
            const eventConfig = {
                title: Subject,
                startDate: moment.utc(StartDate).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'),
                endDate: moment.utc(EndDate).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'),
                location: Location,
                description: Desctiption
            };
            AddCalendarEvent.presentEventCreatingDialog(eventConfig)
                .then((eventInfo) => {
                    console.warn(JSON.stringify(eventInfo));
                })
                .catch((error) => {
                    console.warn(error);
                });
        }
        else if (PersonalWrCodeType === "Wifi") {
            if (Platform.OS === 'ios') {
                Linking.openURL('App-Prefs:Wifi');
            } else if (Platform.OS === 'android') {
                Linking.sendIntent("android.settings.WIFI_SETTINGS");;
            }
        }
        else if (PersonalWrCodeType === "MyQR") {
            if (Id === 'call') {
                let url = `tel:${PhoneNo}`
                Linking.openURL(url);
            } else if (Id === "mail") {
                let url = `mailto:${Email}?subject=${Subject}&body=${""}`
                Linking.openURL(url);
            }
        }
    }
    const SaveContact = () => {
        PermissionsAndroid.requestMultiple([
            // PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
            PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        ])
        let newPerson = {
            emailAddresses: [{
                label: "work",
                email: Email,
            }],
            phoneNumbers: [
                {
                    label: 'Mobile',
                    number: PhoneNo,
                },
                {
                    label: 'Office',
                    number: Officeno,
                }],
            displayName: Subject,
            company: Organization,
            // postalAddresses: [{
            //     label: "Address",
            //     formattedAddress: "",
            //     street: PersonalDetails.street,
            //     pobox: "",
            //     neighborhood: "",
            //     city: PersonalDetails.city,
            //     region: "",
            //     state: "",
            //     postCode: PersonalDetails.postCode,
            //     country: ""
            // }],
            // thumbnailPath: contentUrl + PersonalDetails?.ownerImage,
            // hasThumbnail: true
        }
        Contacts.openContactForm(newPerson).then(contact => {
            // contact has been saved
        })
        // Contacts.addContact().then(contacts => {
        //     console.log('hello=>>>>>', contacts);
        //     // setMblContacts(contacts);
        // })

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
                            <Text style={styles.textname}>{tep ? tep?.HistoryName : 'URL'}</Text>
                            <Text style={styles.textdatetime}>{moment(tep?.createdDate).format('DD-MM-YYYY') + " " + moment(tep?.createdDate).format('hh:mm A')}</Text>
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
                            {URLData}
                        </Text>
                    </View>
                    <View style={styles.btnMaincontainer}>
                    {     
                           console.log("mapID=803=>" ,mapID)
                           }
                        {mapID === null || mapID === undefined || mapID === "" ?
                            PersonalWrCodeType === "Text" ?
                                <View style={styles.btncontainer}>
                                    <HorizontalButton
                                        // onPress={() => {
                                        //     getOneTimeLocation(null)
                                        // }}
                                        title={'Open'}
                                        color={Color.gray}
                                        backgroundColor={Color.white}
                                        icon={'folder-open'}
                                    />
                                </View>
                                : PersonalWrCodeType === "URL" ?
                                    <View style={styles.btncontainer}>
                                        <HorizontalButton
                                            onPress={() => {
                                                OpenStaticUrl()
                                            }}
                                            title={'Open'}
                                            color={Color.themeblue}
                                            backgroundColor={Color.white}
                                            icon={'folder-open'}
                                        />
                                    </View>
                                    : PersonalWrCodeType === "Email" ?
                                        <View style={styles.btncontainer}>
                                            <HorizontalButton
                                                title={'Mail'}
                                                color={Color.themeblue}
                                                backgroundColor={Color.white}
                                                icon={'email'}
                                                onPress={() => { OpenStaticUrl() }}
                                            />
                                        </View>
                                        : PersonalWrCodeType === "Phone" ?
                                            <View style={styles.btncontainer}>
                                                <HorizontalButton
                                                    title={'Phone'}
                                                    color={Color.themeblue}
                                                    backgroundColor={Color.white}
                                                    icon={'phone'}
                                                    onPress={() => { OpenStaticUrl() }}
                                                />
                                            </View>
                                            : PersonalWrCodeType === "SMS" ?
                                                <View style={styles.btncontainer}>
                                                    <HorizontalButton
                                                        title={'Send SMS'}
                                                        color={Color.themeblue}
                                                        backgroundColor={Color.white}
                                                        icon={'message'}
                                                        onPress={() => { OpenStaticUrl() }}
                                                    />
                                                </View>
                                                : PersonalWrCodeType === "Calendar" ?
                                                    <View style={styles.btncontainer}>
                                                        <HorizontalButton
                                                            title={'Calendar'}
                                                            color={Color.themeblue}
                                                            backgroundColor={Color.white}
                                                            icon={'calendar'}
                                                            onPress={() => { OpenStaticUrl() }}
                                                        />
                                                    </View>
                                                    : PersonalWrCodeType === "Wifi" ?
                                                        <View style={styles.btncontainer}>
                                                            <HorizontalButton
                                                                title={'Wifi'}
                                                                color={Color.themeblue}
                                                                backgroundColor={Color.white}
                                                                icon={'wifi'}
                                                                onPress={() => { OpenStaticUrl() }}
                                                            />
                                                        </View>
                                                        : PersonalWrCodeType === "MyQR" ?
                                                            // <View style={styles.btnMaincontainer}>
                                                            <>
                                                                <View style={styles.btncontainer}>
                                                                    <HorizontalButton
                                                                        title={'Contact'}
                                                                        color={Color.themeblue}
                                                                        backgroundColor={Color.white}
                                                                        icon1={'person-add'}
                                                                        onPress={() => { SaveContact() }}
                                                                    />
                                                                </View>
                                                                <View style={styles.btncontainer}>
                                                                    <HorizontalButton
                                                                        title={'Mail'}
                                                                        color={Color.themeblue}
                                                                        backgroundColor={Color.white}
                                                                        icon={'email'}
                                                                        onPress={() => { OpenStaticUrl("mail") }}
                                                                    />
                                                                </View>
                                                                <View style={styles.btncontainer}>
                                                                    <HorizontalButton
                                                                        title={'Phone'}
                                                                        color={Color.themeblue}
                                                                        backgroundColor={Color.white}
                                                                        icon={'phone'}
                                                                        onPress={() => { OpenStaticUrl("call") }}
                                                                    />
                                                                </View>
                                                            </>
                                                            : <View style={styles.btncontainer}>
                                                                <HorizontalButton
                                                                    onPress={() => {
                                                                        OpenStaticUrl()
                                                                    }}
                                                                    title={'Open'}
                                                                    color={Color.themeblue}
                                                                    backgroundColor={Color.white}
                                                                    icon={'folder-open'}
                                                                />
                                                            </View>
                            : <View style={styles.btncontainer}>
                                <HorizontalButton
                                    onPress={(e) => {
                                        getOneTimeLocation(null)
                                    }}
                                    title={'Open'}
                                    color={Color.themeblue}
                                    backgroundColor={Color.white}
                                    icon={'folder-open'}
                                />
                            </View>
                        }
                        {/* {
                            : <></>} */}
                        {/* } */}
                        {/* {QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "Email" ?
                            <View style={styles.btncontainer}>
                                <HorizontalButton
                                    title={'Mail'}
                                    color={Color.themeColor}
                                    backgroundColor={Color.white}
                                    icon={'email'}
                                    onPress={OpenStaticUrl(URLData, PersonalWrCodeType)}
                                />
                            </View> : <></>} */}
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
                                onPress={(e) => copyToClipboard(URLData)}
                            />
                        </View>
                        {mapID !== null && mapID !== undefined && mapID !== "" ?
                            <View style={[styles.btncontainer, { marginRight: 0, }]}>
                                <HorizontalButton
                                    title={'Save'}
                                    color={Color.themeColor}
                                    backgroundColor={Color.white}
                                    icon={'wallet'}
                                    // onPress={(e) => { GetProductDetlis(productID) }}
                                    onPress={(e) => { getOneTimeLocation(mapID) }}
                                />
                            </View>
                            :
                            <View style={[styles.btncontainer, { marginRight: 0 }]}>
                                <HorizontalButton
                                    title={'Save'}
                                    color={Color.themeColor}
                                    backgroundColor={Color.white}
                                    icon={'wallet'}
                                    onPress={(e) => { GetProductDetlis("") }}
                                />
                            </View>}
                    </View>
                    <View style={styles.imgcontainer}>
                        {ScanImage !== null && ScanImage !== "" && ScanImage !== undefined ?
                            <View style={styles.qrcontainer}>
                                {/* <Image
                                    source={{
                                        uri: `data:image/jpg;base64,${ScanImage}`
                                    }}
                                    style={styles.qrimage}
                                /> */}
                                <Image
                                    source={{ uri: ScanImage }}
                                    style={styles.qrimage}
                                />
                            </View>
                            :
                            <View style={styles.qrcontainer}>
                                <QRCode
                                    value={Url}
                                    size={200}
                                    getRef={(ref) => (svg = ref)}
                                />
                            </View>}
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
                            <Button style={styles.okbtn} onPress={() => OnhistoryNamechanged(tep)}>
                                <Text style={styles.oktext}>OK</Text>
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>
            <Height height={50} />
            <MainTabScreen active='home' />
            {/*  <View>
        <Fabbutton />
        </View> */}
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
        marginVertical: 5,
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 6,
        elevation: 2,
        paddingHorizontal: 20,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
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
        paddingHorizontal: 30,
        paddingVertical: 10,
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
        flexDirection: 'row',
        height: 200,
        width: 200,
        // transform: [{ rotate: '90deg' }]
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
        // justifyContent: 'space-between',
        // marginHorizontal: 10,
        // flexWrap: 'wrap'
    },
    btncontainer: {
        marginRight: 10,
        flex: 1,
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

        alignItems: 'center',
    },
    editcontainer: {

        height: 40,
        width: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    name: {
        flex: 1,
        // width: '70%',
        paddingHorizontal: 10,
    },
    qricon: {
        height: 40,
        width: 40,
        justifyContent: 'center',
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
