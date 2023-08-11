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
    TextInput,
    Dimensions,
    Share,
    Platform,
    Pressable,
    Linking,
    unstable_batchedUpdates,
    PermissionsAndroid,
    ToastAndroid,
    KeyboardAvoidingView
} from 'react-native';
import Toast from 'react-native-root-toast';
import { ScrollView } from 'react-native-gesture-handler';
import moment from 'moment';
// styles
import MainStyle from '../Style/Styles';
// iconsList
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import DocumentPicker from 'react-native-document-picker';
import { dynamicSize } from '../constants/Responsive';
// components
import {
    LeftIconButton,
    RightIconButton,
    TextButton,
    RoundIconButton,
} from '../components/Button';
import { MyReminderItem } from '../components/SavedProductItem';
import { ScanHistoryItem } from '../components/ScanHistoryItem';
import Fabbutton from '../components/Fabbutton';

import Loader from '../components/Loader';
import config from '../../config';
import ImagePicker from 'react-native-image-crop-picker';
import { Dropdown } from 'react-native-element-dropdown';
import DatePicker from 'react-native-neat-date-picker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Swiper from 'react-native-swiper';
import { Badge, Modal, Button, List } from 'react-native-paper';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover, PopoverController } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
// import CheckBox from '@react-native-community/checkbox';
import { Checkbox } from 'react-native-paper';
import ImageView from "react-native-image-viewing";
// Constants
import { Color, fontFamily, mobileView, numberoftext, Shadow, SIZES } from '../constants/Constants';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { articleProductcreate, getGenericListing, uploadFiles, createSegmentList, getAllArticleSegmentList, deleteUploadedFile } from '../app/Api/OtherApi/api';
import { getMystuffByID, updateMyStuff } from '../app/Api/MyStuffApi/api';
import AddMyReminders from './MyRemindersScreen/AddMyReminders';
import { frontURL } from "../../config"
import { creatercodeTypestring, getQrcodestrings, updateqrcodescanhistoryissavedtoSTTwallet } from "../app/Api/QrCodeApi/api"
import QRCode from 'react-native-qrcode-svg';
import RNFetchBlob from 'rn-fetch-blob';
import { checkArticleProductSavingCount, checkStorage } from '../app/Api/PackagesApi/api';
import { set } from 'react-native-reanimated';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import { base64image } from '../constants/Base64Image'
import { DatePickerModal } from 'react-native-paper-dates';
const DEVICE_WIDTH = Dimensions.get(`window`).width;

