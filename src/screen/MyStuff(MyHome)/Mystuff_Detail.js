import React, { useState, useEffect, useRef } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    StyleSheet,
    View,
    Text,
    Image,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    SearchBar,
    Dimensions,
    Share,
    Button,
    Pressable,
    RefreshControl,
    Platform,
    Alert,
    ToastAndroid,
    PermissionsAndroid,
    Linking,
    Clipboard

} from 'react-native';
import Toast from 'react-native-root-toast';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Badge } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import Modal from 'react-native-modal';
import { Modal as RNModal } from 'react-native-paper';
import Swiper from 'react-native-swiper';
import { Dropdown } from 'react-native-element-dropdown';
import { DatePickerModal, DefaultTheme } from 'react-native-paper-dates';

// Constants
import { Color, fontFamily, mobileView, Shadow, SIZES } from '../../constants/Constants';
// components
import {
    LeftIconButton,
    RoundIconButton,
} from '../../components/Button';
import { contentUrl } from '../../../config';
import { useSelector } from 'react-redux'
import Loader from '../../components/Loader';
import { Checkbox } from 'react-native-paper';
import moment from "moment";
import { deletemystuff, getMystuffByID, updateMyStuff, updateMyStuffNotification } from '../../app/Api/MyStuffApi/api';

import { Snackbar } from 'react-native-paper';
import { getQrcodestring, getProductarticleCombination } from '../../app/Api/ScanHistoryApi/api';
import RNFetchBlob from 'rn-fetch-blob';
import ImageView from "react-native-image-viewing";
import QRCode from 'react-native-qrcode-svg';
// import RNFetchBlob from 'rn-fetch-blob';
import RNFS from 'react-native-fs';
import { getQrcodestrings } from "../../app/Api/QrCodeApi/api";
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import WarningModal from "../../components/WarningModal"
import * as AddCalendarEvent from 'react-native-add-calendar-event';

