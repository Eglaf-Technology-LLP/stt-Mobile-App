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
// Constants
import { Color, Shadow, SIZES } from '../../constants/Constants';
// components
import {
    LeftIconButton,
    RoundIconButton,
} from '../../components/Button';
import config from '../../../config';
import { useSelector } from 'react-redux'
import Loader from '../../components/Loader';

import moment from "moment";
import { deletemystuff, getMystuffByID } from '../../app/Api/MyStuffApi/api';
import { Snackbar } from 'react-native-paper';
import { getQrcodestring, getProductarticleCombination } from '../../app/Api/ScanHistoryApi/api';
import RNFetchBlob from 'rn-fetch-blob';
import ImageView from "react-native-image-viewing";
import { baseURL } from "../../../config";
import QRCode from 'react-native-qrcode-svg';
// import RNFetchBlob from 'rn-fetch-blob';
import { getQrcodestrings } from "../../app/Api/QrCodeApi/api";
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';

const Mystuff_Detail = ({ route }) => {
    const [ProductID, setProductID] = useState(route.params.ProductID);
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
    const [viewLoading, setViewLoading] = useState(false);
    const [hidePass, setHidePass] = useState(true);
    const [CombinationID, setCombinationID] = React.useState('');
    const [productID, setproductID] = React.useState('');
    const [mapID, setMapId] = useState('')
    const [deletevisible, setdeletevisible] = React.useState(false);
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
        GetProductDetlis(ProductID);
        GetQrcodestring(ProductID)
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
        navigation.goBack()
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
                        console.log("My Qrcoddestring-", res.data)
                        setproductID(PID)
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
            // console.log(match[1], match[2])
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
        // else if (maptarget === "product" && render === "Combination") {
        //   console.log("154")
        //   getProductid(mapId)
        // }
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
                    console.log("ScenData Combination ", res.data)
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
                        console.log("resStuffDetalis=>", res.data)
                        setProductDetails(res.data)
                        if (res.data.oldScanURL !== null) {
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
                let Image = { uri: config.contentUrl.concat("", element.filePath) }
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
                    let Image = { uri: baseURL + element?.filePath }
                    Images.push(Image)
                }
            }
        }
        console.log('imageUrl', Images)
        setImagesWithDoc(Images);
        setIsVisible1(true);
    }
    const downloadHistory = (url) => {
        // console.log('fgbdhgUrl', url)
        let Url = baseURL + url.filePath
        // console.log("hdgfdskghf", Url)
        const { config, fs } = RNFetchBlob;
        let PictureDir = fs.dirs.PictureDir;
        let date = new Date();
        let options = {
            fileCache: true,
            addAndroidDownloads: {
                useDownloadManager: true,
                notification: true,
                mediaScannable: true,
                path: PictureDir + "/image_" + url.originalFileName,
                // + Math.floor(date.getTime() + date.getSeconds() / 2),
                // description: url.originalFileName,
                description: "Image",
            },
        };
        // ToastAndroid.show("Downloading", ToastAndroid.LONG);
        "ios" === Platform.OS ? Toast.show('Downloading', Toast.LONG) : ToastAndroid.show('Downloading', ToastAndroid.LONG);
        config(options)
            .fetch('GET', Url)
            .then((res) => {
                console.log('res -> ', res);
                // alert('Report Downloaded Successfully.');
                // res.path();
                if (Platform.OS === 'android') {
                    RNFetchBlob.android.addCompleteDownload(res.path, 'application/pdf');
                }
                // ToastAndroid.show("DownLoad SuccessFully", ToastAndroid.LONG);
                "ios" === Platform.OS ? Toast.show('DownLoad SuccessFully', Toast.LONG) : ToastAndroid.show('DownLoad SuccessFully', ToastAndroid.LONG);
            });
    }
    const onOpen = (Url) => {
        if (mapID !== null && mapID !== undefined && mapID !== "") {
            if (productID !== null && productID !== "" && productID !== undefined) {
                let ProductID = productID;
                let combinationID = CombinationID;
                let url = Url
                console.log("ProductID=>302", ProductID)
                console.log("combinationID=>325", combinationID)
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
            console.log("ProductID=>302", ProductID)
            console.log("combinationID=>325", combinationID)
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
        else {
            Linking.openURL(Url);
            toggleModal()
        }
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

            // if (Platform.OS === "android" &&
            //   !(await hasAndroidPermission())) {
            //   return;
            // }
            const { config, fs } = RNFetchBlob;
            let PictureDir = fs.dirs.DownloadDir;
            // console.log("PictureDir", fs.dirs)
            console.log("PictureDir", PictureDir)
            const file_path = PictureDir + `/Qrcode_${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`

            console.log("file_path", file_path)
            svg.toDataURL((data) => {
                // console.log("data ", data)
                fs.createFile(file_path, data, 'base64')
                    .then((rep) => {
                        console.log("rep", rep)
                        // let savestring = 'QRCode saved to ' + rep ;
                        // CameraRoll.save(file_path, 'photo')
                        // ToastAndroid.show("QRCode saved", ToastAndroid.LONG);
                        "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG);
                        // alert(JSON.stringify(rep));
                    })
                    .catch((error) => {
                        console.log("error-303", JSON.stringify(error))
                        alert(JSON.stringify(error));
                    });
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
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <Loader visible={viewLoading} />
            <ScrollView
                refreshControl={
                    <RefreshControl
                        // enabled={true}
                        refreshing={isRefresh}
                        onRefresh={onRefresh}
                    />
                }>
                {ProductDetails !== null && ProductDetails !== undefined && ProductDetails !== "" ?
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
                                                            source={{ uri: config.contentUrl.concat("", itemsObj1.filePath) }}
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
                            {ProductDetails?.addedDate !== "0001-01-01T00:00:00Z" || ProductDetails?.purchaseDate !== "0001-01-01T00:00:00Z" ?
                                ProductDetails?.qrCodeContent?.length > 0 ?
                                    <View style={styles.textboxcontainer}>
                                        <View style={styles.Textbox2}>
                                            <Text style={styles.labelInput}>Saved date</Text>
                                            {
                                                (ProductDetails?.addedDate != null && ProductDetails?.addedDate != "" && ProductDetails?.addedDate !== "0001-01-01T00:00:00Z") ?
                                                    <Text style={styles.remarktext}>{moment(ProductDetails?.addedDate).format("DD-MM-YYYY")}</Text>
                                                    : <><Text style={styles.remarktext}></Text></>

                                            }

                                        </View>
                                    </View>
                                    : <View style={styles.row}>
                                        <View style={styles.datetextbox}>
                                            <Text style={styles.labelInput}>Purchase Date</Text>
                                            {
                                                (ProductDetails?.purchaseDate != null && ProductDetails?.purchaseDate != "" && ProductDetails?.purchaseDate !== "0001-01-01T00:00:00Z") ?
                                                    <Text style={styles.remarktext}>{moment(ProductDetails?.purchaseDate).format("DD-MM-YYYY")}</Text>
                                                    : <><Text style={styles.remarktext}></Text></>
                                            }

                                        </View>
                                        <View style={styles.datetextbox}>
                                            <Text style={styles.labelInput}>Warranty Expiry Date</Text>
                                            {
                                                (ProductDetails?.warrantyExpiryDate != null && ProductDetails?.warrantyExpiryDate != "" && ProductDetails?.warrantyExpiryDate !== "0001-01-01T00:00:00Z") ?
                                                    <Text style={styles.remarktext}>{moment(ProductDetails?.warrantyExpiryDate).format("DD-MM-YYYY")}</Text>
                                                    : <><Text style={styles.remarktext}></Text></>
                                            }
                                        </View>
                                    </View>
                                : <></>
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
                                                    <View>
                                                        {itemsObj1.fileExtension === ".pdf" ?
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
                                                                            source={{ uri: config.contentUrl.concat("", itemsObj1.filePath) }}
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
                                                console.log('639 =>', itemsObj1)
                                                return <View style={styles.alarmbox}>
                                                    <View style={{ flex: 1 }}>
                                                        <Text numberOfLines={1} style={styles.remarktext}>{ProductDetails.articleName}</Text>
                                                        <Text numberOfLines={1} style={styles.remarktext}>{itemsObj1?.name !== null ? itemsObj1?.name : <>N/A</>} </Text>
                                                        <Text><Text style={styles.remarktext}>Date:</Text> {moment(itemsObj1?.alarmDate).format('DD-MM-YYYY')}  <Text style={styles.remarktext}>Time:</Text> {moment(itemsObj1?.alarmTime).format('hh: mm ')}</Text>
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
                    </View >
                    : <></>}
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
        width: '48%',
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