const AddNew = ({ route }) => {
    const [ProductID, setProductID] = useState(route.params?.ProductId);
    // console.log("setProductIDcdfvfb=>", ProductID)
    const [OnScanProductDetail, setOnScanProductDetail] = useState(route.params?.ProductDetail);
    const [SId, setSId] = useState(route.params?.SID);
    const [Url, setURL] = useState(route.params?.ScanURL);
    const [UrlName, setUrlName] = useState(route.params?.UrlName);
    const [Content, setContent] = useState(route.params?.Content);
    const navigation = useNavigation();
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const [CItem, setCItem] = useState('');
    const [Subitem, setSubitem] = useState('');
    const [CItem1, setCItem1] = useState('');
    const [Subitem1, setSubitem1] = useState('');
    const [showMultiDate, setshowMultiDate] = useState(false);
    const [Multidates, setMultidates] = useState([]);
    const [isRefresh, SetIsRefresh] = useState(false);
    const [viewLoading, setViewLoading] = useState(false);
    const [StuffName, setStuffName] = useState(UrlName);
    const [StuffNameError, setStuffNameError] = useState('');
    const [SelectCategory, setSelectCategorye] = useState(null);
    const [Selectsubcategory, setSelectsubcategory] = useState(null);
    const [CategoryError, setCategory] = useState('');
    const [StuffRemark, setStuffRemark] = useState('');
    const [StuffRemarkError, setStuffRemarkError] = useState('');
    const [StuffPrice, setStuffPrice] = useState(0);
    const [StuffPriceError, setStuffPriceError] = useState('');
    const [toggleCheckBox, setToggleCheckBox] = useState(false);
    // const [StuffPurchaseDate, setStuffPurchaseDate] = useState(moment(new Date()).format('DD-MM-YYYY'));
    // const [AddedDate, setAddedDate] = useState(moment(new Date()).format('DD-MM-YYYY'));
    // const [StuffPurchaseDate, setStuffPurchaseDate] = useState(moment(new Date("0001-01-01 00:00:00")).format('DD-MM-YYYY'));
    // const [AddedDate, setAddedDate] = useState(moment(new Date("0001-01-01 00:00:00")).format('DD-MM-YYYY'));

    const [StuffPurchaseDate, setStuffPurchaseDate] = useState("Select date");
    const [AddedDate, setAddedDate] = useState("Select date");
    // let  myDate = new Date();
    //   myDate.setFullYear(myDate.getFullYear() + 2);
    //   console.log("97",myDate);
    // const [StuffExpiryDate, setStuffExpiryDate] = useState(moment(new Date().setFullYear(new Date().getFullYear() + 2)).format('DD-MM-YYYY'));
    // const [finalStuffPurchaseDate, setFinalStuffPurchaseDate] = useState((new Date()));
    // const [finalAddedDate, setfinalAddedDate] = useState((new Date()));
    // const [StuffExpiryDate, setStuffExpiryDate] = useState(moment(new Date("0001-01-01 00:00:00")).format('DD-MM-YYYY'));
    const [StuffExpiryDate, setStuffExpiryDate] = useState("Select date");
    const [ServerTime, setServerTime] = React.useState(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD"));
    const [finalStuffPurchaseDate, setFinalStuffPurchaseDate] = useState(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD"));
    const [finalAddedDate, setfinalAddedDate] = useState(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD"));

    const [finalStuffExpiryDate, setFinalStuffExpiryDate] = useState(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD"));
    // const [finalStuffExpiryDate, setFinalStuffExpiryDate] = useState((new Date().setFullYear(new Date().getFullYear() + 2)));
    const [StuffPurchaseDateError, setStuffPurchaseDateError] = useState('');
    const [StuffExpiryDateError, setStuffExpiryDateError] = useState('');
    const [StuffCurrencyList, setStuffCurrencyList] = useState([]);
    const [StuffCurrencyID, setStuffCurrencyID] = useState('');
    const [StuffCurrencyError, setStuffCurrencyIDError] = useState('');
    // const [StuffImage, setStuffImage] = useState([]);
    // console.log("setStuffImage=>",StuffImage)
    const [StuffImage, setStuffImage] = useState(Content?.length > 0 || UrlName?.length > 0 ? [{ "path": "https://www.dummies.com/wp-content/uploads/324172.image0.jpg", data: base64image, size: 24381 }] : []);
    const [Qrcodetypedata, setQrcodetypedata] = useState([]);
    const [StuffImage1, setStuffImage1] = useState([]);
    const [StuffFileUploadImage, setStuffFileUploadImage] = useState([]);
    const [StuffFileUploadPdf, setStuffFileUploadPdf] = useState([]);
    const [StuffImageError, setStuffImageError] = useState('');
    const [StuffFileUploadImageError, setStuffFileUploadImageError] = useState('');
    const [StuffFileUploadPdfError, setStuffFileUploadPdfError] = useState('');
    const [isFocus, setIsFocus] = useState(false);
    const [deletevisible, setdeletevisible] = React.useState(false);
    const showModal = () => setdeletevisible(true);
    const hideModal = () => setdeletevisible(false);
    const [isModalVisible, setModalVisible] = useState(false);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showDatePicker1, setShowDatePicker1] = useState(false);
    const [showDatePicker2, setShowDatePicker2] = useState(false);
    const [visible, setVisible] = useState(false);
    const [ProductDetails, setProductDetails] = useState(null)
    const [images, setImages] = useState([]);
    const [isVisible, setIsVisible] = useState(false);
    const onRequestClose = () => setIsVisible(false);
    let RNFS = require("react-native-fs");
    let svg = useRef(null)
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
    useEffect(() => {
        GetpropsRenderdata();
    });
    useEffect(() => {
        GetCurrencyList();
        OnScanProduct()
        GetQrcodestring(ProductID)
        // console.log("newDate=>",new Date())
    }, []);
    useEffect(() => {
        GetProductDetlis(ProductID);
    }, [ProductID]);
    const GoAddMyReminder = (Productid, CItem, Subitem) => {
        navigation.push('AddMyReminders', { Productid, CItem, Subitem });
    }
    const GetpropsRenderdata = () => {
        if (route.params.CItem != null && route.params.CItem != undefined && route.params.CItem != "" || route.params.Subitem != null && route.params.Subitem != undefined && route.params.Subitem != "") {
            setCItem(route.params.CItem);
            setSubitem(route.params.Subitem);
        }
        else {
            setCItem(CItem1);
            setSubitem(Subitem1);
        }
    }
    const backButtonClick = () => {
        navigation.goBack()
    }
    const onOpen = (item) => {
        if (item.slice(0, 4) === 'http') {
            Linking.openURL(item);
        }
        else {
            Linking.openURL("https://" + item)
        }
    }
    const containerStyle = {
        backgroundColor: 'white',
        marginHorizontal: 10,
        alignItems: "center",
        borderRadius: 10,
        width: mobileView ? '90%' : 400,
        alignSelf: 'center',
    };
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };
    const openDatePicker = () => {
        setShowDatePicker(true);
    };
    const openDatePicker1 = () => {
        // console.log("Praveen")
        setShowDatePicker1(true);
    };
    const openDatePicker2 = () => {
        // console.log("Praveen")
        setShowDatePicker2(true);
    };
    const onCancel = () => {
        setShowDatePicker(false);
    };
    const onCancel1 = () => {
        setShowDatePicker1(false);
    };
    const onConfirmStuffPurchase = date => {
        setShowDatePicker(false);
        setStuffPurchaseDate(moment(date).format('DD-MM-YYYY'));
        // let myDate = new Date(date);
        // myDate.setFullYear(myDate.getFullYear() + 2);
        // setStuffExpiryDate(moment(myDate).format('DD-MM-YYYY'))
        // setFinalStuffExpiryDate(myDate);
        setFinalStuffPurchaseDate(date)
    };
    const onConfirmExpiryDate = date1 => {
        setShowDatePicker1(false);
        setStuffExpiryDate(moment(date1).format('DD-MM-YYYY'));
        setServerTime(moment(new Date(date1)).utc());
        setFinalStuffExpiryDate(date1)
    };
    const onConfirmAddedDate = date2 => {
        setShowDatePicker2(false);
        setAddedDate(moment(date2).format('DD-MM-YYYY'));
        setfinalAddedDate(date2)
    };
    const onCancelMultidate = React.useCallback(() => {
        setshowMultiDate(false);
    }, [setshowMultiDate]);
    const onConfirmMultiDate = React.useCallback((params) => {
        setshowMultiDate(false);
        setMultidates(params.dates);
        console.log('[on-change-multi]', params.dates);
        console.log('[on-change-multi]', params);
    }, []);
    const GetCurrencyList = () => {
        if (user !== null && user !== "" && user !== undefined) {
            getGenericListing(user?.id, "Currency", auth0Tokeninfo?.accessToken)
                .then((res) => {
                    SetIsRefresh(false)
                    if (res.data.length > 0) {
                        let temp = [];
                        let fixed = {
                            "text": "Select currency",
                            "value": ""
                        }
                        temp.push(fixed)
                        for (let index = 0; index < res.data.length; index++) {
                            const element = res.data[index];
                            let tep = {
                                "text": element?.name,
                                "value": element?._id
                            }
                            temp.push(tep)
                        }
                        setStuffCurrencyList(temp);
                    }
                })
                .catch((err) => {
                    SetIsRefresh(false)
                    setStuffCurrencyList([]);
                })
        }
        else {
            SetIsRefresh(false)
        }
    }
    function toggle() {
        setVisible(visible => !visible);
    }
    const setDataPress = async (status, data) => {
        let tempdata = [];
        let StuffImageTemp = [...StuffImage];
        if (status != 'error') {
            if (StuffImageTemp.length > 0) {
                setStuffImageError('')
                for (let index = 0; index < StuffImageTemp.length; index++) {
                    tempdata.push(StuffImageTemp[index]);
                }
            }
            if (data.length > 0) {
                setStuffImageError('')
                for (let index = 0; index < data.length; index++) {
                    tempdata.push(data[index]);
                }
            }

        } else {
            if (data.message != 'User cancelled image selection') {
                setVisible(false);
            }
        }
        setStuffImage(tempdata);
        setVisible(false);
    };
    const takePhotoFromCamera = () => {
        console.log('hello');
        ImagePicker.openCamera({
            compressImageMaxWidth: 300,
            compressImageMaxHeight: 300,
            cropping: true,
            multiple: true,
            compressImageQuality: 0.7,
            includeBase64: true,
        }).then(image => {
            // console.log('hello333', image);
            let temp = [];
            temp.push(image);
            setDataPress('image', temp);
        }).catch(error => {
            setDataPress('error', error);
        });
    };
    const choosePhotoFromLibrary = () => {
        ImagePicker.openPicker({
            multiple: true,
            compressImageQuality: 0.7,
            mediaType: 'photo',
            includeBase64: true,
        }).then(async images => {
            const result = [];
            setDataPress('image', images);
        }).catch(error => {
            console.log("error:-", error)
        });
    };
    const setDataPressFileUploadImage = async (status, data) => {
        let TempData = []
        let StuffFileUploadImageTemp = [...StuffFileUploadImage];
        if (status != 'error') {
            if (StuffFileUploadImageTemp.length > 0) {
                setStuffImageError('')
                for (let index = 0; index < StuffFileUploadImageTemp.length; index++) {
                    TempData.push(StuffFileUploadImageTemp[index]);
                }
            }
            if (data.length > 0) {
                setStuffImageError('')
                for (let index = 0; index < data.length; index++) {
                    TempData.push(data[index]);
                }
            }
        }
        setStuffFileUploadImage(TempData);
    };
    const takePhotoFromCameraUpload = () => {
        ImagePicker.openCamera({
            compressImageMaxWidth: 300,
            compressImageMaxHeight: 300,
            cropping: true,
            compressImageQuality: 0.7,
            multiple: true,
            includeBase64: true,
        }).then(image => {
            let temp = [];
            temp.push(image);
            setDataPressFileUploadImage('image', temp);

        }).catch(error => {
            setDataPressFileUploadImage('error', error);
        });

    }
    const choosePdfFileFromLibrary = async () => {
        try {
            const file = await DocumentPicker.pickMultiple({
                type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
                copyTo: 'documentDirectory',
                allowMultiSelection: true
            });
            if (file.length > 0) {
                let StuffFileTemp = [];
                for (let index = 0; index < file.length; index++) {
                    const element = file[index];
                    console.log("Element===>", element)
                    const bitvalue = await RNFS.readFile(element.uri, "base64");
                    let dataModel = {
                        type: element.type,
                        data: bitvalue,
                        uri: element.uri,
                        path: element.fileCopyUri,
                        size: element.size
                    };
                    StuffFileTemp.push(dataModel);
                }
                setDataPressFileUploadImage("image", StuffFileTemp);
            }

        } catch (error) {
            if (DocumentPicker.isCancel(error)) {
            } else {
            }
        }
    };
    const OnchangStuffName = (e) => {
        setStuffName(e);
        setStuffNameError('')
    }
    const OnchangStuffPrice = (e) => {
        console.log("e=395", e)
        if (e) {
            setStuffPrice(e);
        }
        else {
            setStuffPrice(0)
        }
        setStuffPriceError('')
    }
    const onchangeStuffRemark = (e) => {
        setStuffRemark(e);
        setStuffRemarkError('')
    }
    const fileUploadLablePost = (LabelIDObj) => {
        let retval = true;
        if (retval === true) {
            let temp = []
            let temp1 = []
            if (StuffImage.length > 0) {
                StuffImage?.forEach((item, i) => {
                    console.log("byteStoragesdfsafg=====>", item?.size)
                    if (item.data !== null && item.data !== undefined && item.data !== "") {
                        let tep = {
                            'path': item.path,
                            'sourceURL': item.path,
                            'data': item.data,
                            'size': item.size
                        }
                        // console.log("fileUpload te===>",tep)
                        temp.push(tep)
                    }
                    else {
                        if (ProductID !== null && ProductID !== undefined && ProductID !== "") {
                        }
                        else {
                            temp1.push(item.fileName)
                        }
                    }
                })
                let UploadModel = {
                    'TargetID': LabelIDObj,
                    'TargerType': 'articleimage',
                    'FileList': temp,
                    'FilePathList': temp1
                }
                let jsonStrigyfimodel = JSON.stringify(UploadModel)
                // console.log("fileUpload te===>jsonStrigyfimodel",jsonStrigyfimodel)
                uploadFiles(jsonStrigyfimodel, user?.id, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        if (res?.data.responseType === 'Success') {
                            setProductID(LabelIDObj)
                        }
                        else if (res?.data.responseType === 'Storage Error') {
                            alert(res?.data.message)
                        }
                    })
                    .catch((err) => {
                        console.log("fileUploadError===>", err)
                    })
            }
        }
    }
    const cleremodel = () => {
        setStuffName("")
        setStuffPrice("")
        setCItem(null)
        setSubitem(null)
        setStuffCurrencyID("")
        setStuffRemark('')
        setStuffImage('')
        setCategory('')
        setSelectsubcategory([])
        setStuffFileUploadImage([])
        setStuffFileUploadPdf('')
        setStuffPurchaseDate(new (Date))
        setStuffExpiryDate(new (Date))
    }
    const UpdateQrCodeScanHistoryIsSavedToSTTWallet = () => {
        if (user !== null && user !== "" && user !== undefined) {
            if (SId !== null && SId !== undefined && SId !== "") {
                setViewLoading(true);
                updateqrcodescanhistoryissavedtoSTTwallet(user?.id, SId, true, auth0Tokeninfo?.accessToken,)
                    .then((res) => {
                        // console.log("ScanHistory=>", res.data)
                        setViewLoading(false)
                    })
                    .catch((err) => {
                        setViewLoading(false);
                        SetIsRefresh(false)
                        console.log("ScanHistory errro=>", err)
                    })
            }
            else {
                setViewLoading(false)
            }
        }
    }
    const QrCodeGenerate = (PID) => {
        // let url = baseURL + 'PersonalQrCodedetails?mapId=' + PID;
        let url = frontURL + 'productdetails?mapId=' + PID + '&render=details&maptarget=article';
        // console.log("qrcose string url = ", url)
        let Qrcodestring = {
            UserCompanyID: user?.id,
            TargetType: "ArticleQrCode",
            TargetID: PID,
            CodeString: url,
            IsDeleted: false,
        }
        creatercodeTypestring(Qrcodestring, user?.id, auth0Tokeninfo?.accessToken)
            .then((res) => {
                // console.log("stuff=>412", res.data)
                if (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "") {
                    GetQrcodestring(PID)
                    // setProductID(PID)
                }
            })
            .catch((err) => {
                if (err?.data?.status === 404) {

                }
                setViewLoading(false)
                // console.log(err.data)
            })

    }
    const GetQrcodestring = (PID) => {
        if (user !== null && user !== "" && user !== undefined) {
            if (PID !== null && PID !== undefined && PID !== "") {
                getQrcodestrings(user?.id, PID, auth0Tokeninfo?.accessToken,)
                    .then((res) => {
                        setProductID(PID)
                        setQrcodetypedata(res.data)
                    })
                    .catch((err) => {
                        SetIsRefresh(false)
                        console.log("My Stuff=>", err)
                    })
            }
        }
    }
    const Submit = () => {
        console.log("Url====>fds", Url)
        let retval = true;
        // if (StuffImage.length <= 0) {
        //     setStuffImageError('Please Select Image')
        //     retval = false;
        // }
        if (StuffName === null || StuffName === undefined || StuffName === "") {
            setStuffNameError('Please Enter Your Name')
            retval = false;
        }
        // if (StuffCurrencyID === null || StuffCurrencyID === undefined || StuffCurrencyID === "") {
        //     setStuffCurrencyIDError('Please Select Currency')
        //     retval = false;
        // }
        // if (StuffPrice === null || StuffPrice === undefined || StuffPrice === '') {
        //     setStuffPriceError('Please Enter Price')
        //     retval = false;
        // }
        if (finalStuffExpiryDate !== "0001-01-01 00:00:00") {
            if (WarentyExpairyID === null || WarentyExpairyID === undefined || WarentyExpairyID === "") {
                setWarentyExpairyIDError('Please select warrenty expairy type')
                retval = false;
            }
        }
        else {
            setWarentyExpairyID("")
        }
        if (WarentyExpairyID === "custom") {
            if (Multidates?.length <= 0) {
                setWarentyExpairyIDError('Please select atleast one custom date')
                retval = false;
            }
        }
        if (retval === true) {
            if (user !== null && user !== "" && user !== undefined) {
                setViewLoading(true)
                checkArticleProductSavingCount(user?.id, auth0Tokeninfo?.accessToken)
                    .then((PackageResponce) => {
                        console.log("PackageResponce", PackageResponce?.data)
                        if (PackageResponce?.data === true) {
                            var Articlemodel = {
                                "UserCompanyID": user?.id,
                                "ArticleName": StuffName,
                                "CategoryID": CItem?._id,
                                "SubCategoryID": Subitem?._id,
                                "CurrencyID": StuffCurrencyID,
                                "RegularPrice": parseFloat(StuffPrice).toFixed(2),
                                "SellPrice": parseFloat(StuffPrice).toFixed(2),
                                "IsProduct": true,
                                "IsCustomerWallet": true,
                                "Remarks": StuffRemark,
                                "purchaseDate": finalStuffPurchaseDate,
                                "warrantyExpiryDate": new Date(finalStuffExpiryDate),
                                "qrCodeContent": Content,
                                "oldScanURL": Url,
                                "addedDate": finalAddedDate,
                                "isArticleImageDisplay": true,
                                "isNameAndCatDisplay": true,
                                "isPriceDisplay": true,
                                "isArticleChatDisplay": false,
                                "isRelatedProductDisplay": false,
                                "WarrantyExpiryType": WarentyExpairyID,
                                "WarrantyExpiryDateList": Multidates,
                                "ArticleServerDateTime": ServerTime,
                                "IsNotificationFire": toggleCheckBox
                                // "isArticleSegmentDisplay": true,
                                // "isArticleSegmentImageDisplay": true,
                                // "isArticleSegmentDescriptionDisplay": true,
                                // "isArticleSegmentVideoDisplay": true,
                                // "isArticleSegmentWebLinkDisplay": true,
                                // "isArticleSegmentDocumentDisplay": true,
                                // "isPublished": true,
                            }
                            console.log("Articlemodel=>", Articlemodel)
                            articleProductcreate(Articlemodel, user?.id, auth0Tokeninfo?.accessToken)
                                .then((res) => {
                                    setViewLoading(true)
                                    if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
                                        if (SId !== null && SId !== undefined && SId !== "") {
                                            UpdateQrCodeScanHistoryIsSavedToSTTWallet()
                                        }
                                        fileUploadLablePost(res.data?._id);
                                        CreateSegmentList(res.data?._id)
                                        QrCodeGenerate(res.data?._id)
                                        setViewLoading(false)
                                    }
                                    else {
                                        setViewLoading(false);
                                    }
                                })
                                .catch((err) => {
                                    setViewLoading(false);
                                    console.log("PraveenError=>", err)
                                })
                        }
                        else {
                            setViewLoading(false)
                            alert("Please Upgrate your Package")
                        }
                    })
                    .catch((err) => {
                        SetIsRefresh(false)
                        console.log("My Stuff=>", err)
                    })
            }
        }
        else {
            setViewLoading(false)
        }

    }
    const RemoveStuffImage = (i) => {
        let stuffImageList = [...StuffImage];
        if (stuffImageList.length > 0 && i > -1) {
            deleteUploadedFile()
            stuffImageList.splice(i, 1);
            setStuffImage(stuffImageList);
            setStuffImage1(stuffImageList);
        }
    }
    const DeleteStuffImage = (itemobj, i) => {
        if (itemobj.filePath !== null && itemobj.filePath !== undefined && itemobj.filePath !== "" && itemobj?._id !== null && itemobj?._id !== undefined && itemobj?._id !== "") {
            setViewLoading(false);
            if (user !== null && user !== "" && user !== undefined) {
                deleteUploadedFile(user?.id, itemobj?._id, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        setViewLoading(false);
                        if (res.data.responseType === "Success") {
                            RemoveStuffImage(i)
                        }
                    })
            }
        }
        else {
            RemoveStuffImage(i)
        }
    }
    const RemoveFileUplodImage = (i) => {
        let StuffFileUploadImageList = [...StuffFileUploadImage];
        if (StuffFileUploadImageList.length > 0 && i > -1) {
            StuffFileUploadImageList.splice(i, 1);
            setStuffFileUploadImage(StuffFileUploadImageList)
        }
    }
    const DeleteFileUplodImage = (itemobj, i) => {
        if (itemobj.filePath !== null && itemobj.filePath !== undefined && itemobj.filePath !== "") {
            setViewLoading(false);
            if (user !== null && user !== "" && user !== undefined) {
                deleteUploadedFile(user?.id, itemobj?._id, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        setViewLoading(false);
                        if (res.data.responseType === "Success") {
                            RemoveFileUplodImage(i)
                        }
                    })
            }
        }
        else {
            RemoveFileUplodImage(i)
        }
    }
    const GetProductDetlis = (ProductIDObj) => {
        if (ProductIDObj !== null && ProductIDObj !== "" && ProductIDObj !== undefined) {
            setViewLoading(true);
            if (user !== null && user !== "" && user !== undefined) {
                setViewLoading(true);
                getMystuffByID(user?.id, ProductIDObj, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        console.log("res.data", res?.data)
                        setProductDetails(res.data)
                        setStuffName(res.data?.articleName)
                        setCItem1(res.data?.categorydetail)
                        setSubitem1(res.data?.subCategoryDetail)
                        setStuffImage(res.data?.articleImage)
                        setStuffRemark(res.data?.remarks)
                        setStuffFileUploadImage(res.data?.aarticleProductSegment[0].articleDocumentList)
                        setStuffCurrencyID(res.data?.currencyDetail._id)
                        console.log("price", parseFloat(res.data?.regularPrice).toFixed(2))
                        // setStuffPrice(res.data?.regularPrice.toString())
                        setStuffPrice(parseFloat(res.data?.regularPrice).toFixed(2))
                        setStuffPurchaseDate(moment(res.data?.purchaseDate).format("DD-MM-YYYY"))
                        setStuffExpiryDate(moment(res.data?.warrantyExpiryDate).format("DD-MM-YYYY"))
                        setFinalStuffPurchaseDate(moment(res.data?.purchaseDate).format("YYYY-MM-DD"))
                        setServerTime(moment(new Date(res.data?.warrantyExpiryDate)).utc());
                        setFinalStuffExpiryDate(moment(res.data?.warrantyExpiryDate).format("YYYY-MM-DD"))
                        setfinalAddedDate(moment(res.data?.addedDate).format("YYYY-MM-DD"))
                        setAddedDate(moment(res.data?.addedDate).format("DD-MM-YYYY"))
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
                        SetIsRefresh(false)
                        setViewLoading(false);
                    })
                    .catch((err) => {
                        setViewLoading(false);
                        SetIsRefresh(false)
                    })
            }
            else {
                setViewLoading(false);
                SetIsRefresh(false)
            }
        }
    }
    const Update = (ProductObj) => {
        if (ProductObj != null && ProductObj != "" && ProductObj != "undefined")
            setViewLoading(true)
        let retval = true
        // if (StuffImage.length <= 0) {
        //     setStuffImageError('Please Select Image')
        //     retval = false;
        // }
        if (StuffName === null || StuffName === undefined || StuffName === "") {
            setStuffNameError('Please Enter Your Name')
            retval = false;
        }
        if (finalStuffExpiryDate !== "0001-01-01") {
            if (WarentyExpairyID === null || WarentyExpairyID === undefined || WarentyExpairyID === "") {
                setWarentyExpairyIDError('Please select warrenty expairy type')
                retval = false;
            }
        }
        else {
            setWarentyExpairyID("")
        }
        if (WarentyExpairyID === "custom") {
            if (Multidates?.length <= 0) {
                setWarentyExpairyIDError('Please select atleast one custom date')
                retval = false;
            }
        }
        if (retval) {
            if (user !== null && user !== "" && user !== undefined) {
                var Articlemodel = {
                    '_id': ProductObj,
                    "userCompanyID": user?.id,
                    "articleName": StuffName,
                    "categoryID": CItem?._id,
                    "subCategoryID": Subitem?._id,
                    "currencyID": StuffCurrencyID,
                    "regularPrice": parseFloat(StuffPrice).toFixed(2),
                    "sellPrice": parseFloat(StuffPrice).toFixed(2),
                    "isProduct": true,
                    "isCustomerWallet": true,
                    "remarks": StuffRemark,
                    "purchaseDate": finalStuffPurchaseDate,
                    "warrantyExpiryDate": new Date(finalStuffExpiryDate),
                    "isAlarmSet": ProductDetails.isAlarmSet,
                    "qrCodeContent": Content,
                    "oldScanURL": Url,
                    "addedDate": finalAddedDate,
                    "isArticleImageDisplay": true,
                    "isArticleChatDisplay": false,
                    "isNameAndCatDisplay": true,
                    "isPriceDisplay": true,
                    "isRelatedProductDisplay": false,
                    "WarrantyExpiryType": WarentyExpairyID,
                    "WarrantyExpiryDateList": Multidates,
                    "ArticleServerDateTime": ServerTime,
                    "IsNotificationFire": toggleCheckBox
                    // "isArticleChatDisplay": true,
                    // "isArticleDescriptionDisplay": true,
                    // "isArticleDistanceDisplay": true,
                    // "isArticleDocumentDisplay": true,
                    // "isArticleImageDisplay": true,
                    // "isArticleTypeDisplay": true,
                    // "isArticleVideoDisplay": true,
                    // "isArticleWebLinkDisplay": true,
                    // "isCertificateDisplay": true,
                    // "isCustomerWallet": true,
                    // "isDeleted": false,
                    // "isEnableMadeIndisplay": true,
                    // 'isLabelDisplay': true,

                    // "isProduct": true,
                    // "isPublished": true,
                    // "isRelatedProductDisplay": false,
                    // "isArticleChatDisplay": false,
                    // "isSKUDisplay": true,
                    // "isShortDescriptionDisplay": true,
                    // "isSizeTabelDisplay": true,
                    // "isTravelDistanceEnable": true,
                }

                updateMyStuff(user?.id, Articlemodel, ProductObj, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
                            fileUploadLablePost(res.data?._id)
                            GetAllArticleSegmentList(res.data?._id);
                            setViewLoading(false)
                            //    navigation.push('MyStuff');
                            backButtonClick();
                            cleremodel();
                        }
                        else {
                            setViewLoading(false);
                        }

                    })
                    .catch((err) => {
                    })
            }
        }
    }
    const OnScanProduct = () => {
        if (OnScanProductDetail !== null && OnScanProductDetail !== undefined && OnScanProductDetail !== "") {
            console.log("OnScanProductDetail=>", OnScanProductDetail)
            setStuffName(OnScanProductDetail?.articleName)
            // setCItem1(OnScanProductDetail?.categorydetail)
            // setSubitem1(OnScanProductDetail?.subCategoryDetail)
            setStuffImage(OnScanProductDetail?.articleImage)
            setStuffRemark(OnScanProductDetail?.remarks)
            // setStuffCurrencyID(OnScanProductDetail?.currencyDetail._id)
            // setStuffPrice(OnScanProductDetail?.regularPrice.toString())
            // setStuffPurchaseDate(moment(OnScanProductDetail?.purchaseDate).format("DD-MM-YYYY"))
            // setStuffExpiryDate(moment(OnScanProductDetail?.warrantyExpiryDate).format("DD-MM-YYYY"))
            // setFinalStuffPurchaseDate(OnScanProductDetail?.purchaseDate)
            console.log("OnScanProductDetail?.warrantyExpiryDate", OnScanProductDetail?.remarks)
            // setFinalStuffExpiryDate(OnScanProductDetail?.warrantyExpiryDate)
        }
    }
    const CreateSegmentList = (ArticleproductId) => {
        // console.log('ArticleproductId', ArticleproductId)
        let retval = true;
        if (ArticleproductId === null || ArticleproductId === undefined || ArticleproductId === "") {
            retval = false;
        }
        if (retval === true) {
            if (user !== null && user !== undefined && user !== "") {
                let ArticleSegment = ['Product Detail', 'Material', 'Sustainability']
                createSegmentList(ArticleSegment, user?.id, ArticleproductId, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        // console.log('SegmentList', res.data)
                        if (StuffFileUploadPdf.length > 0 || StuffFileUploadImage.length > 0)
                            GetAllArticleSegmentList(ArticleproductId);
                    })
            }
        }
    }
    const GetAllArticleSegmentList = (ProductObj) => {
        if (ProductObj === null || ProductObj === undefined || ProductObj === "") {
            setViewLoading(true);
        }
        if (user !== null && user !== "" && user !== undefined) {
            getAllArticleSegmentList(user?.id, ProductObj, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    if (res.data.length > 0) {
                        var first = res.data[0];
                        if (first != null && first !== undefined) {
                            SegmentDocumentUpload(first._id);
                        }
                    }
                })
        }
    }
    const SegmentDocumentUpload = (LabelIDObj) => {
        let retval = true;
        if (StuffFileUploadImage.length === 0) {
            retval = false;
        }
        if (retval === true) {
            let temp = []
            let temp1 = []
            if (StuffFileUploadImage.length > 0) {
                StuffFileUploadImage?.forEach((item, i) => {
                    console.log("")
                    if (item.data !== null && item?.data !== undefined && item.data !== "") {
                        let tep = {
                            'path': item.path,
                            'sourceURL': item.path,
                            'data': item.data,
                            'size': item?.size

                        }
                        temp.push(tep)
                    }
                    else {
                        if (ProductID !== null && ProductID !== undefined && ProductID !== "") {
                        }
                        else {
                            temp1.push(item.fileName)
                        }
                    }
                })
                let UploadModel = {
                    'TargetID': LabelIDObj,
                    'TargerType': 'ArticleSegmentDocument',
                    'FileList': temp,
                    'FilePathList': temp1
                }
                let jsonStrigyfimodel = JSON.stringify(UploadModel)
                uploadFiles(jsonStrigyfimodel, user?.id, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        if (res?.data.responseType === 'Success') {
                        }
                        else if (res?.data.responseType === 'Storage Error') {
                            alert(res?.data.message)
                        }
                    })
                    .catch(() => {

                    })
            }
        }
    }
    const OpenFullImage = (img) => {
        let Images = []
        if (img !== null) {
            for (let index = 0; index < img.length; index++) {
                const element = img[index];
                let Image = ""
                if (element.filePath !== null && element.filePath !== undefined && element.filePath !== "") {
                    Image = { uri: config.contentUrl.concat("", element.filePath) }
                }
                else {
                    Image = { uri: Platform.OS === 'ios' ? element.sourceURL : element.path }
                }

                Images.push(Image)
            }
        }
        // setImageIndex(index);
        setImages(Images);
        setIsVisible(true);
    }
    const onShareUrl = async (Url) => {
        // console.log("onshere", Url)
        try {
            const result = await Share.share({
                message: Url,
            });
            // console.log(result)
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    // console.log(250)
                    // shared with activity type of result.activityType
                } else {
                    // shared
                    // console.log(254)
                }
            } else if (result.action === Share.dismissedAction) {
                // dismissed
                // console.log(258)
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
            const file_path = PictureDir + `/URL${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
            svg.toDataURL((data) => {
                // console.log("data ", data)
                fs.createFile(file_path, data, 'base64')
                    .then((rep) => {
                        // console.log("rep", rep)
                        // let savestring = 'QRCode saved to ' + rep ;
                        // CameraRoll.save(file_path, 'photo')
                        // ToastAndroid.show("QRCode saved", ToastAndroid.LONG);
                        "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG);
                        // alert(JSON.stringify(rep));
                    })
                    .catch((error) => {
                        // console.log("error-303", JSON.stringify(error))
                        alert(JSON.stringify(error));
                    });
            });

        } catch (error) {
            // console.log("error=", error)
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
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <KeyboardAwareScrollView
                keyboardShouldPersistTaps={'handled'}
                contentContainerStyle={{ paddingBottom: getBottomSpace() }}>
                <View style={styles.profileContainer}></View>
                <Loader visible={viewLoading} />
                <ScrollView>
                    <View>
                        <View style={styles.header}>
                            <Ripple
                                style={styles.backarrow}
                                onPress={backButtonClick}>
                                <AntDesign name="arrowleft" size={21} color={Color.black} />
                            </Ripple>
                            <View style={styles.icontext}>
                                {Content?.length > 0 || UrlName?.length > 0 ?
                                    ProductID !== null && ProductID !== undefined && ProductID !== '' ?
                                        <Text style={styles.headertext}>Update Qr Code</Text>
                                        : <Text style={styles.headertext}>Save Qr Code</Text>
                                    :
                                    ProductID !== null && ProductID !== undefined && ProductID !== '' ?
                                        <Text style={styles.headertext}>Update to My Wallet</Text>
                                        : <Text style={styles.headertext}>Save to My Wallet</Text>
                                }
                            </View>
                            <View style={styles.searchicons}>
                                <TouchableOpacity></TouchableOpacity>
                            </View>
                        </View>
                        <View>

                            <View style={styles.subcontainer}>
                                <View style={styles.addimagecontainer}>
                                    <Ripple
                                        rippleContainerBorderRadius={100}
                                        onPress={toggle}
                                        style={styles.ripplecamera}>
                                        <AntDesign name="camera" size={23} color={Color.black} />
                                    </Ripple>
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
                                            StuffImage.length > 0 ?
                                                StuffImage.map((item, i) => {
                                                    // console.log("PraveenItem=>",item)
                                                    return <View style={styles.slide1} key={i}>
                                                        {ProductID !== null && ProductID !== undefined && ProductID !== "" ?
                                                            <Ripple rippleContainerBorderRadius={100} style={styles.imgdeletebtn} onPress={() => {
                                                                DeleteStuffImage(item, i)
                                                            }}>
                                                                <AntDesign name="closecircle" size={23} color={Color.red} />
                                                            </Ripple>
                                                            : <Ripple rippleContainerBorderRadius={100} style={styles.imgdeletebtn} onPress={() => {
                                                                RemoveStuffImage(i)
                                                            }}>
                                                                <AntDesign name="closecircle" size={23} color={Color.red} />
                                                            </Ripple>}
                                                        <TouchableOpacity onPress={() => { OpenFullImage(StuffImage) }}>
                                                            {item.filePath !== null && item.filePath !== undefined && item.filePath !== "" ?
                                                                <Image
                                                                    resizeMode='contain'
                                                                    source={{ uri: config.contentUrl.concat("", item.filePath) }}
                                                                    style={styles.dealImage}
                                                                />
                                                                : <Image
                                                                    resizeMode='contain'
                                                                    source={{ uri: Platform.OS === 'ios' ? item.sourceURL ? item.sourceURL : item.path : item.path }}
                                                                    style={styles.dealImage}
                                                                />
                                                            }
                                                        </TouchableOpacity>
                                                        <ImageView
                                                            images={images}
                                                            imageIndex={0}
                                                            presentationStyle="overFullScreen"
                                                            visible={isVisible}
                                                            onRequestClose={onRequestClose}
                                                        />
                                                        {/* <Image
                                                            source={{ uri: Platform.OS === 'ios' ? item.sourceURL : item.path }}
                                                            style={styles.dealImage}
                                                        /> */}
                                                    </View>
                                                })
                                                : <>
                                                    <Image
                                                        resizeMode='contain'
                                                        source={require("../assets/Images/noproduct.jpg")}
                                                        style={styles.dealImage}
                                                    />
                                                    {/* <Text style={styles.addimgtext}>Add Image</Text> */}
                                                </>
                                        }
                                    </Swiper>
                                </View>
                            </View>
                            {StuffImageError.length > 0 && <Text style={styles.errorText}>{StuffImageError}</Text>}
                            <View style={styles.maincontentcontainer}>
                                <View style={styles.inputrow}>
                                    <View style={styles.ColInput}>
                                        <Text style={styles.labelInput}>Name</Text>
                                        <View style={styles.center}>
                                            {/* <View style={styles.rowtextinput}> */}
                                            <TextInput
                                                value={StuffName}
                                                onChangeText={(e) => { OnchangStuffName(e) }}
                                                placeholder={Content?.length > 0 || UrlName?.length > 0 ? "Enter QR Code Name" : "Enter Product Name"}
                                                style={styles.categorytextbox1}
                                                maxLength={30}
                                            />
                                            {/* {ProductID !== null && ProductID !== undefined && ProductID !== '' ?
                                        <View style={styles.rowtextinput}>
                                            <TextInput
                                                value={StuffName}
                                                onChangeText={(e) => { OnchangStuffName(e) }}
                                                placeholder="Plus YeFllow Printed Shirt"
                                                style={styles.categorytextbox}
                                                maxLength={30}
                                            />
                                            <TouchableOpacity style={styles.qrcodeIcon}
                                                onPress={() => {
                                                    showModal();
                                                }}
                                            >
                                                <Image
                                                    source={require('../assets/Images/qr.png')}
                                                    style={styles.qrimage}
                                                />
                                            </TouchableOpacity>
                                        </View>
                                        :
                                        <TextInput
                                            value={StuffName}
                                            onChangeText={(e) => { OnchangStuffName(e) }}
                                            placeholder="Plus Yellow Printed Shirt"
                                            style={styles.categorytextbox1}
                                            maxLength={30}
                                        />
                                    } */}

                                            {/* </View> */}
                                        </View>
                                        <View style={StuffNameError.length > 0 ? { flexDirection: 'row', justifyContent: 'space-between' } : <></>}>
                                            {StuffNameError.length > 0 && <Text style={styles.errorText}>{StuffNameError}</Text>}
                                            <Text style={{ ...numberoftext, right: 10 }}>{StuffName?.length ? StuffName?.length : 0}/30</Text>
                                        </View>
                                    </View>

                                    <View style={{ paddingHorizontal: mobileView ? 0 : 10, }}></View>
                                    <View style={styles.ColInput}>
                                        <Text style={styles.labelInput}>Category</Text>
                                        <View style={styles.center}>
                                            <View style={styles.rowtextinput}>
                                                {
                                                    (CItem != null && CItem != undefined && CItem != "") ?
                                                        <TextInput
                                                            editable={false}
                                                            value={CItem?.name + "/" + Subitem?.name}
                                                            placeholder="Select Category"
                                                            style={styles.categorytextbox}
                                                        />
                                                        : <TextInput
                                                            editable={false}
                                                            placeholder="Select Category"
                                                            style={styles.categorytextbox}
                                                        />
                                                }
                                                <TouchableOpacity style={styles.categoryIcon}
                                                    onPress={() => {
                                                        navigation.push('MyStuffcategory', { "pageName": "AddNew" });
                                                    }}
                                                >
                                                    <AntDesign name="copy1" size={20} color="white" />
                                                </TouchableOpacity>
                                            </View>
                                            {/* </>} */}
                                        </View>
                                    </View>
                                </View>
                                {Content?.length > 0 || UrlName?.length > 0 ?
                                    <View style={styles.ColInput}>
                                        <Text style={styles.labelInput}>QR code content</Text>
                                        <View style={styles.textArea}>
                                            <TextInput
                                                multiline={true}
                                                numberOfLines={3}
                                                value={Content}
                                                editable={false}
                                                placeholder="Enter QR code content"
                                                style={[styles.iosheight, { textAlignVertical: 'top' }]}
                                            />
                                        </View>
                                    </View>
                                    : <></>}
                                <View style={styles.ColInput}>
                                    <Text style={styles.labelInput}>Remark</Text>

                                    <View style={styles.textArea}>
                                        <TextInput
                                            multiline={true}
                                            numberOfLines={4}
                                            value={StuffRemark}
                                            onChangeText={(e) => { onchangeStuffRemark(e) }}
                                            style={[styles.iosheight, { textAlignVertical: 'top' }]}
                                            underlineColorAndroid="transparent"
                                            placeholder="Enter Text Here..."
                                            placeholderTextColor="grey"
                                            maxLength={600}
                                        />
                                        <Text style={{ ...numberoftext }}>{StuffRemark.length}/600</Text>
                                    </View>
                                </View>
                                {Content?.length > 0 || UrlName?.length > 0 ?
                                    <View style={styles.ColInput}>
                                        <Text style={styles.labelInput}>Added Date</Text>
                                        <Pressable onPress={openDatePicker2}>
                                            <View style={styles.center}>
                                                <View style={styles.Textbox1}>
                                                    <TextInput editable={false} value={AddedDate} />
                                                    <View style={{ flexDirection: 'row' }}>
                                                        {AddedDate !== 'Select date' ?
                                                            <Ripple
                                                                rippleColor={Color.gray}
                                                                rippleSize={200}
                                                                rippleContainerBorderRadius={50}
                                                                style={styles.cancelButton}
                                                                onPress={() => { setfinalAddedDate(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD")), setAddedDate('Select date') }}
                                                            >
                                                                <AntDesign name="close" size={15} color={Color.red} />
                                                            </Ripple>
                                                            : <></>}
                                                        <Ripple
                                                            rippleColor={Color.gray}
                                                            rippleSize={200}
                                                            style={styles.calendarbtn}
                                                            rippleContainerBorderRadius={50}
                                                            onPress={openDatePicker2}>
                                                            <AntDesign name="calendar" size={19} color={Color.white} />
                                                        </Ripple>
                                                    </View>
                                                </View>
                                            </View>
                                        </Pressable>
                                        <DateTimePickerModal
                                            date={finalAddedDate === "0001-01-01" ? new Date() : new Date(finalAddedDate)}
                                            isVisible={showDatePicker2}
                                            // maximumDate={new Date()}
                                            mode="date"
                                            onCancel={onCancel}
                                            // format="DD-MM-YYYY"
                                            onConfirm={onConfirmAddedDate}
                                        />
                                    </View>
                                    :
                                    <View style={styles.ColInput}>
                                        <Text style={styles.labelInput}>Price and Warranty</Text>
                                        <List.Accordion
                                            style={styles.Textbox}
                                            titleStyle={styles.MainTitle}
                                            title="Price and Warranty"
                                        >
                                            <View style={styles.listextboxcontainer}>
                                                <View style={styles.textboxrow}>
                                                    <View style={styles.listtextboxcontainer}>
                                                        <TextInput
                                                            placeholder="Enter Price"
                                                            style={styles.listtextbox}
                                                            value={StuffPrice}
                                                            onChangeText={(e) => { OnchangStuffPrice(e) }}
                                                            keyboardType='numeric'

                                                        />
                                                    </View>
                                                    <View style={styles.listtextboxcontainer}>
                                                        <Dropdown
                                                            containerStyle={{
                                                                ...Shadow,
                                                                overflow: 'hidden',
                                                                borderRadius: 10,
                                                            }}
                                                            style={styles.dropdowntextbox}
                                                            placeholderStyle={styles.placeholderStyle}
                                                            selectedTextStyle={styles.selectedTextStyle}
                                                            itemTextStyle={styles.itemTextStyle}
                                                            iconStyle={styles.iconStyle}
                                                            data={StuffCurrencyList}
                                                            search={false}
                                                            maxHeight={170}
                                                            labelField="text"
                                                            valueField="value"
                                                            placeholder={!isFocus ? 'Select item' : '...'}
                                                            searchPlaceholder="Search..."
                                                            value={StuffCurrencyID}
                                                            onFocus={() => setIsFocus(true)}
                                                            onBlur={() => setIsFocus(false)}
                                                            onChange={item => {
                                                                console.log("valueitem=>", item)
                                                                setStuffCurrencyIDError('')
                                                                setStuffCurrencyID(item.value);
                                                                setIsFocus(false);
                                                            }}
                                                        />
                                                    </View>
                                                </View>
                                                {StuffPriceError.length > 0 && <Text style={styles.errorText}>{StuffPriceError}</Text>}
                                                {StuffCurrencyError.length > 0 && <Text style={styles.errorText}>{StuffCurrencyError}</Text>}
                                                <View style={styles.textboxrow}>
                                                    <View style={styles.listtextboxcontainer}>
                                                        <Text style={styles.textboxlabel}>Purchase Date</Text>
                                                        <Pressable onPress={openDatePicker}>
                                                            <View style={styles.listtextbox}>
                                                                <TextInput editable={false} value={StuffPurchaseDate} />
                                                                <View style={{ flexDirection: 'row' }}>
                                                                    {StuffPurchaseDate !== 'Select date' ?
                                                                        <Ripple
                                                                            rippleColor={Color.gray}
                                                                            rippleSize={200}
                                                                            rippleContainerBorderRadius={50}
                                                                            style={styles.cancelButton}
                                                                            onPress={() => { setFinalStuffPurchaseDate(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD")), setStuffPurchaseDate('Select date') }}
                                                                        >
                                                                            <AntDesign name="close" size={15} color={Color.red} />
                                                                        </Ripple>
                                                                        : <></>}
                                                                    <Ripple
                                                                        rippleColor={Color.gray}
                                                                        rippleSize={200}
                                                                        style={styles.calendarbtn}
                                                                        rippleContainerBorderRadius={50}
                                                                        onPress={openDatePicker}>
                                                                        <AntDesign name="calendar" size={15} color={Color.white} />
                                                                    </Ripple>
                                                                </View>
                                                            </View>
                                                        </Pressable>
                                                        <DateTimePickerModal
                                                            date={finalStuffPurchaseDate === "0001-01-01" ? new Date() : new Date(finalStuffPurchaseDate)}
                                                            isVisible={showDatePicker}
                                                            mode="date"
                                                            onCancel={onCancel}
                                                            onConfirm={onConfirmStuffPurchase}
                                                        />
                                                    </View>
                                                    <View style={styles.listtextboxcontainer}>
                                                        <Text style={styles.textboxlabel}>Warranty Expiry</Text>
                                                        <Pressable onPress={openDatePicker1}>
                                                            <View style={styles.listtextbox}>
                                                                <TextInput editable={false} value={StuffExpiryDate} />
                                                                <View style={{ flexDirection: 'row' }}>
                                                                    {StuffExpiryDate !== 'Select date' ?
                                                                        <Ripple
                                                                            rippleColor={Color.gray}
                                                                            rippleSize={200}
                                                                            rippleContainerBorderRadius={50}
                                                                            style={styles.cancelButton}
                                                                            onPress={() => { setFinalStuffExpiryDate(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD")), setStuffExpiryDate('Select date') }}
                                                                        >
                                                                            <AntDesign name="close" size={15} color={Color.red} />
                                                                        </Ripple>
                                                                        : <></>}
                                                                    <Ripple
                                                                        rippleColor={Color.gray}
                                                                        rippleSize={200}
                                                                        rippleContainerBorderRadius={50}
                                                                        style={styles.calendarbtn}
                                                                        onPress={openDatePicker1}>
                                                                        <AntDesign name="calendar" size={15} color={Color.white} />
                                                                    </Ripple>
                                                                </View>
                                                            </View>
                                                        </Pressable>
                                                        <DateTimePickerModal
                                                            date={finalStuffExpiryDate === "0001-01-01" ? new Date() : new Date(finalStuffExpiryDate)}
                                                            isVisible={showDatePicker1}
                                                            mode="date"
                                                            onCancel={onCancel1}
                                                            onConfirm={onConfirmExpiryDate}
                                                        />
                                                    </View>
                                                    {WarentyExpairyIDError.length > 0 && <Text style={styles.errorText}>{WarentyExpairyIDError}</Text>}
                                                </View>


                                            </View>
                                        </List.Accordion>
                                    </View>
                                }
                                {/* {
                                    StuffExpiryDate !== "Select date" && (
                                       
                                    )} */}
                                <View style={styles.checkboxcontainer}>
                                    <Checkbox.Android
                                        status={toggleCheckBox ? 'checked' : 'unchecked'}
                                        onPress={() => { setMultidates([]); setWarentyExpairyID(""); setToggleCheckBox(!toggleCheckBox) }}
                                        color={Color.pink}
                                    />
                                    <Text style={styles.labelInput}>Notification</Text>
                                </View>
                                {
                                    toggleCheckBox && (
                                        <View style={styles.textboxrow}>
                                            <View style={{ width: '100%' }}>
                                                <Dropdown
                                                    containerStyle={{
                                                        ...Shadow,
                                                        overflow: 'hidden',
                                                        borderRadius: 10,
                                                    }}
                                                    style={styles.dropdowntextbox}
                                                    placeholderStyle={styles.placeholderStyle}
                                                    selectedTextStyle={styles.selectedTextStyle}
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
                                                        setWarentyExpairyID(item.value);
                                                        setIsFocus(false);
                                                        if (item?.value === "custom") {
                                                            setshowMultiDate(true)
                                                        }
                                                        else {
                                                            setMultidates([])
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
                                                />
                                            </View>
                                        </View>
                                    )
                                }
                                <View style={styles.ColInput}>
                                    <Text style={styles.labelInput}>Attach Files</Text>
                                    <View style={styles.center}>
                                        <View style={styles.Textbox3}>

                                            <Text style={styles.UploadFileStyle}>Upload File</Text>
                                            <View style={styles.filerow}>
                                                <Ripple
                                                    rippleColor={Color.gray}
                                                    rippleSize={200}
                                                    rippleContainerBorderRadius={50}
                                                    onPress={(e) => { choosePdfFileFromLibrary() }}
                                                    style={styles.ripple}>
                                                    <AntDesign name="filetext1" size={19} color={Color.white} />
                                                </Ripple>
                                                <Ripple
                                                    rippleColor={Color.gray}
                                                    rippleSize={200}
                                                    rippleContainerBorderRadius={50}
                                                    onPress={(e) => { takePhotoFromCameraUpload() }}
                                                    style={styles.ripple}>
                                                    <MaterialCommunityIcons name="camera" size={19} color={Color.white} />
                                                </Ripple>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                                {/* {(StuffFileUploadImage.length > 0 || StuffFileUploadPdf.length > 0) ? */}
                                {StuffFileUploadImage.length > 0 ?
                                    <View style={styles.filestextbox}>
                                        <View style={styles.subcontainer}>
                                            <Swiper
                                                style={styles.wrapper2}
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
                                                    StuffFileUploadImage.map((item, i) => (
                                                        // console.log("Item456=>", item),
                                                        (item.type === "application/pdf" || item.fileExtension === ".pdf") ?

                                                            <View style={styles.docslide1PDF} key={i}>
                                                                {ProductID !== null && ProductID !== undefined && ProductID !== "" ?
                                                                    <Ripple rippleContainerBorderRadius={100} onPress={() => { DeleteFileUplodImage(item, i) }} style={styles.docslide1deletebtn}>
                                                                        <FontAwesome name="trash" size={20} color={Color.red} />
                                                                    </Ripple>
                                                                    : <Ripple rippleContainerBorderRadius={100} onPress={() => { RemoveFileUplodImage(i) }} style={styles.docslide1deletebtn}>
                                                                        <FontAwesome name="trash" size={20} color={Color.red} />
                                                                    </Ripple>}
                                                                <Image
                                                                    source={require('../assets/Images/pdf.png')}
                                                                    style={styles.ProductImage}
                                                                />
                                                            </View>
                                                            :
                                                            <View style={styles.docslide1} key={i}>
                                                                {ProductID !== null && ProductID !== undefined && ProductID !== "" ?
                                                                    <Ripple rippleContainerBorderRadius={100} onPress={() => { DeleteFileUplodImage(item, i) }} style={styles.docslide1deletebtn}>
                                                                        <FontAwesome name="trash" size={20} color={Color.red} />
                                                                    </Ripple>
                                                                    : <Ripple rippleContainerBorderRadius={100} onPress={() => { RemoveFileUplodImage(i) }} style={styles.docslide1deletebtn}>
                                                                        <FontAwesome name="trash" size={20} color={Color.red} />
                                                                    </Ripple>}
                                                                {item.filePath !== null && item.filePath !== undefined && item.filePath !== "" ?
                                                                    <Image
                                                                        resizeMode='contain'
                                                                        source={{ uri: config.contentUrl.concat("", item.filePath) }}
                                                                        style={styles.dealImage}
                                                                    />
                                                                    : <Image
                                                                        resizeMode='contain'
                                                                        source={{ uri: Platform.OS === 'ios' ? item.sourceURL ? item.sourceURL : item.path : item.path }}
                                                                        style={styles.dealImage}
                                                                    />
                                                                }
                                                            </View>
                                                    ))
                                                }
                                            </Swiper>

                                        </View>
                                    </View>
                                    : <></>}
                                <View style={styles.subcontainer}>
                                    {ProductID !== null && ProductID !== undefined && ProductID !== '' ?
                                        <View style={styles.buttonContainer}>
                                            <RightIconButton
                                                title={'Set Alarm'}
                                                color={Color.white}
                                                backgroundColor={Color.themepink}
                                                icon={'clockcircle'}
                                                onPress={() => { GoAddMyReminder(ProductID, CItem, Subitem) }}
                                            />
                                        </View>
                                        : <></>
                                    }
                                </View>
                                <View style={styles.btnrow}>
                                    {ProductID !== null && ProductID !== undefined && ProductID !== '' ?
                                        <View style={styles.buttonContainer3}>
                                            <LeftIconButton
                                                showLoader={viewLoading}
                                                title={'Update'}
                                                color={Color.white}
                                                backgroundColor={Color.themeColor}
                                                onPress={() => { Update(ProductID) }}
                                            />
                                        </View>
                                        : <><View style={styles.buttonContainer3}>
                                            <LeftIconButton
                                                showLoader={viewLoading}
                                                title={'Save'}
                                                color={Color.white}
                                                backgroundColor={Color.themeColor}
                                                onPress={Submit}
                                            />
                                        </View></>
                                    }
                                    <View style={styles.buttonContainer3}>
                                        <LeftIconButton
                                            showLoader={false}
                                            title={'Discard'}
                                            // onPress={() => {
                                            //     navigation.push('MyStuff', {});
                                            // }}
                                            onPress={backButtonClick}
                                            color={Color.themeColor}
                                            backgroundColor={Color.white}
                                        />
                                    </View>
                                </View>

                            </View>
                        </View>
                    </View>
                    <Height height={50} />
                </ScrollView>
                {/* modal */}
                <Modal
                    visible={deletevisible}
                    onDismiss={hideModal}
                    contentContainerStyle={containerStyle}>
                    <Ripple
                        rippleColor={Color.gray}
                        rippleSize={200}
                        rippleContainerBorderRadius={50}
                        onPress={hideModal}
                        style={styles.closebtn}>
                        <AntDesign name="close" size={19} color={Color.white} />
                    </Ripple>
                    <View style={{ alignItems: 'center', paddingVertical: 20, }}>
                        {/* <Image
                        source={require('../assets/Images/qr.png')}
                        style={styles.qrcode}
                    /> */}
                        <QRCode
                            value={Qrcodetypedata?.codeString}
                            size={160}
                            getRef={(ref) => (svg = ref)}
                        />

                        <View style={styles.btnrow}>
                            <View style={styles.modalbtn}>
                                <LeftIconButton
                                    onPress={() => { onOpen(Qrcodetypedata?.codeString) }}
                                    title={'Open'}
                                    icon={'folderopen'}
                                    color={Color.white}
                                    backgroundColor={Color.themeblue}
                                    showLoader={viewLoading}
                                />
                            </View>
                            <View style={styles.modalbtn}>
                                <LeftIconButton
                                    onPress={() => { onDownload(Qrcodetypedata?.codeString) }}
                                    title={'Download'}
                                    icon={'download'}
                                    color={Color.white}
                                    backgroundColor={Color.themepink}
                                    showLoader={viewLoading}
                                />
                            </View>
                            <View style={styles.modalbtn}>
                                <LeftIconButton
                                    onPress={() => { onShareUrl(Qrcodetypedata?.codeString) }}
                                    title={'Share'}
                                    icon={'sharealt'}
                                    color={Color.white}
                                    backgroundColor={Color.themeColor}
                                    showLoader={viewLoading}
                                />
                            </View>
                        </View>
                    </View>
                </Modal>
                {/* endmodal */}
                {/* BottomSheet */}
                <BottomSheet
                    visible={visible}
                    onBackButtonPress={toggle}
                    onBackdropPress={toggle}>
                    <View style={styles.bottomsheet}>
                        <View style={{ alignItems: 'center' }}>
                            <Text style={styles.text6}>Upload Photo</Text>
                            {/* <Text style={styles.panelSubtitle}>Choose Your Profile Picture</Text> */}
                        </View>
                        <Button
                            mode="contained"
                            onPress={takePhotoFromCamera}
                            color="#01337C"
                            labelStyle={{ color: 'white', fontSize: 15 }}
                            style={styles.button1}
                            contentStyle={{ paddingVertical: 4 }}>
                            Take Photo
                        </Button>
                        <Button
                            mode="contained"
                            onPress={choosePhotoFromLibrary}
                            color="#01337C"
                            labelStyle={{ color: 'white', fontSize: 15 }}
                            style={styles.button1}
                            contentStyle={{ paddingVertical: 4 }}>
                            Choose from Library
                        </Button>
                        <Button
                            mode="contained"
                            color="#01337C"
                            onPress={toggle}
                            labelStyle={{ color: 'white', fontSize: 15 }}
                            style={styles.button1}
                            contentStyle={{ paddingVertical: 4 }}>
                            Cancel
                        </Button>
                    </View>
                </BottomSheet>
                {/* endBottomSheet */}
            </KeyboardAwareScrollView>
            <MainTabScreen active='home' />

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
    labelInput2: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 26,
        marginLeft: 10,
    },
    checkboxcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 5,
    },
    maincontentcontainer: {
        paddingHorizontal: 10,
    },
    inputrow: {
        flexDirection: mobileView ? 'column' : 'row',
        flex: 1,
    },
    iosheight: {
        minHeight: Platform.OS === 'ios' ? 100 : 100
    },
    docslide1: {
        height: 180,
        width: 150,
        alignSelf: 'center',
        justifyContent: 'center',
    },
    docslide1PDF: {
        height: 150,
        width: 150,
        alignSelf: 'center',
        justifyContent: 'center',
    },
    filestextbox: {
        paddingHorizontal: 10,
        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 10,
        justifyContent: 'space-around',
        elevation: 3,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
        marginHorizontal: 10,
    },
    slide1: {
        height: 180,
        width: 150,
        alignSelf: 'center',
        justifyContent: 'center',
    },
    docslide1deletebtn: {
        position: 'absolute',
        height: 35,
        width: 35,
        right: 3,
        top: 3,
        zIndex: 1,
        alignItems: 'center',
        backgroundColor: Color.white,
        justifyContent: 'center',
        borderRadius: 100,
        ...Shadow,
    },
    imgdeletebtn: {
        position: 'absolute',
        height: 35,
        width: 35,
        right: -10,
        top: 4,
        zIndex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    filerow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    MainTitle: {
        color: Color.black,
    },
    rowtextinput: {
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    addimgtext: {
        fontSize: 15,
        fontFamily: 'Poppins-Medium',
    },
    closebtn: {
        position: "absolute",
        right: 5,
        top: 5,
        backgroundColor: Color.red,
        height: 25,
        width: 25,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
    },
    addimgicon: {
        position: "absolute",
        right: 10,
        bottom: 10,
    },
    addimagecontainer: {
        backgroundColor: Color.white,
        height: 250,
        width: "100%",
        ...Shadow,
        marginVertical: 10,
        borderRadius: 0,
        paddingVertical: 15,
    },
    qrcode: {
        height: 180,
        width: 180,
    },
    modalbtn: {
        marginHorizontal: 3,
        marginVertical: 5,
    },
    qrcodeIcon: {
        // width: '15%',
        height: 60,
        width: 60,
        alignItems: 'center',
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    qrimage: {
        height: 50,
        width: 50,
    },
    categorytextbox: {
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 10,
        backgroundColor: 'white',
        borderTopLeftRadius: 10,
        borderBottomLeftRadius: 10,

        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        lineHeight: 20,

        width: '85%',
        height: 46,
        color: Color.black,
    },
    categorytextbox1: {
        ...Shadow,
        paddingHorizontal: 10,
        backgroundColor: 'white',
        borderRadius: 10,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        lineHeight: 17,
        flex: 1,
        height: 46,
        color: Color.black,
    },
    categoryIcon: {
        backgroundColor: Color.purple,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: 6,
        borderBottomRightRadius: 6,
        justifyContent: "center",
        height: 47,
        width: "15%",
        elevation: 5,
        alignItems: "center",
        marginRight: 17,
    },


    calendarbtn: {
        height: 35,
        width: 35,
        alignSelf: 'center',
        borderRadius: 50,
        backgroundColor: Color.themeColor,
        ...Shadow,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButton: {
        paddingHorizontal: 10, paddingTop: 5
    },
    textboxlabel: {
        color: Color.black,
    },
    listtextboxcontainer: {
        width: '47%',
        marginVertical: 10,
    },
    dropdowntextbox: {
        backgroundColor: Color.white,
        borderRadius: 10,
        paddingHorizontal: 10,
        width: "100%",
        marginVertical: 5,
        ...Shadow,
        height: 46,
    },
    listtextbox: {
        backgroundColor: Color.white,
        borderWidth: 1,
        borderColor: Color.gray,
        borderRadius: 5,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 10,
        height: 40,
        marginVertical: 5,
    },
    listextboxcontainer: {

        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 10,
        ...Shadow,
        paddingHorizontal: 10,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
        color: Color.black,
    },
    textboxrow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    ProductImage: {
        width: 130,
        // backgroundColor:'red',
        height: 200,
        margin: 0,
        alignSelf: 'center',
        justifyContent: 'center',
        resizeMode: 'contain',
        borderRadius: 5,
    },
    wrapper2: {
        marginTop: 4,
        height: 180,
    },
    wrapper: {
        marginTop: 4,
        height: 230,
    },
    ripplecamera: {
        height: 50,
        width: 50,
        borderRadius: 50,
        backgroundColor: Color.gray,
        position: 'absolute',
        right: 15,
        bottom: 15,
        zIndex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
    },
    Textbox3: {

        paddingHorizontal: 10,
        backgroundColor: 'white',
        borderRadius: 10,
        ...Shadow,
        paddingHorizontal: 10,
        fontSize: 14,
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        fontFamily: 'Poppins-Medium',
        paddingTop: 6,
        paddingBottom: 6,
        color: Color.black,
    },
    btnrow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 5,
    },
    buttonContainer3: {
        width: '25%',

        marginHorizontal: 7,
    },
    buttonContainer: {
        paddingVertical: 10,
        paddingHorizontal: 10,
        width: '40%',
    },
    ripple: {
        height: 35,
        width: 35,
        marginHorizontal: 3,
        borderRadius: 50,
        backgroundColor: Color.themeColor,
        ...Shadow,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    textArea: {
        backgroundColor: 'white',
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
        borderRadius: 10,
        paddingHorizontal: 10,
        ...Shadow,
        textAlignVertical: 'top',
    },
    subcontainer: {
        alignItems: "center",
    },
    dealImage: {
        height: 150,
        width: '100%',
        alignSelf: 'center',
        marginTop: 0,
    },

    labelInput: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        marginTop: 3,
        alignContent: 'center',
    },
    UploadFileStyle: {
        color: Color.lightGray,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 18,
        marginLeft: 15,
        marginVertical: 4,
        alignContent: 'center',
    },
    Textbox: {
        paddingHorizontal: 10,
        backgroundColor: 'white',
        borderRadius: 10,
        ...Shadow,
        paddingHorizontal: 5,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 5,
        paddingBottom: 5,
        color: Color.black,
        overflow: Platform.OS === 'ios' ? 'visible' : 'hidden',
    },
    ColInput: {
        flex: 1,
        marginBottom: 10,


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
        paddingHorizontal: 15,
        backgroundColor: Color.white,
        marginHorizontal: 15,
        borderRadius: 10,
    },
    errorText: {
        color: Color.red,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 18,
        marginLeft: 15,
        marginVertical: 4,
        alignContent: 'center',
    },
    Textbox1: {
        backgroundColor: 'white',
        borderRadius: 10,
        ...Shadow,
        paddingHorizontal: 5,
        fontSize: 14,
        justifyContent: "space-between",
        flexDirection: "row",
        fontFamily: 'Poppins-Medium',
        paddingTop: 0,
        paddingBottom: 0,
        height: 46,
        color: Color.black,
    },
});

export default AddNew;