const Mystuff_Detail = ({ route }) => {
    const [ProductID, setProductID] = useState(route.params?.ProductID);
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const [snackbar, setsnackbar] = React.useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const onRequestClose = () => setIsVisible(false);
    const [isVisible1, setIsVisible1] = useState(false);
    const onRequestClose1 = () => setIsVisible1(false);
    const [images, setImages] = useState([]);
    const [imagesWithDoc, setImagesWithDoc] = useState([]);
    const onToggleSnackBar = () => setsnackbar(!snackbar);
    const onDismissSnackBar = () => setsnackbar(false)
    const [SnackbarMessage, setSnackbarMessage] = useState('');
    const [isRefresh, SetIsRefresh] = useState(false)
    const [Qrcodetypedata, setQrcodetypedata] = useState([]);
    const [ProductDetails, setProductDetails] = useState(null)
    console.log('ProductDetails?.aarticleProductSegment[0]==>', ProductDetails?.aarticleProductSegment[0]?.articleDocumentList)
    const [viewLoading, setViewLoading] = useState(false);
    const [hidePass, setHidePass] = useState(true);
    const [CombinationID, setCombinationID] = React.useState('');
    const [productID, setproductID] = React.useState('');
    const [mapID, setMapId] = useState('')
    const [deletevisible, setdeletevisible] = React.useState(false);
    const [toggleCheckBox, setToggleCheckBox] = useState(false);
    const WarentyExpairyList = [
        {
            "text": "Select Period",
            "value": ""
        },
        {
            "text": "Daily",
            "value": "daily"
        },
        {
            "text": "Weekly",
            "value": "weekly"
        },
        {
            "text": "Monthly",
            "value": "monthly"
        },
        {
            "text": "Custom Date",
            "value": "custom"
        }
    ]
    const [WarentyExpairyID, setWarentyExpairyID] = useState('');
    const [WarentyExpairyIDError, setWarentyExpairyIDError] = useState('');
    const [Multidates, setMultidates] = useState([]);
    const [showMultiDate, setshowMultiDate] = useState(false);
    const [isFocus, setIsFocus] = useState(false);

    const [success, setSuccess] = useState(false);
    const [iserror, setIserror] = useState(false);
    const [successdescription, setSuccessDescription] = useState('');
    const navigation = useNavigation();

    let svg = useRef(null)
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();
    const [isModalVisible, setModalVisible] = useState(false);

    const onEditClick = (ProductId, Content, ScanURL) => {
        console.log('OnClickMyStuff_Edit', ProductId)
        navigation.push('AddNew', { ProductId, Content, ScanURL })
    }
    useEffect(() => {
        // GetProductDetlis(ProductID);
        // GetQrcodestring(ProductID)
        const unsubscribe = navigation.addListener('focus', () => {
            GetProductDetlis(ProductID);
            GetQrcodestring(ProductID)
        });
        //
        return unsubscribe;
    }, []);
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };
    const backButtonClick = () => {
        if (navigation.getState().index === 0) {
            navigation.push("SideDrower")
        }
        else {
            navigation.goBack()
        }

    }
    const GoAddReminder = (ReminderId) => {
        navigation.push('AddMyReminders', { ReminderId });
    }
    const showModalDelete = () => {
        setdeletevisible(true)
    }
    const hideModalDelete = () => {
        setdeletevisible(false)
    }
    const containerStyle1 = {
        backgroundColor: 'white',
        marginHorizontal: 30,
        borderRadius: 10,
        width: mobileView ? '90%' : 400,
        alignSelf: 'center',
    };
    const GetQrcodestring = (PID) => {
        if (user !== null && user !== "" && user !== undefined) {
            if (PID !== null && PID !== undefined && PID !== "") {
                // setViewLoading(true);
                console.log("user=>", user?.id)
                getQrcodestrings(user?.id, PID, auth0Tokeninfo?.accessToken,)
                    .then((res) => {
                        // setViewLoading(false)
                        SetIsRefresh(false)
                        // console.log("My Qrcoddestring-", res.data)
                        // setproductID(PID)
                        setQrcodetypedata(res.data)
                    })
                    .catch((err) => {
                        // setViewLoading(false);
                        SetIsRefresh(false)
                        console.log("My Stuff=>", err)
                    })
            }
            else {
                setViewLoading(false)
            }
        }
    }
    const getproductID = (Url) => {
        console.log("Url=>", Url)
        var regex = /[?&]([^=#]+)=([^&#]*)/g,
            params = {},
            match;
        while ((match = regex.exec(Url))) {
            params[match[1]] = match[2]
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
                setCombinationID('')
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
                    // console.log("ScenData Combination ", res.data)
                    if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
                        setproductID(res.data?.articleID)
                        setCombinationID(res.data?._id)
                    }
                    else {
                        setproductID("");
                    }
                    setViewLoading(false)

                })
                .catch((err) => {
                    console.log(err)
                    setViewLoading(false)
                })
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
                            // console.log("res.data?.targetType ", res.data?.targetType)
                            // GetProductarticleCombination(res?.data?.targetID)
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
                        setproductID('')
                    }

                })
                .catch((err) => {
                    console.log(err)
                    setproductID('');
                })
        }

    }
    const GetProductDetlis = (ProductIDObj) => {
        console.log("ProductIDObj", ProductIDObj)
        if (ProductIDObj != null && ProductIDObj != "" && ProductIDObj != "undefined") {
            setViewLoading(true);
            if (user !== null && user !== "" && user !== undefined) {
                console.log("user=>", user?.id)
                getMystuffByID(user?.id, ProductIDObj, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        // console.log("resStuffDetalis=>", res.data)

                        setWarentyExpairyID(res.data?.warrantyExpiryType);
                        setToggleCheckBox(res.data?.isNotificationFire);
                        // setMultidates(res.data?.warrantyExpiryDateList)
                        if (res.data?.warrantyExpiryDateList?.length > 0) {
                            let temp = []
                            res.data?.warrantyExpiryDateList?.map((item) => {
                                temp.push(new Date(item))
                            })
                            setMultidates(temp)
                        }
                        setProductDetails(res.data)
                        if (res.data.oldScanURL !== null && res.data.oldScanURL !== undefined && res.data.oldScanURL !== '') {
                            getproductID(res.data?.oldScanURL)
                        }
                        SetIsRefresh(false)
                        setViewLoading(false);

                    })
                    .catch((err) => {
                        console.log(err)
                        SetIsRefresh(false)
                    })
            }
            else {
                setViewLoading(false);
                SetIsRefresh(false)
            }
        }

    }
    const onShare = async () => {
        try {
            const result = await Share.share({
                message: 'Share STT App ',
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
    const DeleteMyStuff = () => {
        if (ProductID != null && ProductID != "") {
            if (user !== null && user !== "" && user !== undefined) {
                setViewLoading(true),
                    deletemystuff(user?.id, ProductID, auth0Tokeninfo?.accessToken)
                        .then((res) => {
                            console.log("res.data=>", res.data)
                            setViewLoading(false);
                            if (res?.data?.responseType === "Success") {
                                setSnackbarMessage("Your Product is Delete ");
                                backButtonClick()
                            }

                        })
                        .catch((err) => {
                            setViewLoading(false);
                            Alert.alert(err)
                            console.log(err)
                        })
            }

        }
    }
    const [ImageIndex, setImageIndex] = useState('')
    const OpenFullImage = (img, index) => {
        let Images = []
        if (img !== null) {
            for (let index = 0; index < img.length; index++) {
                const element = img[index];
                let Image = { uri: contentUrl + element.filePath }
                Images.push(Image)
            }
        }
        console.log('imageUrl', Images)
        setImageIndex(index);
        setImages(Images);
        setIsVisible(true);
    }
    const OpenFullImage1 = (img) => {
        let Images = []
        if (img !== null) {
            for (let index = 0; index < img.length; index++) {
                if (img[index]?.fileExtension !== ".pdf") {
                    const element = img[index];
                    console.log('imageUrl=>1', element)
                    let Image = { uri: contentUrl + element?.filePath }
                    Images.push(Image)
                }
            }
        }
        console.log('imageUrl', Images)
        setImagesWithDoc(Images);
        setIsVisible1(true);
    }
    const downloadHistory = (url) => {
        console.log('fgbdhgUrl', url)
        let Url = contentUrl + url.filePath
        const { config, fs } = RNFetchBlob;
        let PictureDir = Platform.OS == 'ios'
            ? fs.dirs.DocumentDir
            : fs.dirs.DownloadDir;
        let date = new Date();
        let configfb = {
            fileCache: true,
            useDownloadManager: true,
            notification: true,
            mediaScannable: true,
            path: PictureDir + '/' + url.fileName,
            title: url.fileName,
        }
        const options = Platform.select({
            ios: {
                fileCache: true,
                title: configfb.title,
                path: configfb.path,
                appendExt: 'pdf',
            },
            android: {
                addAndroidDownloads: configfb
            }
        });
        "ios" === Platform.OS ? Toast.show('Downloading', Toast.LONG) : ToastAndroid.show('Downloading', ToastAndroid.LONG);
        config(options)
            .fetch('GET', Url)
            .then((res) => {
                console.log('res -> ', JSON.stringify(res));
                "ios" === Platform.OS ? Toast.show('DownLoad SuccessFully', Toast.LONG) : ToastAndroid.show('DownLoad SuccessFully', ToastAndroid.LONG);
            });
    }
    const onOpen = (Url) => {
        console.log('PraveenUpadhyayjhdsfk')
        if (mapID !== null && mapID !== undefined && mapID !== "") {
            if (productID !== null && productID !== "" && productID !== undefined) {
                let ProductID = productID;
                let combinationID = CombinationID;
                let url = Url
                console.log("ProductID=>467", ProductID)
                console.log("combinationID=>468", combinationID)
                // setProductDetails("")
                // setproductID("")
                toggleModal()
                navigation.push('Product_Detail', { ProductID, combinationID, url })
            }
            else {
                let ProductID = null;
                let url = Url
                let combinationID = CombinationID;
                // setProductDetails("")
                // setproductID("")
                toggleModal()
                navigation.push('Product_Detail', { ProductID, combinationID, url })
            }
        }
        else {
            toggleModal()
            if (Url.slice(0, 4) === 'http') {
                Linking.openURL(Url);
            }
            else {
                Linking.openURL("https://" + Url)
            }
        }
    }
    const onOpen1 = (Url) => {
        console.log("Urloffline=>", Url)
        var regex = /[?&]([^=#]+)=([^&#]*)/g,
            params = {},
            match;
        while ((match = regex.exec(Url))) {
            params[match[1]] = match[2]
            // console.log(match[1], match[2])
        }
        const { mapId } = params
        if (mapId !== null && mapId !== undefined && mapId !== "") {
            let ProductID = mapId;
            let combinationID = "";
            let url = Url
            let isMobileApp = "true"
            console.log("ProductID=>509", ProductID)
            console.log("combinationID=>510", combinationID)
            // setProductDetails("")
            // setproductID("")
            // setCombinationID('')
            // setMapId('')
            toggleModal()
            navigation.push('Product_Detail', { ProductID, combinationID, url, isMobileApp })
        }
        else {
            toggleModal()
            if (Url.slice(0, 4) === 'http') {
                Linking.openURL(Url);
            }
            else {
                Linking.openURL("https://" + Url)
            }
        }

    }
    const getProductidPersonal = (targetId) => {
        if (targetId !== null && targetId !== "" && targetId !== undefined) {
            setViewLoading(true)
            getQrcodestring(targetId, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    if (res.data !== null && res.data !== undefined && res.data !== "") {
                        setViewLoading(false)
                        if (res.data.qrCodeType === "URL") {
                            if (res.data?.website ? res.data.website.slice(0, 4) === 'http' : <></>) {
                                Linking.openURL(res.data?.website);
                            }
                            else {
                                Linking.openURL("https://" + res.data?.website)
                            }
                        }
                        else if (res.data.qrCodeType === "Email") {
                            let url = `mailto:${res.data.email}?subject=${res.data.subject}&body=${res.data?.desctiption}`
                            Linking.openURL(url);
                        }
                        else if (res.data.qrCodeType === "Phone") {
                            let url = `tel:${res.data.phoneNo}`
                            Linking.openURL(url);
                            // Linking.sendIntent("android.settings.WIFI");
                        }
                        else if (res.data.qrCodeType === "SMS") {
                            let url = `sms:${res.data.phoneNo}?body=${res.data.desctiption}`
                            Linking.openURL(url);
                        }
                        else if (res.data.qrCodeType === "Text" || res.data.qrCodeType === "Calendar" || res.data.qrCodeType === "Wifi" || res.data.qrCodeType === "MyQR") {
                            console.log("res.data.qrCodeType=>", res.data.qrCodeType)
                            navigation.push('PersonalScan_Details', { PersonalScanData: res.data })
                        }
                    }
                })
                .catch((err) => {
                    setViewLoading(false)
                    console.log(err)
                    // setproductID('');
                })
        }
    }
    const onOpenPersonal = (Url) => {
        console.log("Url=====>", Url)
        if (Url.slice(0, 4) === 'http') {
            var regex = /[?&]([^=#]+)=([^&#]*)/g,
                params = {},
                match;
            while ((match = regex.exec(Url))) {
                params[match[1]] = match[2]
            }
            const { mapId } = params
            console.log("mapId===>", mapID)
            if (mapId !== null && mapId !== undefined && mapId !== "") {
                getProductidPersonal(mapId);
                toggleModal()
            }
            else {
                Linking.openURL(Url);
                toggleModal()
            }
        }
        // else {
        // Linking.openURL(Url);
        else if (Url.slice(0, 3) === 'sms') {
            let temp = Url.split("?body=")
            let PhoneNo = temp[0];
            let Desctiption = temp[1];
            let PersonalWrCodeType = "SMS"
            let Email = ''
            let Subject = ''
            let Location = ''
            let StartDate = ''
            let EndDate = ''
            let Organization = ''
            let Officeno = ''
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        else if (Url.slice(0, 3) === 'SMS') {
            let temp = Url.split(":")
            let PhoneNo = temp[1];
            let Desctiption = temp[2]
            let PersonalWrCodeType = "SMS"
            let Email = ''
            let Subject = ''
            let Location = ''
            let StartDate = ''
            let EndDate = ''
            let Organization = ''
            let Officeno = ''
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        else if (Url.slice(0, 4) === 'mail') {
            // `mailto:${MyEmail}?subject=${Emailsubject}&body=${description}`
            let temp = Url.split("?subject=")
            let temp1 = Url.split("&body=")
            let subject = temp1[0].split("?subject=")
            let email = temp[0].split("mailto:")
            let PhoneNo = '';
            let Desctiption = temp1[1];
            let PersonalWrCodeType = "Email"
            let Email = email[1]
            let Subject = subject[1]
            let Location = ''
            let StartDate = ''
            let EndDate = ''
            let Organization = ''
            let Officeno = ''
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        else if (Url.slice(0, 4) === 'MATM') {
            let temp = Url.split(";BODY:")
            let temp1 = Url.split(";SUB:")
            let PhoneNo = '';
            let Desctiption = temp[1];
            let PersonalWrCodeType = "Email"
            let Email = temp1[0]
            let Subject = temp[0]
            let Location = ''
            let StartDate = ''
            let EndDate = ''
            let Organization = ''
            let Officeno = ''
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        else if (Url.slice(0, 3) === 'tel') {
            let url = Url.split("tel:")
            let PhoneNo = url;
            let Desctiption = '';
            let PersonalWrCodeType = "Phone"
            let Email = ''
            let Subject = ''
            let Location = ''
            let StartDate = ''
            let EndDate = ''
            let Organization = ''
            let Officeno = ''
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        else if (Url.slice(0, 15) === 'BEGIN:VCALENDAR') {
            let temp = Url.split(":")
            let startDateFind = (temp[3]).split("\nDTEND")
            let endDateFind = (temp[4]).split("\nSUMMARY")
            let title = temp[5].split("\nLOCATION")
            let location = temp[6].split("\nDESCRIPTION")
            let Description = temp[7].split("\nEND")
            let PhoneNo = '';
            let Desctiption = Description[0];
            let PersonalWrCodeType = "Calendar"
            let Email = ''
            let Subject = title[0]
            let Location = location[0]
            let StartDate = moment(startDateFind[0]).format('YYYY-MM-DD')
            let EndDate = moment(endDateFind[0]).format('YYYY-MM-DD')
            let Organization = ''
            let Officeno = ''
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        else if (Url.slice(0, 11) === 'BEGIN:VCARD') {
            let temp = Url.split("\nEND:VCARD")
            let Address = temp[0].split("\nADR:;;")
            let DiscribeAddress = Address[1].split(";")
            let faxnumber = Address[0].split("\nTEL;TYPE=FAX")
            let officeno = faxnumber[0].split("\nTEL:")
            let phoneno = officeno[0].split("\nTEL;TYPE=CELL:")
            let External = phoneno[0].split("\nURL:")
            let email = External[0].split("EMAIL;TYPE=INTERNET:")
            let orgnization = email[0].split("\nORG:")
            let Title = orgnization[0].split("\nN:")
            let PhoneNo = phoneno[1];
            let Desctiption = '';
            let PersonalWrCodeType = "MyQR"
            let Email = email[1]
            let Subject = Title[1]
            let Location = ''
            let StartDate = ''
            let EndDate = ''
            let Organization = orgnization[1]
            let Officeno = officeno[1]
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        else if (Url.slice(0, 4) === 'WIFI') {
            // `WIFI:T:${WifiType};S:${Emailsubject};P:${WifiPassword};H:${false};`
            let ShowPassword = Url.split(";H:")
            let Password = ShowPassword[0].split(";P:")
            let subject = Password[0].split(";S:")
            let WiFiType = subject[0].split("WIFI:T:")
            let PhoneNo = '';
            let Desctiption = '';
            let PersonalWrCodeType = "Wifi"
            let Email = ''
            let Subject = ''
            let Location = ''
            let StartDate = ''
            let EndDate = ''
            let Organization = ''
            let Officeno = ''
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        else {
            let PhoneNo = '';
            let Desctiption = '';
            let PersonalWrCodeType = "Text"
            let Email = ''
            let Subject = ''
            let Location = ''
            let StartDate = ''
            let EndDate = ''
            let Organization = ''
            let Officeno = ''
            let address = ''
            OpenStaticUrl(PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address)
        }
        toggleModal()
    }
    // }
    const OpenStaticUrl = async (PersonalWrCodeType, PhoneNo, Desctiption, Email, Subject, Location, StartDate, EndDate, Organization, Officeno, address) => {
        // Linking.openURL(Url);
        if (PersonalWrCodeType === "SMS") {
            let url = `sms:${PhoneNo}?body=${Desctiption}`
            Linking.openURL(url);
        }
        else if (PersonalWrCodeType === "Email") {
            let url = `mailto:${Email}?subject=${Subject}&body=${Desctiption}`
            Linking.openURL(url);
        }
        else if (PersonalWrCodeType === "Phone") {
            let url = `tel:${PhoneNo}`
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
        // else if (PersonalWrCodeType === "MyQR") {
        //     if (Id === 'call') {
        //         let url = `tel:${PhoneNo}`
        //         Linking.openURL(url);
        //     } else if (Id === "mail") {
        //         let url = `mailto:${Email}?subject=${Subject}&body=${""}`
        //         Linking.openURL(url);
        //     }
        // }
    }
    const copyToClipboard = (item) => {
        Clipboard.setString(item)
        // ToastAndroid.show("Link Copied", ToastAndroid.LONG);
        "ios" === Platform.OS ? Toast.show('Link Copied', Toast.LONG) : ToastAndroid.show('Link Copied', ToastAndroid.LONG);
    }
    const onShareUrl = async (Url) => {
        console.log("onshere", Url)
        try {
            const result = await Share.share({
                message: Url,
            });
            console.log(result)
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    console.log(250)
                    // shared with activity type of result.activityType
                } else {
                    // shared
                    console.log(254)
                }
            } else if (result.action === Share.dismissedAction) {
                // dismissed
                console.log(258)
            }
        } catch (error) {
            alert(error.message);
        }
    };
    const onDownload = async () => {
        try {
            const { config, fs } = RNFetchBlob;
            let PictureDir = Platform.OS == 'ios' ? fs.dirs.DocumentDir : fs.dirs.DownloadDir;
            const file_path = PictureDir + `/Qrcode_${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
            svg.toDataURL((data) => {
                RNFS.writeFile(file_path, data, 'base64')
                    .then(() =>
                        "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG));
            });

        } catch (error) {
            console.log("error=", error)
        }

    }
    const hasAndroidPermission = async () => {
        const permission =
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE;

        const hasPermission =
            await PermissionsAndroid.check(permission);
        if (hasPermission) {
            return true;
        }

        const status = await PermissionsAndroid.request(permission);
        return status === 'granted';
    }
    const onRefresh = React.useCallback(() => {
        SetIsRefresh(true)
        GetProductDetlis(ProductID)
    }, []);


    const onCancelMultidate = React.useCallback(() => {
        setshowMultiDate(false);
    }, [setshowMultiDate]);
    const onConfirmMultiDate = React.useCallback((params) => {
        setshowMultiDate(false);
        setMultidates(params.dates);
        var Articlemodel = {
            '_id': ProductID,
            "WarrantyExpiryType": WarentyExpairyID,
            "WarrantyExpiryDateList": params.dates,
            "IsNotificationFire": true
        }
        UpdatenotNotification(Articlemodel);
        console.log('[on-change-multi]', params.dates);
    }, []);
    const Update = () => {
        if (user !== null && user !== "" && user !== undefined) {
            var Articlemodel = {
                '_id': ProductID,
                "WarrantyExpiryType": "",
                "WarrantyExpiryDateList": [],
                "ArticleServerDateTime": new Date(),
                "IsNotificationFire": false
            }
            console.log("Articlemodel===>", Articlemodel)
            updateMyStuffNotification(user?.id, Articlemodel, ProductID, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
                        onRefresh();
                        setSuccess(false);
                        setSuccessDescription("");
                        Platform.OS === "ios" ? Toast.show('Your notification update successfully', Toast.LONG) : ToastAndroid.show('Your notification update successfully', ToastAndroid.LONG);
                    }
                    else {
                        Platform.OS === "ios" ? Toast.show('Your Notification not Update', Toast.LONG) : ToastAndroid.show('Your Notification not Update', ToastAndroid.LONG);
                        setSuccess(false);
                    }
                })
                .catch((err) => {
                    console.log("err====>", err)
                    Platform.OS === "ios" ? Toast.show(err, Toast.LONG) : ToastAndroid.show(err, ToastAndroid.LONG);
                })
        }
    }

    const UpdatenotNotification = (Articlemodel) => {
        if (user !== null && user !== "" && user !== undefined) {

            console.log("Articlemodel===>", Articlemodel)
            updateMyStuffNotification(user?.id, Articlemodel, ProductID, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
                        onRefresh();
                        setSuccess(false);
                        setSuccessDescription("");
                        Platform.OS === "ios" ? Toast.show('Your notification update successfully', Toast.LONG) : ToastAndroid.show('Your notification update successfully', ToastAndroid.LONG);
                    }
                    else {
                        Platform.OS === "ios" ? Toast.show('Your Notification not Update', Toast.LONG) : ToastAndroid.show('Your Notification not Update', ToastAndroid.LONG);
                        setSuccess(false);
                    }
                })
                .catch((err) => {
                    console.log("err====>", err)
                    Platform.OS === "ios" ? Toast.show(err, Toast.LONG) : ToastAndroid.show(err, ToastAndroid.LONG);
                })
        }
    }

    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <WarningModal
                visible={success}
                onClose={() => {
                    setSuccess(false);
                    setIserror(false);
                    setSuccessDescription('');
                }}
                onsubmit={() => {
                    console.log("call")
                    Update()
                }}
                description={successdescription}
            />
            <Loader visible={viewLoading} />
            <ScrollView
                refreshControl={
                    <RefreshControl
                        // enabled={true}
                        refreshing={isRefresh}
                        onRefresh={onRefresh}
                    />
                }>

                <View>
                    <View style={styles.header}>
                        <Ripple
                            style={styles.backarrow}
                            onPress={backButtonClick}>
                            <AntDesign name="arrowleft" size={21} color={Color.black} />
                        </Ripple>
                        <View style={styles.icontext}>
                            {ProductDetails?.qrCodeContent?.length > 0 ?
                                <Text style={styles.headertext}>Qr Code details</Text>
                                : <Text style={styles.headertext}>Product details</Text>
                            }
                        </View>
                        <View style={styles.rows}>

                            <TouchableOpacity>

                            </TouchableOpacity>

                        </View>
                    </View>
                    {ProductDetails !== null && ProductDetails !== undefined && ProductDetails !== "" ?
                        <>
                            <View style={styles.dealsListWrapper}>
                                <Swiper
                                    style={styles.wrapper}
                                    index={0}
                                    showsPagination={true}
                                    activeDotColor="#FFC833"
                                    automaticallyAdjustContentInsets={true}
                                    scrollsToTop={true}
                                    dotStyle={{
                                        borderRadius: 15,
                                        marginHorizontal: 15,
                                        padding: 0,
                                        margin: 0,
                                    }}>
                                    {
                                        ProductDetails?.articleImage.length > 0 ?
                                            ProductDetails?.articleImage.map((itemsObj1, index) => (
                                                <View>
                                                    <TouchableOpacity onPress={() => { OpenFullImage(ProductDetails?.articleImage, index) }}>
                                                        <View style={styles.slide1}>
                                                            <Image
                                                                resizeMode='contain'
                                                                source={{ uri: contentUrl + itemsObj1.filePath }}
                                                                style={styles.dealImage}
                                                            />
                                                        </View>
                                                    </TouchableOpacity>
                                                    <ImageView
                                                        images={images}
                                                        imageIndex={ImageIndex}
                                                        presentationStyle="overFullScreen"
                                                        visible={isVisible}
                                                        onRequestClose={onRequestClose}
                                                    />
                                                </View>
                                            ))
                                            : <>
                                                <Image
                                                    resizeMode='contain'
                                                    source={require("../../assets/Images/noproduct.jpg")}
                                                    style={styles.dealImage}
                                                /></>
                                    }

                                </Swiper>
                                <View style={styles.pos4}>
                                    <TouchableOpacity
                                        ref={touchableRef}
                                        onPress={openPopover}>
                                        <Entypo name="dots-three-vertical" size={20} color={Color.black} />
                                    </TouchableOpacity>
                                </View>
                                <Popover
                                    contentStyle={styles.content}
                                    arrowStyle={styles.arrow}
                                    placement="bottom"
                                    backgroundStyle={styles.background}
                                    visible={popoverVisible}
                                    onClose={closePopover}
                                    fromRect={popoverAnchorRect}
                                    supportedOrientations={['portrait', 'landscape']}>

                                    <View style={styles.editiconbtn}>
                                        <TouchableOpacity
                                            // onPress={onShare}
                                            onPress={() => { onShareUrl(Qrcodetypedata?.codeString), closePopover() }}
                                        >
                                            <MaterialCommunityIcons name="share-variant" size={20} color={Color.black} />
                                        </TouchableOpacity>
                                    </View>
                                    <View style={styles.editiconbtn}>
                                        <TouchableOpacity
                                            onPress={() => { onEditClick(ProductDetails._id, ProductDetails?.qrCodeContent, ProductDetails?.oldScanURL); closePopover(); }}
                                        // onPress={(ProductDetails) => {
                                        //     navigation.push((ProductId) => ('AddNew', { ProductId._id }));
                                        // }}
                                        >
                                            <MaterialIcons name="mode-edit" size={20} color={Color.themeblue} />
                                        </TouchableOpacity>
                                    </View>
                                    <View style={styles.editiconbtn}>
                                        <TouchableOpacity
                                            // onPress={() => { DeleteMyStuff(closePopover()) }}
                                            onPress={() => { showModalDelete(), closePopover() }}
                                        >
                                            <FontAwesome name="trash" size={20} color={Color.red} />
                                        </TouchableOpacity>
                                    </View>
                                </Popover>
                            </View>
                            <View>
                                <View style={styles.row}>
                                    <View style={styles.maintitlecontainer}>
                                        <View style={styles.Textbox}>
                                            <Text style={styles.namelabelInput}>Name</Text>
                                            <Text numberOfLines={2} style={styles.namelabeltext}>{ProductDetails?.articleName ? ProductDetails?.articleName : "N/A"}</Text>
                                        </View>
                                        <View style={styles.Textbox}>
                                            <Text style={styles.categorylabelInput}>Category</Text>
                                            <Text numberOfLines={2} style={styles.categorylabeltext}>{ProductDetails?.categoryID ? ProductDetails?.categorydetail?.name + "/" + ProductDetails?.subCategoryDetail?.name : "N/A"}</Text>
                                        </View>
                                    </View>

                                    <TouchableOpacity style={styles.logoWrapper} onPress={toggleModal}>
                                        <Image
                                            source={require('../../assets/Images/qr.png')}
                                            style={styles.compLogoImg}
                                        />
                                    </TouchableOpacity>
                                </View>
                                {ProductDetails?.qrCodeContent?.length > 0 ?
                                    <View style={styles.textboxcontainer}>
                                        <View style={styles.Textbox2}>
                                            <Text style={styles.labelInput}>Content</Text>
                                            <Text numberOfLines={3} style={styles.Contentlabeltext}>{ProductDetails?.qrCodeContent ? ProductDetails?.qrCodeContent : "N/A"}</Text>
                                        </View>
                                    </View>
                                    : <></>}
                                <View style={styles.textboxcontainer}>
                                    <View style={styles.Textbox2}>
                                        <Text style={styles.labelInput}>Remark</Text>
                                        <Text style={styles.remarktext} selectable>
                                            {ProductDetails?.remarks ? ProductDetails?.remarks : "N/A"}
                                        </Text>
                                    </View>
                                </View>
                                {/* <View style={styles.textboxcontainer}>
                            <View style={styles.Textbox2}>
                                <Text style={styles.labelInput}>Regular Price :</Text>
                                <Text style={styles.remarktext}>{ProductDetails?.regularPrice ? ProductDetails?.regularPrice : "N/A"}
                                    {ProductDetails?.currencyID ? ProductDetails?.currencyDetail?.otherName : "N/A"}</Text>
                            </View>
                        </View> */}
                                {ProductDetails?.sellPrice === 0 || ProductDetails?.qrCodeContent?.length > 0 ?
                                    <></>
                                    : <View style={styles.textboxcontainer}>
                                        <View style={styles.Textbox2}>
                                            <Text style={styles.labelInput}>Price</Text>
                                            <Text style={styles.remarktext}>{ProductDetails?.sellPrice ? parseFloat(ProductDetails?.sellPrice).toFixed(2) : parseFloat(0).toFixed(2)} {ProductDetails?.currencyID ? ProductDetails?.currencyDetail?.otherName : "N/A"}
                                            </Text>
                                        </View>
                                    </View>
                                }
                                {
                                    ProductDetails?.qrCodeContent?.length > 0 ?
                                        <View style={styles.textboxcontainer}>
                                            {
                                                (ProductDetails?.addedDate != null && ProductDetails?.addedDate != "" && ProductDetails?.addedDate !== "0001-01-01T00:00:00Z") ?

                                                    <View style={styles.Textbox2}>
                                                        <Text style={styles.labelInput}>Saved date</Text>
                                                        <Text style={styles.remarktext}>{moment(ProductDetails?.addedDate).format("DD-MM-YYYY")}</Text>
                                                    </View>
                                                    : <><Text style={styles.remarktext}></Text></>
                                            }
                                        </View>
                                        : <View style={styles.row}>
                                            {
                                                (ProductDetails?.purchaseDate != null && ProductDetails?.purchaseDate != "" && ProductDetails?.purchaseDate !== "0001-01-01T00:00:00Z") ?
                                                    <View style={[styles.datetextbox, { marginRight: 5, }]}>
                                                        <Text style={styles.labelInput}>Purchase Date</Text>
                                                        <Text style={styles.remarktext}>{moment(ProductDetails?.purchaseDate).format("DD-MM-YYYY")}</Text>
                                                    </View>
                                                    : <></>
                                            }
                                            {
                                                (ProductDetails?.warrantyExpiryDate != null && ProductDetails?.warrantyExpiryDate != "" && ProductDetails?.warrantyExpiryDate !== "0001-01-01T00:00:00Z") ?
                                                    <View style={[styles.datetextbox, { marginLeft: 5, }]}>
                                                        <Text style={styles.labelInput}>Warranty Expiry Date</Text>
                                                        <Text style={styles.remarktext}>{moment(ProductDetails?.warrantyExpiryDate).format("DD-MM-YYYY")}</Text>
                                                    </View>
                                                    : <></>
                                            }
                                        </View>
                                }

                                {
                                    ProductDetails ? <>
                                        <View style={styles.checkboxcontainer}>
                                            <Checkbox.Android
                                                status={toggleCheckBox ? 'checked' : 'unchecked'}
                                                onPress={() => {
                                                    if (toggleCheckBox === true) {
                                                        setSuccess(true);
                                                        setSuccessDescription("Once cancel, you will not be able to recover this notification ! ")
                                                    }
                                                    else {
                                                        setMultidates([]);
                                                        setWarentyExpairyID('');
                                                        setToggleCheckBox(!toggleCheckBox)
                                                    }

                                                }
                                                }
                                                color={Color.pink}
                                            />
                                            <Text style={styles.labelInput}>Warranty notification</Text>
                                        </View>
                                        {
                                            toggleCheckBox && (
                                                <View style={styles.textboxrow}>
                                                    <View style={{ paddingHorizontal: 15, flex: 1 }}>
                                                        <Dropdown
                                                            containerStyle={{
                                                                ...Shadow,
                                                                overflow: 'hidden',
                                                                borderRadius: 10,
                                                            }}
                                                            style={styles.dropdowntextbox}
                                                            placeholderStyle={styles.placeholderStyle}
                                                            selectedTextStyle={styles.selectedTextStyle}
                                                            inputSearchStyle={styles.inputSearchStyle}
                                                            itemTextStyle={styles.itemTextStyle}
                                                            iconStyle={styles.iconStyle}
                                                            data={WarentyExpairyList}
                                                            search={false}
                                                            maxHeight={170}
                                                            labelField="text"
                                                            valueField="value"
                                                            placeholder={!isFocus ? 'Select item' : '...'}
                                                            searchPlaceholder="Search..."
                                                            value={WarentyExpairyID}
                                                            onFocus={() => setIsFocus(true)}
                                                            onBlur={() => setIsFocus(false)}
                                                            onChange={item => {
                                                                console.log("valueitem=>", item)
                                                                // setMultidates([]);
                                                                if (item?.value?.toLowerCase()?.trim() === "custom") {
                                                                    setshowMultiDate(true)
                                                                    setWarentyExpairyID(item.value);
                                                                    setIsFocus(false);
                                                                }
                                                                else {
                                                                    if (item.value !== null && item.value !== "" && item.value !== undefined) {
                                                                        setIsFocus(false);
                                                                        var Articlemodel = {
                                                                            '_id': ProductID,
                                                                            "WarrantyExpiryType": item.value,
                                                                            "WarrantyExpiryDateList": [],
                                                                            "IsNotificationFire": toggleCheckBox
                                                                        }
                                                                        setWarentyExpairyID(item.value);
                                                                        UpdatenotNotification(Articlemodel);
                                                                        setMultidates([]);
                                                                    }

                                                                }
                                                            }}
                                                        />
                                                        {/* <View style={styles.WarentyExpairycontainer}>
                                                        {
                                                            WarentyExpairyID === "custom" && Multidates.length > 0 && (
                                                                Multidates.map((item1, index) => {
                                                                    return (index + 1 === Multidates.length) ?
                                                                        <Text style={styles.labelInput2} key={index}>{moment(item1).format("DD-MM-YYYY")}</Text>
                                                                        : <Text style={styles.labelInput2} key={index}>{moment(item1).format("DD-MM-YYYY")},</Text>

                                                                })
                                                            )
                                                        }
                                                    </View> */}

                                                        <DatePickerModal
                                                            //locale="en"
                                                            mode="multiple"
                                                            visible={showMultiDate}
                                                            onDismiss={onCancelMultidate}
                                                            dates={Multidates}
                                                            onConfirm={onConfirmMultiDate}
                                                            label="Pick A Notification Date"
                                                            titleStyle="Red"
                                                        />
                                                    </View>
                                                </View>
                                            )
                                        }

                                    </> : <></>
                                }

                                {ProductDetails?.aarticleProductSegment[0]?.articleDocumentList.length > 0 ?
                                    <View style={styles.textboxcontainer}>
                                        <View style={styles.filestextbox}>
                                            <Text style={styles.labelInput}>Files</Text>
                                            <Swiper
                                                style={styles.doccontainer}
                                                index={0}
                                                showsPagination={true}
                                                activeDotColor="#FFC833"
                                                automaticallyAdjustContentInsets={true}
                                                scrollsToTop={true}
                                                dotStyle={{
                                                    borderRadius: 15,
                                                    marginHorizontal: 15,
                                                    padding: 0,
                                                    margin: 0,
                                                }}>

                                                {
                                                    // ProductDetails?.aarticleProductSegment[0]?.articleDocumentList > 0 ?
                                                    ProductDetails?.aarticleProductSegment[0]?.articleDocumentList.map((itemsObj1) => (
                                                        < View >
                                                            {
                                                                itemsObj1.fileExtension === ".pdf" ?
                                                                    <TouchableOpacity onPress={() => { downloadHistory(itemsObj1) }}>
                                                                        <View style={styles.Documentslid1}>
                                                                            <Image
                                                                                resizeMode='contain'
                                                                                source={require('../../assets/Images/pdf.png')}
                                                                                style={styles.docimage}
                                                                            />
                                                                        </View>
                                                                    </TouchableOpacity>
                                                                    :
                                                                    <View>
                                                                        <TouchableOpacity onPress={() => { OpenFullImage1(ProductDetails?.aarticleProductSegment[0]?.articleDocumentList) }}>
                                                                            <View style={styles.dealImageslide}>
                                                                                <Image
                                                                                    resizeMode='contain'
                                                                                    source={{ uri: contentUrl + itemsObj1.filePath }}
                                                                                    style={styles.docimage}
                                                                                />
                                                                            </View>
                                                                        </TouchableOpacity>
                                                                        <ImageView
                                                                            images={imagesWithDoc}
                                                                            imageIndex={0}
                                                                            presentationStyle="overFullScreen"
                                                                            visible={isVisible1}
                                                                            onRequestClose={onRequestClose1}
                                                                        />
                                                                    </View>
                                                            }
                                                        </View>
                                                    ))
                                                    // : <>
                                                    //     <Image
                                                    //         source={require("../../assets/Images/noproduct.jpg")}
                                                    //         style={styles.dealImage} />
                                                    // </>
                                                }

                                                {/* <View style={styles.slide1}>
                                        <Image
                                            source={require('../assets/Images/Product/prod-1.png')}
                                            style={styles.docimage}
                                        />

                                    </View>
                                    <View style={styles.slide2}>
                                        <Image
                                            source={require('../../assets/Images/pdf.png')}
                                            style={styles.docimage}
                                        />
                                    </View>
                                    <View style={styles.slide3}>
                                        <Image
                                            source={require('../assets/Images/Product/prod-3.png')}
                                            style={styles.docimage}
                                        />
                                    </View> */}
                                            </Swiper>
                                        </View>

                                    </View>
                                    : <></>}
                                {ProductDetails?.alarmReminderList.length > 0 ?
                                    <View style={styles.textboxcontainer}>
                                        <View style={styles.alarmcontainer}>
                                            <Text style={styles.labelInput}>Reminder</Text>
                                            {
                                                ProductDetails?.alarmReminderList.map((itemsObj1) => {
                                                    const hh = itemsObj1?.alarmTime ? itemsObj1?.alarmTime.split(':')[0] : "00";
                                                    const mm = itemsObj1?.alarmTime ? itemsObj1?.alarmTime.split(':')[1] : "00";
                                                    const todaydate = moment(new Date()).format("YYYY-MM-DD");
                                                    const date1 = moment(todaydate).set("hour", hh).set("minute", mm);
                                                    // console.log("date1=====>", date1)
                                                    // console.log('639 =>', itemsObj1)
                                                    return <View style={styles.alarmbox}>
                                                        <View style={{ flex: 1 }}>
                                                            <Text numberOfLines={1} style={styles.remarktext}>{ProductDetails.articleName}</Text>
                                                            <Text numberOfLines={1} style={styles.remarktext}>{itemsObj1?.name !== null ? itemsObj1?.name : <>N/A</>} </Text>
                                                            <Text><Text style={styles.remarktext}>Date:</Text> {moment(itemsObj1?.alarmDate).format('DD-MM-YYYY')}  <Text style={styles.remarktext}>Time:</Text> {moment(new Date(date1)).format('hh:mm A')}</Text>
                                                            <Text><Text style={styles.remarktext}>Repeat alarm:</Text> {itemsObj1?.repeatOptionDetail?.name}</Text>
                                                        </View>
                                                        <View>
                                                            <Ripple
                                                                onPress={() => {
                                                                    GoAddReminder(itemsObj1?._id)
                                                                }}
                                                                style={styles.editbtn}>
                                                                <Text style={styles.btntext}>Edit</Text>
                                                            </Ripple>
                                                        </View>

                                                    </View>
                                                })
                                            }
                                        </View>


                                    </View>
                                    : <></>}
                            </View >
                        </>
                        : <><Text style={{ textAlign: 'center', marginVertical: '70%', fontSize: 22 }}>No data avilable</Text></>}
                </View >

            </ScrollView >
            <Modal isVisible={isModalVisible}>
                <View style={styles.containerStyle}>
                    <View style={styles.modalheader}>
                        {/* <Text style={styles.iconmodaltext}>
                            <Entypo name="link" size={20} /> URL
                        </Text> */}
                        <View style={styles.closeicon}>
                            <AntDesign
                                name="closecircle"
                                size={22}
                                color={Color.red}
                                onPress={toggleModal}
                            />
                        </View>
                    </View>
                    <View style={styles.modalcontant}>
                        {/* <Text style={styles.linktext}>www.abc.com</Text> */}
                        <View style={styles.qrimg}>
                            {/* <Image
                                source={require('../../assets/Images/QRcode.png')}
                                style={styles.QRCodeImage}
                            /> */}
                            {Qrcodetypedata?.codeString?.length > 0 || ProductDetails?.oldScanURL?.length > 0 || ProductDetails?.qrCodeContent?.length > 0 ?
                                <QRCode
                                    value={ProductDetails?.oldScanURL?.length > 0 ? ProductDetails?.oldScanURL : ProductDetails?.qrCodeContent?.length > 0 ? ProductDetails?.qrCodeContent : Qrcodetypedata?.codeString}
                                    size={160}
                                    getRef={(ref) => (svg = ref)}
                                />
                                : <Text style={styles.NoQrCode}>No/QrCode</Text>
                            }
                        </View>
                        {/* <View style={styles.iconbtnposition}>

                            <View style={styles.editiconbtn}>
                                <TouchableOpacity
                                    onPress={() => { onEditClick(ProductDetails._id, ProductDetails?.qrCodeContent, ProductDetails?.oldScanURL); }}
                                >
                                    <MaterialIcons name="mode-edit" size={20} color={Color.themeblue} />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.editiconbtn}>
                                <TouchableOpacity
                                    // onPress={() => { DeleteMyStuff(closePopover()) }}
                                    onPress={() => { showModalDelete(), closePopover() }}
                                >
                                    <FontAwesome name="trash" size={20} color={Color.red} />
                                </TouchableOpacity>
                            </View>
                        </View> */}
                        {Qrcodetypedata?.codeString?.length > 0 || ProductDetails?.oldScanURL?.length > 0 || ProductDetails?.qrCodeContent?.length > 0 ?
                            <View>
                                <View style={styles.btnrow}>
                                    <View style={styles.buttonContainer3}>
                                        <LeftIconButton
                                            onPress={() => { ProductDetails?.oldScanURL?.length > 0 ? onOpen(ProductDetails?.oldScanURL) : ProductDetails?.qrCodeContent?.length > 0 ? onOpenPersonal(ProductDetails?.qrCodeContent) : onOpen1(Qrcodetypedata?.codeString) }}
                                            // onPress={() => { onOpen(ProductDetails?.oldScanURL) }}
                                            // onPress={() => navigation.push('Mystuff_Detail', { Qrcodetypedata })}
                                            showLoader={false}
                                            title={'Open'}
                                            icon={'folderopen'}
                                            color={Color.white}
                                            backgroundColor={Color.themeblue}
                                        />
                                    </View>

                                    <View style={styles.buttonContainer3}>
                                        <LeftIconButton
                                            onPress={() => { ProductDetails?.oldScanURL?.length > 0 ? onShareUrl(ProductDetails?.oldScanURL) : ProductDetails?.qrCodeContent?.length > 0 ? onShareUrl(ProductDetails?.qrCodeContent) : onShareUrl(Qrcodetypedata?.codeString) }}
                                            showLoader={false}
                                            title={'share'}
                                            icon={'sharealt'}
                                            color={Color.white}
                                            backgroundColor={Color.greybtn}
                                        />
                                    </View>
                                </View>
                                <View style={styles.btnrow2}>
                                    <View style={styles.buttonContainer3}>
                                        <LeftIconButton
                                            onPress={() => { onDownload() }}
                                            showLoader={false}
                                            title={'Download'}
                                            icon={'download'}
                                            color={Color.white}
                                            backgroundColor={Color.themepink}
                                        />
                                    </View>
                                </View>
                                {/* <View style={styles.btnrow2}>
                                    <View style={styles.buttonContainer3}>
                                        <LeftIconButton
                                            onPress={() => { copyToClipboard(Qrcodetypedata?.codeString) }}
                                            showLoader={false}
                                            title={'Copy'}
                                            icon={'copy1'}
                                            color={Color.white}
                                            backgroundColor={Color.themeColor}
                                        />
                                    </View>
                                </View> */}
                            </View>
                            : <></>}
                    </View>
                </View>
            </Modal>
            <RNModal
                visible={deletevisible}
                onDismiss={hideModalDelete}
                contentContainerStyle={containerStyle1}>
                <View>
                    <View style={styles.modalheader1}>
                        <Text style={styles.modalheadertext}>Delete {ProductDetails?.name} ?</Text>
                    </View>
                    <View style={styles.modaltext}>
                        <Text style={styles.modaltexttext}>do you want to delete {ProductDetails?.name} ?</Text>
                        <View style={styles.flexbutton}>
                            <Ripple style={styles.canclebtn} onPress={hideModalDelete}>
                                <Text style={styles.textcolor}>Cancel</Text>
                            </Ripple>
                            <Ripple style={styles.okbtn} onPress={() => { DeleteMyStuff(), hideModalDelete() }}
                            >
                                <Text style={styles.textcolor}>OK</Text>
                            </Ripple>
                        </View>
                    </View>
                </View>
            </RNModal>
            <Height height={50} />
            <MainTabScreen active='home' />
            <Snackbar
                visible={snackbar}
                onDismiss={onDismissSnackBar}
                action={{
                    label: 'Undo',
                    onPress: () => {
                        // Do something
                    },
                }}>
                {SnackbarMessage}
            </Snackbar>
        </SafeAreaView >
    );
};
const styles = StyleSheet.create({
    itemTextStyle: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
    },
    selectedTextStyle: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
    },
    WarentyExpairycontainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        paddingVertical: 10
    },
    dropdowntextbox: {
        backgroundColor: Color.white,
        borderRadius: 5,
        paddingHorizontal: 10,
        height: 46,
        width: "100%",
        marginVertical: 5,
        ...Shadow,
        fontFamily: fontFamily.ProximaAB,
        color: Color.black
    },
    textboxrow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    labelInput2: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 26,
        marginLeft: 10,
    },
    checkboxcontainer: {
        width: '90%',
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 17,
        marginVertical: 5,
    },
    editiconbtn: {
        height: 40,
        width: 40,
        borderRadius: 50,
        backgroundColor: Color.white,
        marginVertical: 5,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadow,
    },
    btncontainer: {
        marginBottom: 6,
        marginTop: 6,
    },
    arrow: {
        borderTopColor: 'transparent',
    },
    content: {
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pos4: {
        position: 'absolute',
        top: 10,
        right: 20,
        backgroundColor: 'white',
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        height: 40,
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 50,
    },
    modalcontant: {
        alignItems: 'center',

    },
    buttonContainer3: {
        marginHorizontal: 3,

    },
    closeicon: {
        position: 'absolute',
        right: 8,
        top: 8,
    },
    editdeletecontainer: {
        marginVertical: 5,
    },
    linktext: {
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
        lineHeight: 22,
        marginVertical: 10,
        color: Color.black,
    },
    iconbtnposition: {
        position: 'absolute',
        right: 10,
        top: 10,
    },
    btnrow: {
        flexDirection: 'row',
        justifyContent: 'center',

    },
    btnrow2: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 10,
    },
    iconmodaltext: {
        fontSize: 18,
        fontFamily: 'Poppins-Medium',
        lineHeight: 25,
        textAlign: 'center',
        color: Color.black,
    },
    containerStyle: {
        backgroundColor: 'white',
        width: mobileView ? '90%' : 400,
        alignSelf: 'center',
        borderRadius: 10,
    },
    modalheader: {
        // backgroundColor: Color.gray,
        paddingHorizontal: 6,
        paddingVertical: 20,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        alignItems: 'center',
    },
    modalheader2: {
        backgroundColor: Color.gray,
        paddingHorizontal: 6,
        paddingVertical: 15,
        marginTop: 10,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        alignItems: 'center',
    },
    modalbg: {
        backgroundColor: Color.white,
        borderRadius: 5,
        padding: 10,
    },
    dealsListWrapper: {
        marginBottom: 15,
    },
    alarmcontainer: {
        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 6,
        ...Shadow,
        paddingHorizontal: 10,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
    },
    flex: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',

    },
    btntext: {
        color: Color.white,
        fontFamily: 'Poppins-Medium',
        lineHeight: 18,
        fontSize: 13,
    },
    editbtn: {
        backgroundColor: Color.pink,
        // paddingHorizontal: 8,
        // paddingVertical: 5,
        marginHorizontal: 4,
        borderRadius: 3,
        marginVertical: 2,
        height: 30,
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',
        // width:'20%',
    },
    addbtn: {
        backgroundColor: Color.themeColor,
        paddingHorizontal: 8,
        paddingVertical: 5,
        marginHorizontal: 4,
        borderRadius: 3
    },
    slide1: {
        height: 270,
        width: '98%',
        borderRadius: 20,
        alignSelf: 'center',
        overflow: "hidden",
        borderRadius: 20
        // flexDirection: 'row',
        // alignItems: 'center',
        // justifyContent: 'center',
    },
    dealImageslide: {
        height: 140,
        width: '98%',
        borderRadius: 20,
        alignSelf: 'center',
        overflow: "hidden",
        // backgroundColor:'red'
        // flexDirection: 'row',
        // alignItems: 'center',
        // justifyContent: 'center',
    },
    Documentslid1: {
        height: 140,
        width: 140,
        alignSelf: 'center',
        overflow: "hidden",
    },
    alarmbox: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,


    },
    filestextbox: {
        paddingHorizontal: 10,
        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 6,
        justifyContent: 'space-around',
        ...Shadow,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
    },
    datetextbox: {
        paddingHorizontal: 10,
        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 6,
        justifyContent: 'space-between',
        ...Shadow,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
        // width: '48%',
        flex: 1,
        height: 85,
    },
    textboxcontainer: {
        paddingHorizontal: 15,
    },
    labeltext: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,

    },
    namelabeltext: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
        width: '75%',
    },
    Contentlabeltext: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
        width: '75%',
        height: 60,
    },
    categorylabeltext: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
        width: '69%',

    },
    categorylabelInput: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Bold',
        lineHeight: 20,
        marginRight: 8,

        width: '31%',
    },
    namelabelInput: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Bold',
        lineHeight: 20,
        marginRight: 8,
        width: '22%',
    },
    remarktext: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
        width: '78%',
    },
    labelInput: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Bold',
        lineHeight: 20,
        marginRight: 8,
    },
    Textbox: {
        paddingHorizontal: 10,
        marginVertical: 5,
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 6,
        //alignItems: 'center',
        flexDirection: 'row',
        ...Shadow,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
    },
    Textbox2: {
        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 6,
        flexDirection: 'row',
        ...Shadow,
        paddingHorizontal: 10,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
    },
    compLogoImg: {
        height: 80,
        width: 80,
        borderRadius: 15,
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
    },
    logoWrapper: {
        width: '24%',
        borderRadius: 10,
        ...Shadow,
        marginTop: 0,
        alignItems: 'center',
        // marginHorizontal: 10,
        backgroundColor: Color.white,
        padding: 5,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: 15,
    },
    maintitlecontainer: {
        width: '74%',

    },
    container: {
        flex: 1,
    },
    TopContent: {
        marginTop: SIZES.namemargin,
        marginHorizontal: 10,
    },
    searchBarView: {
        marginHorizontal: 13,
        marginVertical: 12,
    },
    dealImage: {
        height: 270,
        width: '98%',
        marginTop: 0,
        alignSelf: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        // borderRadius:20
    },
    docimage: {
        height: 140,
        width: '98%',
        marginTop: 0,
        alignSelf: 'center',
        justifyContent: 'center',
        // borderRadius:20
    },
    wrapper: {
        marginTop: 4,
        height: 270,
    },
    doccontainer: {
        marginTop: 4,
        height: 145,
    },
    rows: {
        flexDirection: "row",
        alignItems: "center",
    },
    headertext: {
        fontSize: 20,
        fontFamily: 'Poppins-Medium',
        color: Color.black,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 16,
        paddingVertical: 10,
        paddingRight: 15,
    },
    backarrow: {
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadow,
        paddingLeft: 10,
        paddingRight: 10,
        paddingVertical: 10,
        borderRadius: 8,
    },
    icontext: {
        justifyContent: 'center',
        flexDirection: 'row',
    },
    SimilarData: {
        paddingHorizontal: 10,
        marginTop: 6,
    },
    NoQrCode: {
        textAlign: 'center',
        fontSize: 25,
        justifyContent: 'center',
        height: 120,
        opacity: 0.5

    },
    modaltext: {
        padding: 15,
    },
    modalheader1: {
        backgroundColor: 'red',
        padding: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    modaltexttext: {
        fontSize: 15,
        color: 'black',
        fontFamily: 'Poppins-Regular',
        lineHeight: 19,
    },

    modalheadertext: {
        fontSize: 16,
        color: Color.white,
        fontFamily: 'Poppins-Medium',
        lineHeight: 19,
    },
    flexbutton: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 20,
    },
    canclebtn: {
        backgroundColor: Color.gray,
        marginHorizontal: 5,
        height: 35,
        paddingHorizontal: 10,
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    okbtn: {
        backgroundColor: Color.gray,
        marginHorizontal: 5,
        height: 35,
        paddingHorizontal: 10,
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textcolor: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 22,
    },
});

export default Mystuff_Detail;
