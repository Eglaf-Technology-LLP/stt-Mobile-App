import React, { useState, useEffect, useRef } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    SafeAreaView,
    TextInput,
    Share,
    Platform,
    Pressable,
    Linking,
    ToastAndroid,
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
// components
import {
    LeftIconButton,
} from '../components/Button';
import Loader from '../components/Loader';
import { contentUrl } from '../../config';
import ImagePicker from 'react-native-image-crop-picker';
import { Dropdown } from 'react-native-element-dropdown';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Swiper from 'react-native-swiper';
import { Modal, Button, List } from 'react-native-paper';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Ripple from 'react-native-material-ripple';
import { BottomSheet } from 'react-native-btr';
import { Checkbox } from 'react-native-paper';
import ImageView from "react-native-image-viewing";
// Constants
import { Color, fontFamily, mobileView, numberoftext, Shadow, SIZES } from '../constants/Constants';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { articleProductcreate, getGenericListing, uploadFiles, createSegmentList, getAllArticleSegmentList, deleteUploadedFile } from '../app/Api/OtherApi/api';
import { getMystuffByID, updateMyStuff } from '../app/Api/MyStuffApi/api';
import { frontURL } from "../../config"
import { creatercodeTypestring, getQrcodestrings, updateqrcodescanhistoryissavedtoSTTwallet } from "../app/Api/QrCodeApi/api"
import QRCode from 'react-native-qrcode-svg';
import RNFetchBlob from 'rn-fetch-blob';
import { checkArticleProductSavingCount, checkStorage } from '../app/Api/PackagesApi/api';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import { base64image } from '../constants/Base64Image'
import { DatePickerModal } from 'react-native-paper-dates';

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
const AddNew = ({ route }) => {
    const [ProductID, setProductID] = useState(route.params?.ProductId);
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
    const [StuffRemark, setStuffRemark] = useState('');
    const [StuffPrice, setStuffPrice] = useState(0);
    const [StuffPriceError, setStuffPriceError] = useState('');
    const [toggleCheckBox, setToggleCheckBox] = useState(false);
    const [StuffPurchaseDate, setStuffPurchaseDate] = useState("Select date");
    const [AddedDate, setAddedDate] = useState("Select date");
    const [StuffExpiryDate, setStuffExpiryDate] = useState("Select date");
    const [ServerTime, setServerTime] = React.useState(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD"));
    const [finalStuffPurchaseDate, setFinalStuffPurchaseDate] = useState(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD"));
    const [finalAddedDate, setfinalAddedDate] = useState(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD"));
    const [finalStuffExpiryDate, setFinalStuffExpiryDate] = useState(moment(new Date("0001-01-01 00:00:00")).format("YYYY-MM-DD"));
    const [StuffCurrencyList, setStuffCurrencyList] = useState([]);
    const [StuffCurrencyID, setStuffCurrencyID] = useState('');
    const [StuffCurrencyError, setStuffCurrencyIDError] = useState('');
    const [StuffImage, setStuffImage] = useState(Content?.length > 0 || UrlName?.length > 0 ? [{ "path": "https://www.dummies.com/wp-content/uploads/324172.image0.jpg", data: base64image, size: 24381 }] : []);
    const [Qrcodetypedata, setQrcodetypedata] = useState([]);
    const [StuffFileUploadImage, setStuffFileUploadImage] = useState([]);
    const [StuffFileUploadPdf, setStuffFileUploadPdf] = useState([]);
    const [StuffImageError, setStuffImageError] = useState('');
    const [isFocus, setIsFocus] = useState(false);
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
    const [WarentyExpairyID, setWarentyExpairyID] = useState('');
    const [WarentyExpairyIDError, setWarentyExpairyIDError] = useState('');
    const backButtonClick = () => {
        navigation.goBack()
    }
    useEffect(() => {
        GetpropsRenderdata();
    });
    useEffect(() => {
        GetCurrencyList();
        OnScanProduct()
    }, []);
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
    useEffect(() => {
        GetProductDetlis(ProductID);
    }, [ProductID]);
    const GetProductDetlis = (ProductIDObj) => {
        if (ProductIDObj !== null && ProductIDObj !== "" && ProductIDObj !== undefined) {
            setViewLoading(true);
            if (user !== null && user !== "" && user !== undefined) {
                setViewLoading(true);
                getMystuffByID(user?.id, ProductIDObj, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        console.log("res.data", res?.data)
                        console.log('res.data?.regularPrice).toFixed(2)==>', parseFloat(res.data?.regularPrice).toFixed(2))
                        setProductDetails(res.data)
                        if (res.data?.warrantyExpiryDateList?.length > 0) {
                            let temp = []
                            res.data?.warrantyExpiryDateList?.map((item) => {
                                temp.push(new Date(item))
                            })
                            setMultidates(temp)
                        }
                        setStuffCurrencyID(res.data?.currencyDetail._id)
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
                        setStuffName(res.data?.articleName)
                        setCItem1(res.data?.categorydetail)
                        setSubitem1(res.data?.subCategoryDetail)
                        setStuffImage(res.data?.articleImage)
                        setStuffRemark(res.data?.remarks)
                        setStuffFileUploadImage(res.data?.aarticleProductSegment[0].articleDocumentList)

                        // setMultidates(res.data?.warrantyExpiryDateList)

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
    }, []);
    const onConfirmMultiDate = React.useCallback((params) => {
        setshowMultiDate(false);
        setMultidates(params.dates);
        console.log('[on-change-multi]', params.dates);
        console.log('[on-change-multi]', params);
    }, []);
    const RemoveStuffImage = (i) => {
        let stuffImageList = [...StuffImage];
        if (stuffImageList.length > 0 && i > -1) {
            stuffImageList.splice(i, 1);
            setStuffImage(stuffImageList);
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
    const toggle = () => {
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
            // console.log('setDataPressFileUploadImage===>',data)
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
        else {
            console.log('setDataPressFileUploadImage===>')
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
    const base64File = async url => {
        const data = await fetch(url);
        const blob = await data.blob();
        return new Promise(resolve => {
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = () => {
                const base64data = reader.result;
                resolve(base64data);
            };
        });
    };
    const choosePdfFileFromLibrary = async () => {
        let StuffFileTemp = [];
        try {
            const file = await DocumentPicker.pickMultiple({
                type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
                copyTo: 'documentDirectory',
                allowMultiSelection: true,
                mode: 'open'
            });
            console.log('PraveenUpadhyayFiles,file', file)
            if (file.length > 0) {

                for (let index = 0; index < file.length; index++) {
                    const element = file[index];
                    //   const bitvalue = await RNFS.readFile(element.uri, "base64");
                    let bitvalue = await base64File(element.uri)
                    let base64bitValue = bitvalue?.split(",")
                    let dataModel = {
                        type: element.type,
                        data: base64bitValue[1],
                        uri: element.uri,
                        path: element.fileCopyUri,
                        size: element.size
                    };
                    StuffFileTemp.push(dataModel);
                }
                setDataPressFileUploadImage("image", StuffFileTemp);
            }

        } catch (error) {
            console.log('PrVEENUPADHYAY====>PDFERROR', error)
            // setDataPressFileUploadImage("image", StuffFileTemp);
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
    }
    const QrCodeGenerate = (PID) => {
        let url = frontURL + 'productdetails?mapId=' + PID + '&render=details&maptarget=article';
        let Qrcodestring = {
            UserCompanyID: user?.id,
            TargetType: "ArticleQrCode",
            TargetID: PID,
            CodeString: url,
            IsDeleted: false,
        }
        creatercodeTypestring(Qrcodestring, user?.id, auth0Tokeninfo?.accessToken)
            .then((res) => {
                if (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "") {
                }
                setViewLoading(false)
            })
            .catch((err) => {
                if (err?.data?.status === 404) {
                }
                setViewLoading(false)
            })

    }
    const SegmentDocumentUpload = (LabelIDObj) => {
        console.log('LabelIDObj=====>', LabelIDObj)
        if (StuffFileUploadImage.length > 0) {
            let temp = []
            let temp1 = []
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
                    if (ProductID === null || ProductID === undefined || ProductID === "") {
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
                    console.log('responsedocupload554===>', res?.data)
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
    const fileUploadLablePost = (LabelIDObj) => {
        if (StuffImage.length > 0) {
            let temp = []
            let temp1 = []
            StuffImage?.forEach((item, i) => {
                console.log("byteStoragesdfsafg=====>", item?.size)
                if (item.data !== null && item.data !== undefined && item.data !== "") {
                    let tep = {
                        'path': item.path,
                        'sourceURL': item.path,
                        'data': item.data,
                        'size': item.size
                    }
                    temp.push(tep)
                }
                else {
                    if (ProductID === null || ProductID === undefined || ProductID === "") {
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
            uploadFiles(jsonStrigyfimodel, user?.id, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    if (res?.data.responseType === 'Success') {
                        backButtonClick()
                    }
                    else if (res?.data.responseType === 'Storage Error') {
                        alert(res?.data.message)
                    }
                    else {
                        backButtonClick()
                    }
                    setViewLoading(false)
                })
                .catch((err) => {
                    console.log("fileUploadError===>", err)
                    setViewLoading(false)
                    backButtonClick()
                })
        }
        else {
            backButtonClick()
            setViewLoading(false)
        }
    }
    const GetAllArticleSegmentList = (ProductObj) => {
        if (ProductObj !== null && ProductObj !== undefined && ProductObj !== "") {
            setViewLoading(true);
            if (user !== null && user !== "" && user !== undefined) {
                getAllArticleSegmentList(user?.id, ProductObj, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        console.log('res=====>', res.data)
                        if (res.data.length > 0) {
                            var first = res.data[0];
                            if (first != null && first !== undefined) {
                                SegmentDocumentUpload(first._id);
                            }
                            fileUploadLablePost(ProductObj)
                        }
                        else {
                            fileUploadLablePost(ProductObj)
                        }
                    })
                    .catch((error) => {
                        console.log('GetAllArticleSegmentListError==>', error)
                        fileUploadLablePost(ProductObj)
                    })
            }
        }
    }
    const CreateSegmentList = (ArticleproductId) => {
        let retval = true;
        if (ArticleproductId === null || ArticleproductId === undefined || ArticleproductId === "") {
            retval = false;
        }
        if (retval === true) {
            if (user !== null && user !== undefined && user !== "") {
                let ArticleSegment = ['Product Detail', 'Material', 'Sustainability']
                createSegmentList(ArticleSegment, user?.id, ArticleproductId, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        if ((res?.data?.length > 0)) {
                            var first = res?.data[0];
                            if (first != null && first !== undefined) {
                                SegmentDocumentUpload(first._id);
                            }
                            fileUploadLablePost(ArticleproductId)
                        }
                        else {
                            fileUploadLablePost(ArticleproductId)
                        }
                    })
                    .catch((error) => {
                        console.log('CreateSegmentListError==>', error)
                        fileUploadLablePost(ArticleproductId)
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
    const Submit = () => {
        console.log("Url====>fds", Url)
        let retval = true;
        if (StuffName === null || StuffName === undefined || StuffName === "") {
            setStuffNameError('Please Enter Your Name')
            retval = false;
        }
        if (toggleCheckBox) {
            if (WarentyExpairyID === null || WarentyExpairyID === undefined || WarentyExpairyID === "") {
                setWarentyExpairyIDError('Please select period')
                retval = false;
            }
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
                                "purchaseDate": new Date(finalStuffPurchaseDate),
                                "warrantyExpiryDate": new Date(finalStuffExpiryDate),
                                "qrCodeContent": Content,
                                "oldScanURL": Url,
                                "addedDate": new Date(finalAddedDate),
                                "isArticleImageDisplay": true,
                                "isNameAndCatDisplay": true,
                                "isPriceDisplay": true,
                                "isArticleChatDisplay": false,
                                "isRelatedProductDisplay": false,
                                "WarrantyExpiryType": WarentyExpairyID,
                                "WarrantyExpiryDateList": Multidates,
                                "ArticleServerDateTime": new Date(ServerTime),
                                "IsNotificationFire": toggleCheckBox
                            }
                            console.log("Articlemodel=>", Articlemodel)
                            articleProductcreate(Articlemodel, user?.id, auth0Tokeninfo?.accessToken)
                                .then((res) => {
                                    setViewLoading(true)
                                    if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
                                        CreateSegmentList(res.data?._id)
                                        if (SId !== null && SId !== undefined && SId !== "") {
                                            UpdateQrCodeScanHistoryIsSavedToSTTWallet()
                                        }
                                        // fileUploadLablePost(res.data?._id);
                                        QrCodeGenerate(res.data?._id)
                                        // cleremodel();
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
    const Update = (ProductObj) => {
        if (ProductObj != null && ProductObj != "" && ProductObj != "undefined") {
            let retval = true
            if (StuffName === null || StuffName === undefined || StuffName === "") {
                setStuffNameError('Please Enter Your Name')
                retval = false;
            }
            if (toggleCheckBox) {
                if (WarentyExpairyID === null || WarentyExpairyID === undefined || WarentyExpairyID === "") {
                    console.log('WarentyExpairyID785')
                    setWarentyExpairyIDError('Please select period')
                    retval = false;
                }
            }
            if (WarentyExpairyID === "custom") {
                if (Multidates?.length <= 0) {
                    console.log('WarentyExpairyID792')
                    setWarentyExpairyIDError('Please select atleast one custom date')
                    retval = false;
                }
            }
            if (retval) {
                setViewLoading(true)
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
                    }

                    updateMyStuff(user?.id, Articlemodel, ProductObj, auth0Tokeninfo?.accessToken)
                        .then((res) => {
                            console.log('res.data?._id==>', res.data?._id)
                            if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
                                GetAllArticleSegmentList(res.data?._id);
                                // fileUploadLablePost(res.data?._id)
                                // cleremodel();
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
    }
    const OnScanProduct = () => {
        if (OnScanProductDetail !== null && OnScanProductDetail !== undefined && OnScanProductDetail !== "") {
            console.log("OnScanProductDetail=>", OnScanProductDetail)
            setStuffName(OnScanProductDetail?.articleName)
            setStuffImage(OnScanProductDetail?.articleImage)
            setStuffRemark(OnScanProductDetail?.remarks)
            console.log("OnScanProductDetail?.warrantyExpiryDate", OnScanProductDetail?.remarks)
        }
    }
    const OpenFullImage = (img) => {
        let Images = []
        if (img !== null) {
            for (let index = 0; index < img.length; index++) {
                const element = img[index];
                let Image = ""
                if (element.filePath !== null && element.filePath !== undefined && element.filePath !== "") {
                    Image = { uri: contentUrl + element.filePath }
                }
                else {
                    Image = { uri: Platform.OS === 'ios' ? element.sourceURL ? element.sourceURL : element.path : element.path }
                }

                Images.push(Image)
            }
        }
        // setImageIndex(index);
        setImages(Images);
        setIsVisible(true);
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
                                                                    source={{ uri: contentUrl + item.filePath }}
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
                                                    </View>
                                                })
                                                : <>
                                                    <Image
                                                        resizeMode='contain'
                                                        source={require("../assets/Images/noproduct.jpg")}
                                                        style={styles.dealImage}
                                                    />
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
                                            <TextInput
                                                value={StuffName}
                                                onChangeText={(e) => { OnchangStuffName(e) }}
                                                placeholder={Content?.length > 0 || UrlName?.length > 0 ? "Enter QR Code Name" : "Enter Product Name"}
                                                style={styles.categorytextbox1}
                                                maxLength={30}
                                            />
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
                                                                style={[styles.cancelButton, { paddingTop: 15 }]}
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
                                            mode="date"
                                            onCancel={onCancel}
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
                                                                overflow: 'hidden',
                                                                borderRadius: 5,
                                                            }}
                                                            style={styles.dropdowntextbox1}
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
                                                </View>
                                            </View>
                                        </List.Accordion>
                                    </View>
                                }
                                <View style={styles.checkboxcontainer}>
                                    <Checkbox.Android
                                        status={toggleCheckBox ? 'checked' : 'unchecked'}
                                        onPress={() => { setMultidates([]); setWarentyExpairyID(""); setWarentyExpairyIDError(''); setToggleCheckBox(!toggleCheckBox); }}
                                        color={Color.pink}
                                    />
                                    <Text style={styles.labelInput}>Notification</Text>

                                </View>
                                {
                                    toggleCheckBox && (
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
                                                    setWarentyExpairyID(item.value);
                                                    setIsFocus(false);
                                                    setWarentyExpairyIDError('')
                                                    if (item?.value === "custom") {
                                                        setshowMultiDate(true)
                                                    }
                                                    else {
                                                        setMultidates([])
                                                    }
                                                }}
                                            />
                                            <DatePickerModal
                                                mode="multiple"
                                                visible={showMultiDate}
                                                onDismiss={onCancelMultidate}
                                                dates={Multidates}
                                                onConfirm={onConfirmMultiDate}
                                                label="Pick A Notification Date"
                                            />
                                            {WarentyExpairyIDError?.length > 0 && <Text style={styles.errorText}>{WarentyExpairyIDError}</Text>}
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
                                                                        source={{ uri: contentUrl + item.filePath }}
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
                <BottomSheet
                    visible={visible}
                    onBackButtonPress={toggle}
                    onBackdropPress={toggle}>
                    <View style={styles.bottomsheet}>
                        <View style={{ alignItems: 'center' }}>
                            <Text style={styles.text6}>Upload Photo</Text>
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
    dropdowntextbox1: {
        backgroundColor: Color.white,
        borderRadius: 5,
        paddingHorizontal: 10,
        width: "100%",
        marginVertical: 5,
        // ...Shadow,
        height: 40,
        borderColor: Color.gray,
        borderWidth: 1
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
