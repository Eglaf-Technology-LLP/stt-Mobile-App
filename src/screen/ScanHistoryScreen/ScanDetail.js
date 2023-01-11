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
    Share,
    ToastAndroid,
    Clipboard,
    Linking,
    PermissionsAndroid
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import qs from 'qs';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Fabbutton from '../../components/Fabbutton';
import { useSelector, useDispatch } from 'react-redux';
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
import axios from "axios";
import { getMystuffByID, updatemyMyWishList } from '../../app/Api/MyStuffApi/api';
// Constants
import { Color, Shadow, SIZES, numberoftext } from '../../constants/Constants';
// import { createQrCodeScanhistory } from '../app/Api/ScanHistoryApi/api';
import { createQrCodeScanhistory, getByIDQrCodeScanhistory, getQrcodestring, updateQrCodeScanhistory, updateQrCodeScanHistoryhistoryName, updateQrCodeScanHistoryIsWishList, getProductarticleCombination } from '../../app/Api/ScanHistoryApi/api';
import { baseURL } from '../../../config';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import NetInfo from "@react-native-community/netinfo";
import { sendEmail } from '../../components/ScanHistoryItem'
import * as AddCalendarEvent from 'react-native-add-calendar-event';
import Contacts from 'react-native-contacts';
const DEVICE_WIDTH = Dimensions.get(`window`).width;
const ScanDetail = ({ route }) => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const { user, auth0Tokeninfo, coustomerSetting, OfflineScanHistory } = useSelector(state => state.userReducer);
    const { Url, ScanImage, tep } = route.params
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
    const [EndDate, setEndDate] = useState(null)
    const [StartDate, setStartDate] = useState(null)
    const [Password, setPassword] = useState(null)
    const [Location, setLocation] = useState(null)
    const [Organization, setOrganization] = useState(null)
    const [PhoneNo, setPhoneNo] = useState(null)
    const [Subject, setSubject] = useState(null)
    const [WifiType, setWifiType] = useState(null)
    const [PersonalWrCodeType, setPersonalWrCodeType] = useState(null)
    const [PersonalScanData, setPersonalScanData] = useState("")
    const [offlinehistoryData, setofflinehistoryData] = React.useState([]);
    const [URLData, setURLData] = useState('')
    // console.log("setofflinehistoryData=>", offlinehistoryData)
    // console.log("setproductID=>", productID)
    const [mapID, setMapId] = useState('')
    // console.log("setMapId=>", mapID)
    const [viewLoading, setViewLoading] = useState(false);
    const editnameshowModal = () => seteditvisible(true);
    const editnamehideModal = () => seteditvisible(false);
    const containerStyle = {
        backgroundColor: 'white',
        marginHorizontal: 30,
        borderRadius: 10,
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
        offlinescanhistory(OfflineScanHistory)
        getproductID()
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
            console.log("temp5w3t=>", temp)
        })
        setofflinehistoryData(temp)

    }
    const GotoSaveProduct = (ProductDetail, SID) => {
        console.log("ProductDetailvcxbvx", ProductDetail)
        navigation.navigate('AddNew', { Url, ProductDetail, SID });
    }
    const copyToClipboard = (item) => {
        Clipboard.setString(item)
        ToastAndroid.show("Link Copied", ToastAndroid.LONG);
    }
    const getproductID = () => {
        var regex = /[?&]([^=#]+)=([^&#]*)/g,
            params = {},
            match;
        while ((match = regex.exec(Url))) {
            params[match[1]] = match[2]
        }
        const { mapId, render, maptarget, Static } = params
        console.log("143", mapId)
        console.log("144", render)
        console.log("145", maptarget)
        console.log("146", Static)
        if (maptarget !== null && maptarget !== undefined && maptarget !== "") {
            setQrCodeType(maptarget)
        }
        if (Static !== null && Static !== undefined && Static !== "") {
            setPersonalStatic(Static)
        }
        if (maptarget === "article") {
            setURLData(Url)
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
            setURLData(Url)
            setMapId(mapId)
            console.log("155")
            getProductid(mapId)
        }
        else if (maptarget === "personal") {
            if (Static === "false") {
                setURLData(Url)
                setMapId(mapId)
                setproductID("")
                getProductidPersonal(mapId)
            }
            else {
                const { QrCodeType, Name, Website, Desctiption, Subject, IsCategoryStatic, PhoneNo, StartDate, EndDate, Location, isStatic, Password, WifiType, Organization, Address, Email } = params
                let startDate = StartDate.trim()
                let endDate = EndDate.trim()
                setPersonalWrCodeType(QrCodeType)
                setWebsite(Website)
                setDesctiption(Desctiption)
                setSubject(Subject)
                setPhoneNo(PhoneNo)
                setStartDate(moment(startDate).format('YYYY-MM-DD'))
                setEndDate(moment(endDate).format('YYYY-MM-DD'))
                setLocation(Location)
                setPassword(Password)
                setWifiType(WifiType)
                setOrganization(Organization)
                setAddress(Address)
                setEmail(Email)
                console.log("EndDatefggh=>", startDate)
                console.log("EndDatefggh=>", endDate)
                if (QrCodeType === "URL") {
                    setURLData(Website)
                }
                else if (QrCodeType === "SMS") {
                    let url = `Phone No : ${PhoneNo}
Message : ${Desctiption}`
                    setURLData(url)
                }
                else if (QrCodeType === "Phone") {
                    let url = PhoneNo
                    setURLData(url)
                }
                else if (QrCodeType === "Email") {
                    // let url = `mailto:${Email}?subject=${Subject}&body=${Desctiption}`
                    let url =
                        `New Gmail : ${Email}
Subject : ${Subject}
About : ${Desctiption}`
                    setURLData(url)
                }
                else if (QrCodeType === "Text") {
                    setURLData(Desctiption)
                }
                else if (QrCodeType === "Calendar") {
                    let url =
                        `${Subject}
start : ${moment(StartDate).format('DD-MM-YYYY')}
End : ${moment(EndDate).format('DD-MM-YYYY')}
where : ${Location}
About : ${Desctiption}`
                    setURLData(url)
                }
                else if (QrCodeType === "Wifi") {
                    let url =
                        `Network Name : ${Subject}
Type : ${WifiType}
Password : ${Password}`
                    setURLData(url)
                }
                else if (QrCodeType === "MyQR") {
                    let url =
                        `Name : ${Subject}
Phone : ${PhoneNo}
Gmail : ${Email}
Company : ${Organization}
About:${Desctiption}`
                    setURLData(url)
                }
            }

        }
        else {
            console.log("158")
            setURLData(Url)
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
    const getProductidPersonal = (targetId) => {
        if (targetId !== null && targetId !== "" && targetId !== undefined) {
            setViewLoading(true)
            getQrcodestring(targetId, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("ScenData Personal", res.data)
                    setproductID('')
                    setPersonalScanData(res.data)
                    setViewLoading(false)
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
        setViewLoading(true)
        const res = await axios.get('https://geolocation-db.com/json/')
        console.log("Praveen=>vxg", res.data)
        if (res.data !== null && res.data !== undefined && res.data !== "") {
            let currentLatitude = `${res.data?.latitude}`;
            let currentLongitude = `${res.data?.longitude}`;
            console.log("currentLatitude=>", currentLatitude)
            console.log("currentLongitude=>", currentLongitude)
            CreateQrCodeScanhistory(ProductIdObj, currentLatitude.toString(), currentLongitude.toString())
        }
        else {
            setViewLoading(false)
        }
    }
    const CreateQrCodeScanhistory = async (ProductIdObj, LatitudeObj, LongitudeObj) => {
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
                'TargetID': productID,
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
                        navigation.navigate('SideDrower')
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
        if (mapID !== null && mapID !== undefined && mapID !== "") {
            if (productID !== null && productID !== "" && productID !== undefined) {
                console.log("productIDPraveen=>", productID)
                setViewLoading(false)
                let ProductID = productID;
                let combinationID = CombinationID;
                let url = Url
                console.log("ProductID=>302", ProductID)
                console.log("combinationID=>325", combinationID)
                navigation.navigate('Product_Detail', { ProductID, combinationID, url, SID })
            }
            else {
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
                    Linking.openURL(url);
                    // Linking.sendIntent("android.settings.WIFI");
                }
                else if (PersonalScanData.qrCodeType === "SMS") {
                    let url = `sms:${PersonalScanData.phoneNo}?body=${PersonalScanData.desctiption}`
                    Linking.openURL(url);
                }
                else if (PersonalScanData.qrCodeType === "Text" || PersonalScanData.qrCodeType === "Calendar" || PersonalScanData.qrCodeType === "Wifi" || PersonalScanData.qrCodeType === "MyQR") {
                    console.log("PersonalScanData.qrCodeType=>", PersonalScanData.qrCodeType)
                    navigation.navigate('PersonalScan_Details', { PersonalScanData })
                }
            }
        }
        else {
            setViewLoading(false)
            if (Url.slice(0, 4) === 'http') {
                Linking.openURL(Url);
            }
            else {
                Linking.openURL("https://" + Url)
            }
        }
    }
    const GetProductDetlis = (SID) => {
        if (mapID !== null && mapID !== undefined && mapID !== "") {
            if (productID != null && productID != "" && productID != "undefined") {
                if (user !== null && user !== "" && user !== undefined) {
                    console.log("user=>", user?.id)
                    getMystuffByID(user?.id, productID, auth0Tokeninfo?.accessToken)
                        .then((res) => {
                            console.log("resStuffDetalis=>", res.data)
                            setViewLoading(false)
                            setViewLoading(false);
                            GotoSaveProduct(res?.data, SID)
                        })
                        .catch((err) => {
                            setViewLoading(false)
                            console.log(err)
                        })
                }
            }
            else {
                setViewLoading(false);
                ToastAndroid.show("This QrCode Personal QrCode", ToastAndroid.LONG);
                let Content = ""
                // let UrlName = tep?.historyName
                navigation.navigate('AddNew', { Content });
            }
        }
        else {
            setViewLoading(false);
            ToastAndroid.show("This QrCode ThirdParty QrCode", ToastAndroid.LONG);
            let Content = Url
            let UrlName = tep?.historyName
            navigation.navigate('AddNew', { Content, Url, UrlName, SID });
        }
    }
    const OpenStaticUrl = async (url, prsonalQrtype, id) => {
        if (prsonalQrtype === "URL") {
            if (url ? url.slice(0, 4) === 'http' : <></>) {
                Linking.openURL(url);
            }
            else {
                Linking.openURL("https://" + url)
            }
        }
        else if (prsonalQrtype === "Email") {
            let url = `mailto:${Email}?subject=${Subject}&body=${Desctiption}`
            Linking.openURL(url);
        }
        else if (prsonalQrtype === "Phone") {
            let url = `tel:${PhoneNo}`
            Linking.openURL(url);
        }
        else if (prsonalQrtype === "SMS") {
            let url = `sms:${PhoneNo}?body=${Desctiption}`
            Linking.openURL(url);
        }
        else if (prsonalQrtype === "Calendar") {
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
        else if (prsonalQrtype === "Wifi") {
            if (Platform.OS === 'ios') {
                Linking.openURL('App-Prefs:Wifi');
            } else if (Platform.OS === 'android') {
                Linking.sendIntent("android.settings.WIFI_SETTINGS");;
            }
        }
        else if (prsonalQrtype === "MyQR") {
            if (id === 'Call') {
                let url = `tel:${PhoneNo}`
                Linking.openURL(url);
            } else if (id === "Mail") {
                let url = `mailto:${Email}?subject=${Subject}&body=${Desctiption}`
                Linking.openURL(url);
            }
        }
    }
    const SaveContact = () => {
        // PermissionsAndroid.requestMultiple([
        //     PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
        //     PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        // ])
        let newPerson = {
            emailAddresses: [{
                label: "work",
                email: Email,
            }],
            phoneNumbers: [{
                label: 'phone',
                number: PhoneNo,
            }],
            displayName: Subject,
            company: Organization,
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
                        <View style={styles.heartcontainer}>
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
                        {QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "Text" ?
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
                            :
                            QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "URL" ?
                                <View style={styles.btncontainer}>
                                    <HorizontalButton
                                        onPress={() => {
                                            OpenStaticUrl(() => { URLData, PersonalWrCodeType })
                                        }}
                                        title={'Open'}
                                        color={Color.themeblue}
                                        backgroundColor={Color.white}
                                        icon={'folder-open'}
                                    />
                                </View>
                                : QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "Email" ?
                                    <View style={styles.btncontainer}>
                                        <HorizontalButton
                                            title={'Mail'}
                                            color={Color.themeblue}
                                            backgroundColor={Color.white}
                                            icon={'email'}
                                            onPress={() => { OpenStaticUrl(URLData, PersonalWrCodeType) }}
                                        />
                                    </View>
                                    : QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "Phone" ?
                                        <View style={styles.btncontainer}>
                                            <HorizontalButton
                                                title={'Phone'}
                                                color={Color.themeblue}
                                                backgroundColor={Color.white}
                                                icon={'phone'}
                                                onPress={() => { OpenStaticUrl(URLData, PersonalWrCodeType) }}
                                            />
                                        </View>
                                        : QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "SMS" ?
                                            <View style={styles.btncontainer}>
                                                <HorizontalButton
                                                    title={'Send SMS'}
                                                    color={Color.themeblue}
                                                    backgroundColor={Color.white}
                                                    icon={'message'}
                                                    onPress={() => { OpenStaticUrl(URLData, PersonalWrCodeType) }}
                                                />
                                            </View>
                                            : QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "Calendar" ?
                                                <View style={styles.btncontainer}>
                                                    <HorizontalButton
                                                        title={'Calendar'}
                                                        color={Color.themeblue}
                                                        backgroundColor={Color.white}
                                                        icon={'calendar'}
                                                        onPress={() => { OpenStaticUrl(URLData, PersonalWrCodeType) }}
                                                    />
                                                </View>
                                                : QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "Wifi" ?
                                                    <View style={styles.btncontainer}>
                                                        <HorizontalButton
                                                            title={'Wifi'}
                                                            color={Color.themeblue}
                                                            backgroundColor={Color.white}
                                                            icon={'wifi'}
                                                            onPress={() => { OpenStaticUrl(URLData, PersonalWrCodeType) }}
                                                        />
                                                    </View>
                                                    : QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "MyQR" ?
                                                        <>
                                                            <View style={styles.btncontainer}>
                                                                <HorizontalButton
                                                                    title={'Phone'}
                                                                    color={Color.themeblue}
                                                                    backgroundColor={Color.white}
                                                                    icon={'phone'}
                                                                    onPress={() => { OpenStaticUrl(URLData, PersonalWrCodeType, "Call") }}
                                                                />
                                                            </View>
                                                            <View style={styles.btncontainer}>
                                                                <HorizontalButton
                                                                    title={'Mail'}
                                                                    color={Color.themeblue}
                                                                    backgroundColor={Color.white}
                                                                    icon={'email'}
                                                                    onPress={() => { OpenStaticUrl(URLData, PersonalWrCodeType, "Mail") }}
                                                                />
                                                            </View>
                                                            <View style={styles.btncontainer}>
                                                                <HorizontalButton
                                                                    title={'Contacts'}
                                                                    color={Color.themeblue}
                                                                    backgroundColor={Color.white}
                                                                    icon1={'person-add'}
                                                                    onPress={() => { SaveContact() }}
                                                                />
                                                            </View>
                                                        </>
                                                        : <View style={styles.btncontainer}>
                                                            <HorizontalButton
                                                                onPress={() => {
                                                                    getOneTimeLocation(null)
                                                                }}
                                                                title={'Open'}
                                                                color={Color.themeblue}
                                                                backgroundColor={Color.white}
                                                                icon={'folder-open'}
                                                            />
                                                        </View>
                        }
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
                        {QrCodeType === "personal" && PersonalStatic === "true" && PersonalWrCodeType === "Text" ?
                            <View style={styles.btncontainer}>
                                <HorizontalButton
                                    title={'Save'}
                                    color={Color.gray}
                                    backgroundColor={Color.white}
                                    icon={'wallet'}
                                // onPress={(e) => { GetProductDetlis(productID) }}
                                // onPress={(e) => { getOneTimeLocation("Praveen") }}
                                />
                            </View>
                            : <View style={styles.btncontainer}>
                                <HorizontalButton
                                    title={'Save'}
                                    color={Color.themeColor}
                                    backgroundColor={Color.white}
                                    icon={'wallet'}
                                    // onPress={(e) => { GetProductDetlis(productID) }}
                                    onPress={(e) => { getOneTimeLocation("Praveen") }}
                                />
                            </View>
                        }
                    </View>
                    <View style={styles.imgcontainer}>
                        {ScanImage !== null && ScanImage !== "" && ScanImage !== undefined ?
                            <View style={styles.qrcontainer}>
                                {/* <Image
                                    source={{ uri: Platform.OS === 'ios' ? ScanImage : ScanImage }}
                                    style={styles.qrimage}
                                /> */}
                                <Image
                                    source={{
                                        uri: `data:image/jpg;base64,${ScanImage}`
                                    }}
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
        flexDirection: 'row',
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
        flexWrap: 'wrap'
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
