import React, { useState, useCallback, useEffect, useRef } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  StyleSheet,
  RefreshControl,
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Pressable,
  Linking,
  Share,
  Clipboard,
  AppRegistry,
  useWindowDimensions,
  SafeAreaView,
  Platform,
  ToastAndroid,
  Dimensions
} from 'react-native';
import Toast from 'react-native-root-toast';
import { ScrollView } from 'react-native-gesture-handler';
// icons
import AutoHeightWebView from 'react-native-autoheight-webview';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import FontAwesome from ''
import { Popover, usePopover } from 'react-native-modal-popover';
import Ripple from 'react-native-material-ripple';
import Swiper from 'react-native-swiper';
import { Dropdown } from 'react-native-element-dropdown';
import Modal from 'react-native-modal';
import { List, Surface, Card } from 'react-native-paper';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import RNFS from 'react-native-fs';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import { SIZES, Color, Shadow } from '../constants/Constants';
import config from '../../config';
import { WebView } from 'react-native-webview';
// import Loader from '../../components/Loader';
// components
import {
  LeftIconButton,
  TextButton,
  HorizontalButton,
  RoundIconButton,
  RoundButton,
} from '../components/Button';
import { ProductItem } from '../components/Items';
import { VideoPlayerModal } from '../components/VideoPlayerModal';
import { Accordion } from 'react-native-paper/lib/typescript/components/List/List';
import { useSelector } from 'react-redux'
import { getMystuffByID, updatemyMyWishList, getMystuffWithoutByID } from '../app/Api/MyStuffApi/api';
// import { deletemystuff, getallmystuff, updatemyMyWishList } from '../../app/Api/MyStuffApi/api';
import Loader from '../components/Loader';
import RenderHtml from 'react-native-render-html';
import RNFetchBlob from 'rn-fetch-blob';
import { baseURL } from "../../config";
import ImageView from "react-native-image-viewing";
import { updateQrCodeScanHistoryIsWishList } from '../../app/Api/ScanHistoryApi/api';
import Video from 'react-native-video';
import
MediaControls, { PLAYER_STATES }
  from 'react-native-media-controls';
// import RelatedProduct from './RelatedProduct';
import { color } from 'react-native-reanimated';
import QRCode from 'react-native-qrcode-svg';
import moment from 'moment';
import { frontURL } from "../../config"





const Product_Detail = ({ navigation, route }) => {

  const { width: contentWidth } = useWindowDimensions();
  const [copiedText, setCopiedText] = useState('')
  const [ProductID, setProductID] = useState(route.params?.ProductID);
  console.log("setProductID=>", ProductID)
  const [CombinationID, setCombinationID] = useState(route.params?.combinationID);
  const [SID, setSID] = useState(route.params?.SID);
  console.log("setProductIDScanURL=>", route.params?.SID)
  const [isMobileApp, setisMobileApp] = useState(route.params?.isMobileApp)
  // console.log("setisMobileApp=>", isMobileApp)
  const Url = (route.params?.url);
  // console.log("Url====>", Url)
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [iscertificate, setcertificate] = useState(false);
  const [certificateData, setcertificateData] = useState("");
  const [sharehidePass, setshareHidePass] = useState(true);
  const [visible, setVisible] = React.useState(false);
  const [sizeModalVisible, setsizeModalVisible] = useState(false);
  const [qrdownloadmodal, setqrdownloadmodal] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [isbioCottonnnModal, setbioCottonnnModal] = useState(false);
  const [istextilesModal, settextilesModal] = useState(false);
  const [isGreenWashesModal, setGreenWashesModal] = useState(false);
  const onToggleSnackBar = () => setVisible(!visible);
  const [viewLoading, setViewLoading] = useState(false);
  const [Wishlist, setWishlist] = useState('');
  const [ProductDetails, setProductDetails] = useState(null);
  console.log("setProductDetails===>", ProductDetails)
  const [sellPrice, setsellPrice] = useState(0);
  const [regullerPrice, setregullerPrice] = useState(0);
  const [aarticleProductSegment, setaarticleProductSegment] = useState([]);

  // console.log("description", ProductDetails?.shortDescription)
  const [Combinationdetails, setCombinationdetails] = useState(null);
  const [currentImageIndex, setImageIndex] = useState(0);
  const [images, setImages] = useState([]);
  const [AttributeValue, setAttributeValue] = useState([])
  const [AttributeCombination, setAttributeCombination] = useState([])
  const [articleImage, setarticleImage] = useState([])
  // console.log("filepath-========>", articleImage)
  const [articleImagetemp, setarticleImagetemp] = useState([])
  const [selectCombinationID, setselectCombinationID] = useState('');
  const [isselectCombination, setisselectCombination] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [imagesSegment, setImagesSegment] = useState([]);
  const [imagesWithDoc, setImagesWithDoc] = useState([]);
  const [isVisibleSegment, setIsVisibleSegment] = useState(false);
  const [ispublis, setispublis] = useState(true);
  const onRequestClose = () => setIsVisible(false);
  const onRequestCloseSegment = () => setIsVisibleSegment(false);
  const [isColor, setIsColor] = useState(false);
  const [Expanded, setExpanded] = useState(true);
  const [expanded, setexpanded] = useState(false);
  const [expanded0, setexpanded0] = useState(true);
  const [relatedProduct, setRelatedProduct] = useState([])
  const [isVisible1, setIsVisible1] = useState(false);
  const onRequestClose1 = () => setIsVisible1(false);

  let svgitem = useRef(null)

  const [CertificateExpanded, setCertificateExpanded] = useState(false)
  const handlePress = (index) => {
    if (index === 0) {
      setexpanded0(!expanded0),
        setPaused(false)
    }
    else {
      setexpanded(!expanded),
        setPaused(false)
    }
  };
  const [expandedDocument, setexpandedDocument] = useState(false);
  const [expandedDocument0, setexpandedDocument0] = useState(true);
  const handlePressDocument = (index) => {
    if (index === 0) {
      setexpandedDocument0(!expandedDocument0)
    }
    else {
      setexpandedDocument(!expandedDocument)
    }
  };
  const handlePressCertificate = () => {
    setTimeout(
      () => {
        setCertificateExpanded(!CertificateExpanded)
      },
      Platform.OS === 'ios' ? 300 : 0,
    );

  };
  const [toggleValue, setToggleValue] = useState(-1);
  const toggleHandler = (index) => {
    console.log("indexitem", index)
    let ProductDetailsnew = [...aarticleProductSegment];
    if (ProductDetailsnew !== null) {
      ProductDetailsnew.map((item) => {
        console.log("148", item?._id);
        console.log("149", index._id);
        if (item._id === index._id) {
          console.log("151", item.isDeleted);
          if (item.isDeleted === false) {
            item.isDeleted = true;
            console.log("153");
          }
          else {
            console.log("156");
            item.isDeleted = false;
          }
        }
      })
    }
    setaarticleProductSegment(ProductDetailsnew)
    // index === toggleValue ? setToggleValue(-1) :
    //   setToggleValue(index);
  };
  const [expandedLink, setexpandedLink] = useState(false);
  const [expandedLink0, setexpandedLink0] = useState(true);
  const handlePressLink = (index) => {
    if (index === 0) {
      setexpandedLink0(!expandedLink0)
    }
    else {
      setexpandedLink(!expandedLink)
    }
  };
  const [VideoUrl, setVideoUrl] = useState('')
  // console.log("setVideoUrl=>", VideoUrl)
  const videoPlay = useRef(null);
  const opencertificate = (certificat) => {
    setcertificate(true);
    setcertificateData(certificat)
  };
  const Closecertificate = () => {
    setcertificate(false);
    setcertificateData(null)
  };
  const ExploreAccordian = (list, data) => {
    console.log('data=>', data)
    setExpanded(!Expanded)
  }
  const copyToClipboard = (item) => {
    Clipboard.setString(item)
    // ToastAndroid.show("Link Copied", ToastAndroid.LONG);
    "ios" === Platform.OS ? Toast.show('Link Copied', Toast.LONG) : ToastAndroid.show('Link Copied', ToastAndroid.LONG);
  }
  const RelatedProduct = (RelatedProductID) => {
    // setProductID('')
    navigation.push('RelatedProduct', { RelatedProductID });
  }
  useEffect(() => {
    GetProductDetlis(ProductID);
    GetProductByCombination(CombinationID)
    const unsubscribe = navigation.addListener('focus', () => {
      GetProductDetlis(ProductID);
      GetProductByCombination(CombinationID)
    });
    return unsubscribe;
  }, [ProductID, CombinationID]);
  const onCardClick = (ProductID) => {
    setRelatedProduct([])
    // console.log("setProductID=>", ProductID)
    GetProductDetlis(ProductID)
    // setProductID(Id);
    // navigation.push('Mystuff_Detail', { ProductID });
  };
  const [ispaused, setPaused] = useState(false);
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  const onStateChange = useCallback(state => {
    if (state === 'ended') {
      setPlaying(false);
      Alert.alert('video has finished playing!');
    }
  }, []);
  const togglePlaying = useCallback(() => {
    setPlaying(prev => !prev);
  }, []);
  const bioCottonnn = () => {
    setbioCottonnnModal(!isbioCottonnnModal);
  };
  const textilesModal = () => {
    settextilesModal(!istextilesModal);
  };
  const toggleqrdownloadmodal = () => {
    setTimeout(
      () => {
        setqrdownloadmodal(!qrdownloadmodal);
      },
      Platform.OS === 'ios' ? 300 : 0,
    );

  }
  const GreenWashesModal = () => {
    setTimeout(
      () => {
        setGreenWashesModal(!isGreenWashesModal);
      },
      Platform.OS === 'ios' ? 300 : 0,
    );

  };
  const [isMuted, setIsMuted] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const onShare = async (Url) => {
    try {
      const result = await Share.share({
        message: Url,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
        } else {
        }
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {
      alert(error.message);
    }
  };
  const toggleModal = () => {
    setTimeout(
      () => {
        setsizeModalVisible(!sizeModalVisible);
      },
      Platform.OS === 'ios' ? 300 : 0,
    );

  };
  const backButtonClick = () => {
    navigation.goBack()
  }
  const OpenFullImage = (img, index) => {
    let Images = []
    if (img !== null) {
      for (let index = 0; index < img.length; index++) {
        const element = img[index];
        let Image = { uri: config.contentUrl.concat("", element.filePath) }
        Images.push(Image)
      }
    }
    setImageIndex(index);
    setImages(Images);
    setIsVisible(true);
  }
  const OpenFullImage1 = (img) => {
    let Images = [{ uri: config.contentUrl.concat("", img) }]
    setImages(Images);
    setIsVisible(true);
  }
  const OpenFullImageSegment = (img) => {
    let Images = []
    if (img !== null) {
      for (let index = 0; index < img.length; index++) {
        const element = img[index];
        let Image = { uri: config.contentUrl.concat("", element.filePath) }
        Images.push(Image)
      }
    }
    setImagesSegment(Images);
    setIsVisibleSegment(true);
  }
  const OpenFullImagewithdock = (img) => {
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
  const renderItem = (item) => {
    return (
      <View style={styles.item}>
        <Text style={styles.textItem}>{item.label}</Text>
      </View>
    );
  };
  const GotoWebsite = () => {
    toggleqrdownloadmodal();
    // Linking.openURL('https://stt-temp.eagletechsolutions.uk/',)
  }
  const GotoSaveProduct = (ProductDetail) => {
    console.log("ProductDetail 306=>", ProductDetail)
    let ScanURL = Url
    // navigation.push('AddNew', { ScanURL, ProductDetail, SID });
    navigation.push('AddNew', { ProductDetail, SID, ScanURL });
  }
  const Complaintheproduct = () => {
    navigation.push('ComplainProduct', { ProductDetails, Url });
  };
  const ComplaintheproductError = () => {
    alert("This is your product")
  }
  const handelurl = (item) => {
    if (item.slice(0, 4) === 'http') {
      Linking.openURL(item);
    }
    else {
      Linking.openURL("https://" + item)
    }
  }
  const GetProductDetlis = (ProductIDObj) => {
    setselectCombinationID("")
    setPaused(false)
    if (ProductIDObj != null && ProductIDObj != "" && ProductIDObj != "undefined") {
      setViewLoading(true);
      if (user !== null && user !== "" && user !== undefined) {
        getMystuffByID(user?.id, ProductIDObj, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("resStuffDetalis=>", res.data)
            setViewLoading(false);
            setProductDetails(res?.data)
            if (CombinationID === null || CombinationID === "" || CombinationID === "undefined") {
              setispublis(res?.data?.isPublished)
            }
            if (CombinationID === null || CombinationID === "" || CombinationID === "undefined" || regullerPrice === 0) {
              setregullerPrice(res?.data?.regularPrice)
              setsellPrice(res?.data?.sellPrice)
            }
            SetIsRefresh(false)
            setarticleImage(res?.data?.articleImage);
            setarticleImagetemp(res?.data?.articleImage)
            if (res?.data?.aarticleProductSegment !== null && res?.data?.aarticleProductSegment.length > 0) {
              setaarticleProductSegment(res?.data?.aarticleProductSegment)
            }
            else {
              setaarticleProductSegment([])
            }
            if (res?.data?.attributeValueMappingList?.length > 0) {
              let Combinationdata = [];
              let MappingModel = {
                "value": "0",
                "label": "Select Combination"
              }
              Combinationdata.push(MappingModel)
              res?.data?.attributeValueMappingList.map((item) => {
                let lablename = "";
                let value = ""
                if (item.attributeValue1 != '' && item.attributeValue2 != '' && item.attributeValue3 != '' && item.attributeValue4 != '' && item.attributeValue5 != '') {
                  lablename = item.attributeValue1 + ' / ' + item.attributeValue2 + ' / ' + item.attributeValue3 + ' / ' + item.attributeValue4 + ' / ' + item.attributeValue5;
                  value = item._id;
                }
                else if (item.attributeValue1 != '' && item.attributeValue2 != '' && item.attributeValue3 != '' && item.attributeValue4 != '' && item.attributeValue5 === '') {
                  value = item._id;
                  lablename = item.attributeValue1 + ' / ' + item.attributeValue2 + ' / ' + item.attributeValue3 + ' / ' + item.attributeValue4;
                }
                else if (item.attributeValue1 != '' && item.attributeValue2 != '' && item.attributeValue3 != '' && item.attributeValue4 === '' && item.attributeValue5 === '') {
                  value = item._id;
                  lablename = item.attributeValue1 + ' / ' + item.attributeValue2 + ' / ' + item.attributeValue3;
                }
                else if (item.attributeValue1 != '' && item.attributeValue2 != '' && item.attributeValue3 === '' && item.attributeValue4 === '' && item.attributeValue5 === '') {
                  value = item._id;
                  lablename = item.attributeValue1 + ' / ' + item.attributeValue2;
                }
                else if (item.attributeValue1 != '' && item.attributeValue2 === '' && item.attributeValue3 === '' && item.attributeValue4 === '' && item.attributeValue5 === '') {
                  value = item._id;
                  lablename = item.attributeValue1;
                }
                let MappingModel = {
                  "value": value,
                  "label": lablename
                }
                Combinationdata.push(MappingModel)
              })
              console.log("Combinationdata", Combinationdata)
              setAttributeCombination(Combinationdata)
            }
            else {
              setAttributeCombination([])
            }
            if (CombinationID !== null && CombinationID !== undefined && CombinationID !== '') {
              res?.data.articleAttribute.map((variantItem, i) => {
                setAttributeValue(res?.data.articleAttribute)
              })
            }
            else {
              setAttributeValue(res?.data.articleAttribute)
            }
            if (res.data.relatedproduct.length > 0) {
              let relatedProduct = res.data.relatedproduct
              console.log("RelatedProductobj", relatedProduct)
              console.log("Pravejsfdshgbfjgh=>", ProductIDObj)
              let final = relatedProduct.filter(x => x.relatedproductID !== ProductIDObj)
              setRelatedProduct(final)
            }
          })
          .catch((err) => {
            console.log("error=>500", err)
            setViewLoading(false);
            SetIsRefresh(false)
          })
      }
      else {
        setViewLoading(false);
        SetIsRefresh(false)
      }
    }
    else { setViewLoading(false); }

  }
  const downloadHistory = (url) => {
    console.log('fgbdhgUrl', url)
    let Url = baseURL + url.filePath
    const { config, fs } = RNFetchBlob;

    let PictureDir = Platform.OS == 'ios'
      ? fs.dirs.DocumentDir
      : fs.dirs.DownloadDir;
    let date = new Date();
    // let options = {
    //   fileCache: true,
    //   addAndroidDownloads: {
    //     //Related to the Android only
    //     useDownloadManager: true,
    //     notification: true,
    //     mediaScannable: true,
    //     path: PictureDir + '/' + url.originalFileName,
    //     description: url.originalFileName,
    //   },
    // };
    let configfb = {
      fileCache: true,
      useDownloadManager: true,
      notification: true,
      mediaScannable: true,
      path: PictureDir + '/' + url.originalFileName,
      title: url.originalFileName,
    }
    const options = Platform.select({
      ios: {
        fileCache: true,
        title: configfb.title,
        path: configfb.path,
        // appendExt: 'pdf',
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
        "ios" === Platform.OS ? Toast.show('Download Successfully', Toast.LONG) : ToastAndroid.show('Download Successfully', ToastAndroid.LONG);
      });
  }
  const downloadHistorydoc = (url) => {
    console.log('fgbdhgUrl', url)
    if (url?.documentPath?.length > 0 && url?.documentPath !== "/FilesUpload/fe66e0a5-bb21-4d7a-9b60-1d5832b1af01noimage.png") {
      let Url = baseURL + url.documentPath
      const { config, fs } = RNFetchBlob;

      let PictureDir = Platform.OS == 'ios'
        ? fs.dirs.DocumentDir
        : fs.dirs.DownloadDir;
      let date = new Date();
      // let options = {
      //   fileCache: true,
      //   addAndroidDownloads: {
      //     //Related to the Android only
      //     useDownloadManager: true,
      //     notification: true,
      //     mediaScannable: true,
      //     path: PictureDir + '/' + url.originalFileName,
      //     description: url.originalFileName,
      //   },
      // };
      let configfb = {
        fileCache: true,
        useDownloadManager: true,
        notification: true,
        mediaScannable: true,
        path: PictureDir + '/' + url.originalFileName,
        title: url.originalFileName,
      }
      const options = Platform.select({
        ios: {
          fileCache: true,
          title: configfb.title,
          path: configfb.path,
          // appendExt: 'pdf',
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
          "ios" === Platform.OS ? Toast.show('Download Successfully', Toast.LONG) : ToastAndroid.show('Download Successfully', ToastAndroid.LONG);
        });
    }
    else {
      "ios" === Platform.OS ? Toast.show('Document not avilable', Toast.LONG) : ToastAndroid.show('Document not avilable', ToastAndroid.LONG);
    }
  }
  const Certificatedownload = (url) => {
    console.log('fgbdhgUrldocument', url)
    if (url?.documentPath?.length > 0 && url?.documentPath !== "/FilesUpload/fe66e0a5-bb21-4d7a-9b60-1d5832b1af01noimage.png") {
      let Url = baseURL + url.documentPath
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
        path: PictureDir + '/' + url.name + ".pdf",
        title: url.name + ".pdf",
      }
      const options = Platform.select({
        ios: {
          fileCache: true,
          title: configfb.title,
          path: configfb.path,
          // appendExt: 'pdf',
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
          "ios" === Platform.OS ? Toast.show('Download Successfully', Toast.LONG) : ToastAndroid.show('Download Successfully', ToastAndroid.LONG);
        });
    }
    else {
      "ios" === Platform.OS ? Toast.show('Document not avilable', Toast.LONG) : ToastAndroid.show('Document not avilable', ToastAndroid.LONG);
    }
  }
  // const onQrcodeDownload = async () => {
  //   try {
  //     const { config, fs } = RNFetchBlob;
  //     let PictureDir = Platform.OS == 'ios' ? fs.dirs.DocumentDir : fs.dirs.DownloadDir;
  //     const file_path = PictureDir + `/Qrcode_${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
  //     svgitem.toDataURL((data) => {
  //       console.log("data ", data)
  //       fs.createFile(file_path, data, 'base64')
  //         .then((rep) => {
  //           console.log('res -> ', JSON.stringify(rep));
  //           "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG);
  //           toggleqrdownloadmodal()
  //         })
  //         .catch((error) => {
  //           console.log("error-303", JSON.stringify(error))
  //         });
  //     });

  //   } catch (error) {
  //     console.log("error=", error)
  //   }

  // }
  const onQrcodeDownload = async () => {
    try {
      const { config, fs } = RNFetchBlob;
      let PictureDir = Platform.OS == 'ios' ? fs.dirs.DocumentDir : fs.dirs.DownloadDir;
      const file_path = PictureDir + `/Qrcode_${moment(new Date()).format('DD_MM_YYYY_h_mm_ss')}.jpg`
      svgitem.toDataURL((data) => {
        RNFS.writeFile(file_path, data, 'base64')
          .then(() =>
            "ios" === Platform.OS ? Toast.show('QRCode saved', Toast.LONG) : ToastAndroid.show('QRCode saved', ToastAndroid.LONG));
        toggleqrdownloadmodal();
      });

    } catch (error) {
      console.log("error=", error)
    }

  }
  const GetProductByCombination = (CombinationID) => {
    if (CombinationID != null && CombinationID != "" && CombinationID != "undefined") {
      // console.log("ProductIDObj=>", CombinationID)
      setViewLoading(true);
      // if (user !== null && user !== "" && user !== undefined) {
      //   console.log("user=>", user?.id)
      getMystuffWithoutByID(CombinationID, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("GetProductByCombination 424=>", res.data)
          // setViewLoading(false);
          setselectCombinationID(CombinationID)
          setCombinationdetails(res?.data)
          setregullerPrice(res?.data?.price)
          setsellPrice(0)
          setispublis(res?.data?.isPublished)
          SetIsRefresh(false)
          // console.log('ProductDetails', ProductDetails)
        })
        .catch((err) => {
          console.log(err)
          SetIsRefresh(false)
        })
    }
    //   else {
    //     setViewLoading(false);
    //     SetIsRefresh(false)
    //   }
    // }
    // else { setViewLoading(false); }

  }
  const _onselecttext = () => {
    let retval = "Select Combination";
    ProductDetails?.articleAttribute.map((variantItem, i) => {
      if (i === 0) {
        retval = retval + " " + variantItem.attributeName
      }
      else {
        retval = retval + " / " + variantItem.attributeName
      }

    })
    return retval;

  }
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 10,
    alignItems: "center",
    borderRadius: 10,
  };
  const selectvariant = (event) => {
    console.log("EventValue===>", event)
    let articleImage1 = [...articleImage]
    if (event.value !== "0") {
      setselectCombinationID(event.value)
      let variantvaluemapping = ProductDetails?.attributeValueMappingList.find(x => x._id === event.value);
      if (variantvaluemapping !== undefined && variantvaluemapping !== null && variantvaluemapping !== "") {
        let temp = [];
        let variant = {
          "filePath": variantvaluemapping?.attributeImagePath ? variantvaluemapping?.attributeImagePath : null
        }
        console.log("variantFilePath===>", variant)
        temp.push(variant)
        setregullerPrice(variantvaluemapping?.price ? variantvaluemapping?.price : null)
        setsellPrice(0)
        setTimeout(() => {
          setarticleImage(temp);
        }, 300);
      }

    }
    else {
      setarticleImage(articleImagetemp);
      setselectCombinationID("")
    }

  }
  const getVideoId = (item) => {
    var regex = /[?&]([^=#]+)=([^&#]*)/g,
      params = {},
      match;
    while ((match = regex.exec(item))) {
      params[match[1]] = match[2]
      // console.log(match[1], match[2])
    }
    const { v } = params
    // console.log("VideoId=>", v)
    return v

  }
  const VideoUrlEntry = (item) => {
    let temp = item
    console.log("temp=>", temp)
    setVideoUrl(item)
  }
  const onRefresh = React.useCallback(() => {
    GetProductDetlis(ProductID)
  }, []);


  const [height, setHeight] = useState(0);
  const webViewScript = `
    setTimeout(function() { 
      window.ReactNativeWebView.postMessage(document.documentElement.scrollHeight); 
    }, 500);
    true; // note: this is required, or you'll sometimes get silent failures
  `;
  const HTML = `
  <!DOCTYPE html>\n
  <html>
    <head>
      <title>Context Menu</title>
      <meta http-equiv="content-type" content="text/html; charset=utf-8">
      <meta name="viewport" content="width=320, user-scalable=no">
      <style type="text/css">
      html{
        padding: 10px 10px;
      }
      body{
        font-size:10px;
        background-color:transparent;
     
      }
      .image.image_resized {
        max-width: 100%;
        display: block;
        box-sizing: border-box;
      }
      
     .image.image_resized img {
        width: 100%;
      }
    .image.image_resized>figcaption {
        display: block;
      }
      .image-style-align-left,
       .image-style-align-right {
        clear: none;
      }
      .image-style-align-right {
        float: right;
      }
     .image-style-align-left {
        float: left;
      }
p+.image-style-align-left,
 p+.image-style-align-right,
p+.image-style-side {
  margin-top: 0;
}

.image-inline.image-style-align-left,
.image-inline.image-style-align-right {
  margin-top: 10px;
  margin-bottom: 10px;
}

.image-inline.image-style-align-left {
  margin-right: 0px  ;
}
.table {
  margin: 0.9em auto;
  display: block;
  overflow-x: auto;
}
.table table {
  border-collapse: collapse;
  border-spacing: 0;
  width: 100%;
  height: 100%;
  border: 1px double hsl(0, 0%, 70%);
}
.table table td,
.table table th {
  min-width: 2em;
  padding: .4em;
  border: 1px solid hsl(0, 0%, 75%);
}
.table table th {
  font-weight: bold;
  background: hsla(0, 0%, 0%, 5%);
}
[dir="rtl"] .table th {
  text-align: right;
}
[dir="ltr"] .table th {
  text-align: left;
}
.table>figcaption {
  display: table-caption;
  caption-side: top;
  word-break: break-word;
  text-align: center;
  padding: .6em;
  font-size: .75em;
  outline-offset: -1px;
}
.table .ck-table-resized {
  table-layout: fixed;
}
.table table {
  overflow: hidden;
}
.table td,
.table th {
  position: relative;
}
      </style>
     
    </head>
    <body>
     ${ProductDetails?.shortDescription}
    </body>
  </html>
  `;


  const onError = ({ nativeEvent }) =>
    console.error('WebView error: ', nativeEvent);

  const onMessage = event => {
    const { data } = event.nativeEvent;
    let messageData;
    // maybe parse stringified JSON
    try {
      messageData = JSON.parse(data);
    } catch (e) {
      console.log(e.message);
    }
    if (typeof messageData === 'object') {
      const { url } = messageData;
      // check if this message concerns us
      if (url && url.startsWith('http')) {
        Linking.openURL(url).catch(error =>
          console.error('An error occurred', error),
        );
      }
    }
  };


  const onWidthLoadStart = () => console.log('width on load start');

  const onWidthLoad = () => console.log('width on load');

  const onWidthLoadEnd = () => console.log('width on load end');
  const onShouldStartLoadWithRequest = result => {
    console.log(result);
    return true;
  };

  const inlineBodyStyle = `
    body {
        display:inline-block;
    }
`;

  const [{ widthStyle, heightStyle }, setStyle] = useState({
    heightStyle: null,
    widthStyle: inlineBodyStyle,
  });

  const [{ widthScript, heightScript }, setScript] = useState({
    heightScript: autoDetectLinkScript,
    widthScript: null,
  });
  const autoDetectLinkScript = `
  (function() {
    var links = document.querySelectorAll('a[href]');
    if (links) {
      for (var index = 0; index < links.length; index++) {
        links[index].addEventListener('click', function(event) {
          event.preventDefault();
          window.ReactNativeWebView.postMessage(JSON.stringify({ url: this.href }));
        });
      }
    }
  })();
  `;

  const [widthSize, setWidthSize] = useState({ height: 0, width: 0 });
  return (
    <>
      <SafeAreaView style={MainStyle.safeAreaView}>
        <Loader visible={viewLoading} />
        {viewLoading === false ?
          ispublis === true ?
            <ScrollView
              refreshControl={
                <RefreshControl
                  // enabled={true}
                  refreshing={isRefresh}
                  onRefresh={onRefresh}
                />
              }>
              <View style={styles.container}>
                <View style={styles.header}>
                  <Ripple
                    onPress={backButtonClick}
                    style={styles.backarrow}>
                    <AntDesign name="arrowleft" size={21} color={Color.black} />
                  </Ripple>
                  {/* <View>
                  <View style={styles.icontext}>
                    <Text style={styles.text}> Product information</Text>
                  </View>
                </View> */}
                  <View style={styles.searchicons}>
                    <TouchableOpacity></TouchableOpacity>
                  </View>
                </View>
                {isMobileApp !== "true" ?
                  <View style={styles.mainContainer}>
                    {ProductDetails?.isArticleImageDisplay === true ?
                      <View style={styles.center1}>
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

                            Combinationdetails === null || Combinationdetails === undefined || Combinationdetails === "" ?
                              articleImage?.map((itemsObj1, index) => (
                                // console.log("itemsObj1===>", itemsObj1),
                                //   console.log("itemfull", baseURL + itemsObj1.filePath),
                                <View>
                                  {
                                    (itemsObj1?.filePath) ?
                                      <TouchableOpacity
                                        onPress={(e) => { OpenFullImage(articleImage, index) }}
                                      >
                                        <View style={styles.slide1}>
                                          <Image
                                            source={{ uri: baseURL + itemsObj1.filePath }}
                                            //source={{ uri: "https://stt-api-stage.eagletechsolutions.uk//FilesUpload/81763a5f-d720-4079-ac52-ce68a3917382.jfif" }}
                                            style={styles.dealImage}
                                          />
                                        </View>
                                      </TouchableOpacity>
                                      : <TouchableOpacity>
                                        <View style={styles.slide1}>
                                          <Image
                                            source={require('../assets/Images/NoImages.png')}
                                            style={styles.dealImage}
                                          />
                                        </View>
                                      </TouchableOpacity>
                                  }
                                  {/* <TouchableOpacity onPress={() => { OpenFullImage(articleImage, index) }}>
                                <View style={styles.slide1}>
                                  <Image
                                    source={{ uri: baseURL + itemsObj1.filePath }}
                                    style={styles.dealImage}
                                  />
                                </View>
                              </TouchableOpacity> */}
                                  <ImageView
                                    images={images}
                                    imageIndex={currentImageIndex}
                                    presentationStyle="overFullScreen"
                                    visible={isVisible}
                                    onRequestClose={onRequestClose}
                                  />
                                </View>

                              ))
                              :
                              <View>
                                {
                                  (Combinationdetails?.attributeImagePath) ?
                                    <TouchableOpacity onPress={() => { OpenFullImage1(Combinationdetails.attributeImagePath) }}>
                                      {console.log('Combinationdetails.attributeImagePath', Combinationdetails.attributeImagePath)}
                                      <View style={styles.slide1}>
                                        <Image
                                          source={{ uri: config.contentUrl.concat("", Combinationdetails.attributeImagePath) }}
                                          style={styles.dealImage}
                                        />
                                      </View>
                                    </TouchableOpacity>
                                    : <>
                                      <TouchableOpacity>
                                        <View style={styles.slide1}>
                                          <Image
                                            source={require('../assets/Images/NoImages.png')}
                                            style={styles.dealImage}
                                          />
                                        </View>
                                      </TouchableOpacity>
                                    </>
                                }
                                {/* <TouchableOpacity onPress={() => { OpenFullImage1(Combinationdetails.attributeImagePath) }}>
                              <View style={styles.slide1}>
                                <Image
                                  source={{ uri: config.contentUrl.concat("", Combinationdetails.attributeImagePath) }}
                                  style={styles.dealImage}
                                />
                              </View>
                            </TouchableOpacity> */}
                                <ImageView
                                  images={images}
                                  imageIndex={0}
                                  presentationStyle="overFullScreen"
                                  visible={isVisible}
                                  onRequestClose={onRequestClose}
                                />
                              </View>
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
                              onPress={() => { onShare(Url) }}>
                              <MaterialCommunityIcons name="share-variant" size={20} color={Color.black} />
                            </TouchableOpacity>
                          </View>
                          {/* <View style={styles.editiconbtn}>
                        {ProductDetails?.isMyWishList !== true ?
                          <TouchableOpacity
                            onPress={() => {
                              // OnHeartClickMyStuffItem(ProductDetails),
                              setWishlist(!Wishlist)
                            }}>
                            <MaterialCommunityIcons
                              name={Wishlist ? 'heart' : 'heart-outline'}
                              size={20}
                              color={Color.pink} />
                          </TouchableOpacity>
                          : <TouchableOpacity
                            onPress={() => {
                              // OnHeartClickMyStuffItem(ProductDetails),
                              setWishlist(!Wishlist)
                            }}>
                            <MaterialCommunityIcons
                              name={Wishlist ? 'heart-outline' : 'heart'}
                              size={20}
                              color={Color.pink} />
                          </TouchableOpacity>
                        }
                      </View> */}
                          <View style={styles.editiconbtn}>
                            <TouchableOpacity onPress={(e) => { GotoSaveProduct(ProductDetails) }}>
                              <MaterialCommunityIcons name="wallet" size={20} color={Color.themeColor} />
                            </TouchableOpacity>
                          </View>
                          {/* <View style={styles.editiconbtn}>
                        <TouchableOpacity
                          onPress={() => console.log("Pressed")}>
                          <FontAwesome name="qrcode" size={20} color={Color.greybtn} />
                        </TouchableOpacity>
                      </View> */}
                          <View style={styles.editiconbtn}>
                            <TouchableOpacity
                              onPress={() => { toggleModal(); closePopover(); }}
                            >
                              {/* <Image
                            source={require('../assets/Images/size-chart-icon.jpg')}
                            style={styles.tableicon}
                          /> */}
                              <FontAwesome name="file-text" size={20} color={Color.themeblue} />
                            </TouchableOpacity>
                          </View>

                        </Popover>

                      </View>
                      : <></>}
                    <View style={styles.TopContent}>
                      <View style={styles.row}>
                        <View style={styles.maintitlecontainer}>

                          {ProductDetails?.isNameAndCatDisplay === true && ProductDetails?.articleName?.length > 0 ?
                            <Text style={styles.maintitle}>{ProductDetails?.articleName}</Text>
                            : <></>}

                          {ProductDetails?.isPriceDisplay === true ?
                            <View style={styles.row}>
                              {sellPrice !== 0 ?
                                <>
                                  <Text style={styles.pricevalue}> {ProductDetails?.currencyDetail?.otherName} {regullerPrice}</Text>
                                  <Text style={styles.pricevalueSell}> {ProductDetails?.currencyDetail?.otherName} {sellPrice}</Text>
                                </>
                                :
                                <Text style={styles.pricevalueSell}> {ProductDetails?.currencyDetail?.otherName} {regullerPrice}</Text>
                              }
                            </View>
                            : <></>}
                        </View>
                        {ProductDetails?.userDetail.isPublishedLogo === true && ProductDetails?.productLogoPath?.length > 0 ?
                          <TouchableOpacity>
                            <View style={styles.logoWrapper}>
                              <Image
                                // source={require('../assets/Images/complogo.jpg')}
                                // source={{ uri: config.contentUrl + ProductDetails?.productLogoPath }}
                                source={{ uri: baseURL + ProductDetails?.productLogoPath }}
                                style={styles.compLogoImg}
                              />
                            </View>
                          </TouchableOpacity>
                          : <></>}
                      </View>
                      {/* {ProductDetails?.isArticleTypeDisplay === true ?
                    <View style={styles.textboxvontainer}>
                      {ProductDetails?.articleAttribute !== null ? ProductDetails?.articleAttribute.map((Attribute, i) => (
                        <View style={{ width: '48%' }}>
                          <Text style={styles.sizeText}>{Attribute.attributeName}</Text>
                          <Dropdown
                            style={styles.Textbox}
                            containerStyle={styles.containerStyle}
                            // style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            selectedTextProps={false}
                            data={Attribute?.articleAttributeValue}
                            // data={AttributeValue}
                            search={false}
                            maxHeight={200}
                            labelField="value"
                            valueField="label"
                            placeholder={!isColor ? 'Select item' : '...'}
                            searchPlaceholder="Search..."
                            value={color}
                            // onFocus={() => setIsColor(true)}
                            // onBlur={() => setIsColor(false)}
                            renderItem={renderItem}
                            onChange={item => {
                              renderItem
                              setIsColor(false);
                            }}

                          />

                        </View>
                      )) : <></>}


                    </View>
                    : <></>} */}
                      {
                        ProductDetails?.isArticleTypeDisplay === true ?
                          AttributeCombination.length > 0 ?
                            <>
                              <Text style={styles.sizeText}>{_onselecttext()}</Text>
                              <Dropdown
                                disable={Combinationdetails !== null ? true : false}
                                style={styles.Textbox}
                                containerStyle={styles.containerStyle}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                inputSearchStyle={styles.inputSearchStyle}
                                iconStyle={styles.iconStyle}
                                selectedTextProps={false}
                                data={AttributeCombination}
                                search={false}
                                maxHeight={200}
                                labelField="label"
                                valueField="value"
                                // placeholder={!isColor ? 'Select item' : '...'}
                                // searchPlaceholder="Search..."
                                value={selectCombinationID}
                                renderItem={renderItem}
                                onChange={item => {
                                  // setCombinationID(item.value)
                                  selectvariant(item)
                                }}

                              />
                            </>
                            : <></>
                          : <></>}

                      <View style={styles.flex1}>
                        <Modal isVisible={sizeModalVisible}>
                          <View style={styles.bgModal}>
                            <TouchableOpacity
                              style={styles.posclose}
                              onPress={toggleModal}>
                              <AntDesign
                                name="closecircle"
                                size={24}
                                color={Color.black}
                              />
                            </TouchableOpacity>

                            <Text style={styles.ModalTitle}>Size Table</Text>
                            {ProductDetails?.isSizeTabelDisplay === true ?
                              ProductDetails?.sizeTabel !== null && ProductDetails?.sizeTabel !== undefined && ProductDetails?.sizeTabel !== "" ?
                                <Image
                                  // source={require('../assets/Images/TshirtSize.png')}
                                  resizeMode='contain'
                                  source={{ uri: baseURL + ProductDetails?.sizeTabel }}
                                  style={styles.tshirtsize}
                                />
                                :
                                <Image
                                  source={require('../assets/Images/NoImages.png')}
                                  style={styles.tshirtsize}
                                />
                              :
                              <Text style={styles.errorText}>Size Table Is Not Published</Text>
                            }
                          </View>
                        </Modal>

                      </View>

                    </View>
                    <View style={styles.btnMaincontainer}>
                      {/* <View style={styles.btncontainer}>
                    {ProductDetails?.isMyWishList !== true ?
                      <HorizontalButton
                        title={'Wishlist'}
                        height={85}
                        icon={Wishlist ? 'heart' : 'heart-outline'}
                        backgroundColor={Wishlist ? Color.pink : Color.white}
                        color={Wishlist ? Color.white : Color.pink}
                        onPress={(e) => {
                          //  OnHeartClickMyStuffItem(ProductDetails),
                          setWishlist(!Wishlist)
                        }}
                      />
                      : <HorizontalButton
                        title={'Wishlist'}
                        height={85}
                        icon={Wishlist ? 'heart-outline' : 'heart'}
                        backgroundColor={Wishlist ? Color.white : Color.pink}
                        color={Wishlist ? Color.pink : Color.white}
                        onPress={(e) => {
                          //  OnHeartClickMyStuffItem(ProductDetails),
                          setWishlist(!Wishlist)
                        }}
                      />

                    }
                  </View> */}
                      <View style={styles.btncontainer}>
                        <HorizontalButton
                          title={'Save'}
                          height={80}
                          icon={'wallet'}
                          backgroundColor={Color.white}
                          color={Color.themeColor}
                          onPress={(e) => { GotoSaveProduct(ProductDetails) }}
                        />
                      </View>
                      <View style={styles.btncontainer}>
                        <HorizontalButton
                          title={'Share'}
                          height={80}
                          icon={sharehidePass ? 'share-variant' : 'share-variant'}
                          backgroundColor={sharehidePass ? Color.white : Color.greybtn}
                          color={sharehidePass ? Color.greybtn : Color.white}
                          onPress={() => { onShare(Url) }}
                        />
                      </View>
                      <View style={styles.btncontainer}>
                        <HorizontalButton
                          title={'Qr Code'}
                          height={80}
                          icon={'qrcode'}
                          backgroundColor={Color.white}
                          color={Color.black}
                          onPress={() => { GotoWebsite(), {} }}
                        />
                      </View>
                    </View>
                    <View style={[styles.shortDescriptionContainer, { flex: 1, alignItems: 'center' }]}>
                      {/* <WebView
                        ref={webviewRef}
                        style={{ width: '100%', height: '100%' }}
                        source={{ html: HTML }}
                        automaticallyAdjustContentInsets={true}
                        onCustomMenuSelection={(webViewEvent) => {
                          const { label, key, selectedText } = webViewEvent.nativeEvent;
                          setSelectionInfo(webViewEvent.nativeEvent)
                          // clearing the selection by sending a message. This would need a script on the source page to listen to the message.
                          webviewRef.current?.postMessage(JSON.stringify({ what: 'clearSelection' }))
                        }}
                      /> */}
                      {
                        ProductDetails?.isShortDescriptionDisplay == true && ProductDetails?.shortDescription !== null && ProductDetails?.shortDescription !== undefined && ProductDetails?.shortDescription !== "" ?
                          <AutoHeightWebView
                            onHeightUpdated={height => console.log(height)}
                            hasIframe={true}
                            /*
                            if set to false may cause some layout issues (width of container not fit for screen) on android
                            if set to true may cause some layout issues (smaller font size) on iOS
                            */
                            // scalesPageToFit={Platform.OS === 'android' ? true : false}
                            enableBaseUrl={true}
                            heightOffset={1}
                            style={{ width: Dimensions.get('window').width - 15, marginTop: 35, opacity: 0.99, minHeight: 1 }}
                            enableAnimation={true}
                            animationDuration={255}
                            source={{ html: HTML }}
                            files={[{
                              href: 'cssfileaddress',
                              type: 'text/css',
                              rel: 'stylesheet'
                            }]}
                            customScript={`document.body.style.background = 'transparent';`}
                            onError={() => console.log('on error')}
                            onLoad={() => console.log('on load')}
                            onLoadStart={() => console.log('on load start')}
                            onLoadEnd={() => console.log('on load end')}
                            // only on iOS
                            onShouldStartLoadWithRequest={result => {
                              console.log(result)
                              return true;
                            }}
                            customStyle={` p { font-size: 12px; } `}
                          />
                          : <></>
                      }
                      {/* <WebView
                        source={{ html: HTML }}
                        automaticallyAdjustContentInsets={true}
                        scrollEnabled={false}
                        onMessage={event => {
                          console.log('event.nativeEvent.data', event.nativeEvent.data)
                          setHeight(parseInt(event.nativeEvent.data));
                        }}
                        style={{
                          height: height,
                          backgroundColor:'red'
                        }}
                        javaScriptEnabled={true}
                        injectedJavaScript={webViewScript}
                        domStorageEnabled={true}
                        useWebKit={true}
                      /> */}
                      {/* {ProductDetails?.isShortDescriptionDisplay==true&&ProductDetails?.shortDescription !== null && ProductDetails?.shortDescription !== undefined && ProductDetails?.shortDescription !== "" ?
                        <RenderHtml
                          contentWidth={contentWidth}
                          // source={{ html: ProductDetails?.shortDescription }}
                          source={{ html: ProductDetails?.shortDescription }}
                        />
                        : <Text style={styles.DetailParagraph}></Text>} */}
                    </View>
                    <View>
                      <Surface style={styles.surface}>
                        <List.Section style={styles.bgExpandBox}>
                          <View>
                            {
                              ProductDetails?.isArticleDescriptionDisplay ?
                                aarticleProductSegment.map((ListDetails, index) => (
                                  // console.log("ListDetails=>",ListDetails),
                                  (ListDetails.articleSegmentImageList.length > 0 || ListDetails.articleVideoList.length > 0 || ListDetails.articleDocumentList.length > 0 || ListDetails.articleExternalLinkList.length > 0 || ListDetails.description?.length > 0) ?
                                    <List.Accordion
                                      eventKey={index}
                                      title={ListDetails.title}
                                      titleNumberOfLines={2}
                                      onPress={() => toggleHandler(ListDetails)}
                                      // style={[styles.ExpandBox, styles.mb10, { borderColor: toggleValue === index ? '#00acac' : Color.black }, { borderWidth: toggleValue === index ? 2 : 0 }]}
                                      // titleStyle={[styles.ExpandTitle, { color: toggleValue === index ? '#00acac' : Color.black }]}
                                      // onPress={() => toggleHandler(index)}
                                      style={[styles.ExpandBox, styles.mb10, { borderColor: ListDetails?.isDeleted === true ? '#00acac' : Color.black }, { borderWidth: ListDetails?.isDeleted === true ? 2 : 0 }]}
                                      titleStyle={[styles.ExpandTitle, { color: ListDetails?.isDeleted === true ? '#00acac' : Color.black }]}
                                      expanded={ListDetails?.isDeleted === true ? true : false}>
                                      {ListDetails.isArticleSegmentImageDisplay === true && ListDetails.articleSegmentImageList?.length > 0 ?
                                        <View style={styles.center1}>
                                          <Swiper
                                            style={styles.wrapper1}
                                            index={0}
                                            showsPagination={true}
                                            activeDotColor="yellow"
                                            automaticallyAdjustContentInsets={true}
                                            scrollsToTop={true}
                                            dotStyle={{
                                              width: 10,
                                              height: 10,
                                              borderRadius: 15,
                                              marginHorizontal: 10,
                                              padding: 0,
                                              margin: 0,
                                            }}>
                                            {
                                              ListDetails.articleSegmentImageList !== null ?
                                                ListDetails.articleSegmentImageList.map((accordionimagelist) => (
                                                  <View>
                                                    <TouchableOpacity onPress={() => { OpenFullImageSegment(ListDetails.articleSegmentImageList) }}>
                                                      <View style={styles.slide1}>
                                                        <Image
                                                          source={{ uri: config.contentUrl.concat("", accordionimagelist.filePath) }}
                                                          style={styles.dealImage1}
                                                        />
                                                      </View>
                                                    </TouchableOpacity>
                                                    <ImageView
                                                      images={imagesSegment}
                                                      imageIndex={0}
                                                      presentationStyle="overFullScreen"
                                                      visible={isVisibleSegment}
                                                      onRequestClose={onRequestCloseSegment}
                                                    />
                                                  </View>
                                                ))
                                                : <><Image source={require('../assets/Images/Product/prod-1.png')} style={styles.dealImage1}
                                                /></>}
                                          </Swiper>
                                        </View>
                                        : <></>}
                                      {ListDetails.isArticleSegmentDescriptionDisplay === true && ListDetails?.description?.length > 0 ?
                                        <View style={styles.DescWrapper}>
                                          {ListDetails.description !== null && ListDetails.description !== undefined && ListDetails.description !== "" ?
                                            // <RenderHtml
                                            //   source={{ html: ListDetails?.description }}
                                            // />
                                            <AutoHeightWebView
                                              onHeightUpdated={height => console.log(height)}
                                              hasIframe={true}
                                              /*
                                              if set to false may cause some layout issues (width of container not fit for screen) on android
                                              if set to true may cause some layout issues (smaller font size) on iOS
                                              */
                                              // scalesPageToFit={Platform.OS === 'android' ? true : false}
                                              enableBaseUrl={true}
                                              heightOffset={1}
                                              style={{ width: Dimensions.get('window').width - 15, marginTop: 35, opacity: 0.99, minHeight: 1 }}
                                              enableAnimation={true}
                                              animationDuration={255}
                                              source={{
                                                html: `
                                            <!DOCTYPE html>\n
                                            <html>
                                              <head>
                                                <title>Context Menu</title>
                                                <meta http-equiv="content-type" content="text/html; charset=utf-8">
                                                <meta name="viewport" content="width=320, user-scalable=no">
                                                <style type="text/css">
                                                html{
                                                  padding: 10px 10px;
                                                }
                                                body{
                                                  font-size:10px;
                                                  background-color:transparent;
                                               
                                                }
                                                .image.image_resized {
                                                  max-width: 100%;
                                                  display: block;
                                                  box-sizing: border-box;
                                                }
                                                
                                               .image.image_resized img {
                                                  width: 100%;
                                                }
                                              .image.image_resized>figcaption {
                                                  display: block;
                                                }
                                                .image-style-align-left,
                                                 .image-style-align-right {
                                                  clear: none;
                                                }
                                                .image-style-align-right {
                                                  float: right;
                                                }
                                               .image-style-align-left {
                                                  float: left;
                                                }
                                          p+.image-style-align-left,
                                           p+.image-style-align-right,
                                          p+.image-style-side {
                                            margin-top: 0;
                                          }
                                          
                                          .image-inline.image-style-align-left,
                                          .image-inline.image-style-align-right {
                                            margin-top: 10px;
                                            margin-bottom: 10px;
                                          }
                                          
                                          .image-inline.image-style-align-left {
                                            margin-right: 0px  ;
                                          }
                                          .table {
                                            margin: 0.9em auto;
                                            display: block;
                                            overflow-x: auto;
                                          }
                                          .table table {
                                            border-collapse: collapse;
                                            border-spacing: 0;
                                            width: 100%;
                                            height: 100%;
                                            border: 1px double hsl(0, 0%, 70%);
                                          }
                                          .table table td,
                                          .table table th {
                                            min-width: 2em;
                                            padding: .4em;
                                            border: 1px solid hsl(0, 0%, 75%);
                                          }
                                          .table table th {
                                            font-weight: bold;
                                            background: hsla(0, 0%, 0%, 5%);
                                          }
                                          [dir="rtl"] .table th {
                                            text-align: right;
                                          }
                                          [dir="ltr"] .table th {
                                            text-align: left;
                                          }
                                          .table>figcaption {
                                            display: table-caption;
                                            caption-side: top;
                                            word-break: break-word;
                                            text-align: center;
                                            padding: .6em;
                                            font-size: .75em;
                                            outline-offset: -1px;
                                          }
                                          .table .ck-table-resized {
                                            table-layout: fixed;
                                          }
                                          .table table {
                                            overflow: hidden;
                                          }
                                          .table td,
                                          .table th {
                                            position: relative;
                                          }
                                                </style>
                                               
                                              </head>
                                              <body>
                                               ${ListDetails?.description}
                                              </body>
                                            </html>
                                            ` }}
                                              files={[{
                                                href: 'cssfileaddress',
                                                type: 'text/css',
                                                rel: 'stylesheet'
                                              }]}
                                              customScript={`document.body.style.background = 'transparent';`}
                                              onError={() => console.log('on error')}
                                              onLoad={() => console.log('on load')}
                                              onLoadStart={() => console.log('on load start')}
                                              onLoadEnd={() => console.log('on load end')}
                                              // only on iOS
                                              onShouldStartLoadWithRequest={result => {
                                                console.log(result)
                                                return true;
                                              }}
                                              customStyle={` p { font-size: 12px; } `}
                                            />
                                            : <Text style={styles.DetailParagraph}></Text>}
                                        </View>
                                        : <></>}
                                      <View style={{ paddingBottom: 10 }}>
                                        {ListDetails.isArticleSegmentVideoDisplay === true && ListDetails.articleVideoList?.length > 0 ?
                                          <View style={styles.mb10}>
                                            <List.Accordion
                                              title="Know more"
                                              style={[styles.ExpandSubBox, { borderColor: index === 0 ? expanded0 === true ? '#888' : Color.black : expanded === true ? '#888' : Color.black }, { borderWidth: index === 0 ? expanded0 === true ? 2 : 0 : expanded === true ? 2 : 0 }]}
                                              expanded={index === 0 ? expanded0 : expanded}
                                              onPress={() => handlePress(index)}
                                              titleStyle={[styles.ExpandSubTitle, { color: index === 0 ? expanded0 === true ? '#888' : Color.black : expanded === true ? '#888' : Color.black }]}>
                                              <View style={styles.KnowMoreWraper}>
                                                <View style={styles.KnowMoreRow}>
                                                  {
                                                    ListDetails.articleVideoList !== null ?
                                                      ListDetails.articleVideoList.map((accordionVideotlist) => (
                                                        // console.log('accordionlistimageurl', accordionVideotlist),
                                                        accordionVideotlist.isYouTubeLink === false ?
                                                          <View style={styles.width50}>
                                                            <Video
                                                              ref={videoPlay}
                                                              source={{ uri: baseURL + accordionVideotlist?.filePath }}
                                                              style={styles.KnowMoreImg}
                                                              resizeMode={'cover'}
                                                              muted={true}
                                                              onLoad={() => { setPaused(true) }}
                                                              paused={ispaused}
                                                            />
                                                            <Text numberOfLines={2} style={styles.KnowMoreTitleVideo}>
                                                              {accordionVideotlist.originalFileName}
                                                            </Text>
                                                            <TouchableOpacity
                                                              style={styles.YoutubeModal}
                                                              onPress={() => { GreenWashesModal(), setVideoUrl(accordionVideotlist) }}>
                                                              <Ionicons
                                                                name="ios-logo-youtube"
                                                                size={35}
                                                                color="#FF0000"
                                                              />
                                                            </TouchableOpacity>
                                                          </View>
                                                          :
                                                          <View style={styles.width50}>
                                                            <Image source={{ uri: `https://i.ytimg.com/vi/${getVideoId(accordionVideotlist.youTubeLink)}/hqdefault.jpg` }} style={styles.KnowMoreImg}
                                                            />
                                                            <Text numberOfLines={2} style={styles.KnowMoreTitleVideo}>
                                                              {accordionVideotlist.youTubeLink}
                                                            </Text>
                                                            <TouchableOpacity
                                                              style={styles.YoutubeModal}
                                                              onPress={() => { GreenWashesModal(), VideoUrlEntry(accordionVideotlist) }}>
                                                              <Ionicons
                                                                name="ios-logo-youtube"
                                                                size={35}
                                                                color="#FF0000"
                                                              />
                                                            </TouchableOpacity>
                                                          </View>
                                                      )) : <></>}

                                                </View>
                                              </View>
                                            </List.Accordion>
                                          </View>
                                          : <></>}
                                        {ListDetails.isArticleSegmentDocumentDisplay === true && ListDetails.articleDocumentList?.length > 0 ?
                                          <View style={styles.mb10}>
                                            <List.Accordion
                                              title="Read further"
                                              // style={styles.ExpandSubBox}
                                              style={[styles.ExpandSubBox, { borderColor: index === 0 ? expandedDocument0 === true ? '#888' : Color.black : expandedDocument === true ? '#888' : Color.black }, { borderWidth: index === 0 ? expandedDocument0 === true ? 2 : 0 : expandedDocument === true ? 2 : 0 }]}
                                              expanded={index === 0 ? expandedDocument0 : expandedDocument}
                                              onPress={() => handlePressDocument(index)}
                                              // titleStyle={styles.ExpandSubTitle}>
                                              titleStyle={[styles.ExpandSubTitle, { color: index === 0 ? expandedDocument0 === true ? '#888' : Color.black : expandedDocument === true ? '#888' : Color.black }]}>
                                              <View style={styles.ExploreWraper}>
                                                <View style={[styles.KnowMoreRow, { justifyContent: 'space-between' }]}>
                                                  {
                                                    ListDetails.articleDocumentList !== null ?
                                                      ListDetails.articleDocumentList.map((accordionDocumentlist) => (
                                                        <TouchableOpacity onPress={() => { downloadHistory(accordionDocumentlist) }} style={styles.width50}>
                                                          {accordionDocumentlist?.fileExtension === '.pdf' ?
                                                            <View style={styles.DocumentContainer}>
                                                              <Image source={require('../assets/Images/pdf.png')}
                                                                style={styles.ReadMoreimg}
                                                              />
                                                            </View>
                                                            : <View> <Image
                                                              source={{ uri: config.contentUrl.concat("", accordionDocumentlist?.filePath) }}
                                                              style={styles.ReadMoreimg}
                                                            />
                                                            </View>
                                                          }
                                                          <Text style={styles.KnowMoreTitle}>
                                                            {accordionDocumentlist.originalFileName}
                                                          </Text>

                                                        </TouchableOpacity>
                                                      ))
                                                      : <></>}
                                                </View>
                                              </View>
                                            </List.Accordion>
                                          </View>
                                          : <></>}
                                        {ListDetails.isArticleSegmentWebLinkDisplay === true && ListDetails.articleExternalLinkList?.length > 0 ?
                                          <View style={styles.mb10}>
                                            <List.Accordion
                                              title="Explore further"
                                              style={[styles.ExpandSubBox, { borderColor: index === 0 ? expandedLink0 === true ? '#888' : Color.black : expandedLink === true ? '#888' : Color.black }, { borderWidth: index === 0 ? expandedLink0 === true ? 2 : 0 : expandedLink === true ? 2 : 0 }]}
                                              expanded={index === 0 ? expandedLink0 : expandedLink}
                                              onPress={() => handlePressLink(index)}
                                              titleStyle={[styles.ExpandSubTitle, { color: index === 0 ? expandedLink0 === true ? '#888' : Color.black : expandedLink === true ? '#888' : Color.black }]}>
                                              <View style={styles.AllLinksWrapper}>
                                                {
                                                  ListDetails.articleExternalLinkList !== null ?
                                                    ListDetails.articleExternalLinkList.map((accordionLinklist) => (
                                                      <View style={styles.LinkContainer}>
                                                        {accordionLinklist?.name.length > 0 ? <Text style={{ marginHorizontal: 10, color: Color.black, marginBottom: 10 }}>{accordionLinklist?.name}</Text> : <></>}
                                                        <View style={styles.Link}>
                                                          <Pressable
                                                            onPress={() => { handelurl(accordionLinklist.linkURL) }}
                                                            style={{ width: "85%" }}
                                                          >
                                                            <Text numberOfLines={2} style={styles.LinkCopy}>
                                                              {accordionLinklist.linkURL}
                                                            </Text>
                                                          </Pressable>
                                                          <TouchableOpacity
                                                            onPress={(e) => copyToClipboard(accordionLinklist.linkURL)}
                                                            style={styles.CopiedIcon}>
                                                            <MaterialIcons
                                                              name="content-copy"
                                                              size={22}
                                                              color={Color.white}
                                                            />
                                                          </TouchableOpacity>
                                                        </View>
                                                      </View>
                                                    )) : <></>}
                                              </View>
                                            </List.Accordion>
                                          </View>
                                          : <></>}
                                      </View>
                                    </List.Accordion>
                                    : <></>
                                ))
                                : <></>
                            }
                          </View>
                          <View>
                            {ProductDetails?.isCertificateDisplay === true ?
                              ProductDetails?.certificateDetail.length > 0 ?
                                <View style={styles.mb10}>
                                  <List.Accordion
                                    title="Certificates"
                                    style={[styles.ExpandBox, { borderColor: CertificateExpanded === true ? '#00acac' : 'white' }, { borderWidth: CertificateExpanded === true ? 2 : 0 }]}
                                    expanded={CertificateExpanded}
                                    onPress={() => { handlePressCertificate() }}
                                    titleStyle={[styles.ExpandTitle, { color: CertificateExpanded === true ? '#00acac' : Color.black }]}>
                                    <View style={styles.CertyWraper}>

                                      <View style={styles.CertyRow}>
                                        {
                                          ProductDetails?.certificateDetail.length > 0 ?
                                            ProductDetails?.certificateDetail.map((certificat) => (
                                              // console.log("certificat=.>", certificat),
                                              <View style={{ width: '45%', justifyContent: 'center', alignItems: 'center' }}>
                                                <Ripple
                                                  rippleContainerBorderRadius={15}
                                                  style={styles.CertyImgBox}
                                                  onPress={() => { opencertificate(certificat); }}
                                                >
                                                  <Image
                                                    source={{ uri: config.contentUrl.concat("", certificat._LogoPath) }}
                                                    // source={require('../assets/Images/C1.png')}
                                                    style={styles.CertyImg}
                                                  />
                                                </Ripple>
                                                <Text style={styles.KnowMoreTitleVideo}>{certificat?.name}</Text>
                                              </View>
                                            )) : <></>}
                                      </View>

                                    </View>
                                    <Modal isVisible={iscertificate}>
                                      <View style={styles.certificatemodal}>
                                        <TouchableOpacity
                                          style={styles.posclose}
                                          onPress={Closecertificate}>
                                          <AntDesign
                                            name="closecircle"
                                            size={24}
                                            color={Color.black}
                                          />
                                        </TouchableOpacity>
                                        {certificateData?._LogoPath !== null && certificateData?._LogoPath !== undefined && certificateData?._LogoPath !== "" ?
                                          <View>
                                            <Image
                                              // source={require('../assets/Images/C3.png')}
                                              source={{ uri: baseURL + certificateData?._LogoPath }}
                                              style={styles.CertyImg}
                                            />
                                          </View>
                                          : <View>
                                            <Image
                                              source={require('../assets/Images/NoImages.png')}
                                              style={styles.CertyImg}
                                            />
                                          </View>}
                                        <View style={styles.btnrow}>
                                          {certificateData?.documentPath?.length > 0 && certificateData?.documentPath !== "/FilesUpload/fe66e0a5-bb21-4d7a-9b60-1d5832b1af01noimage.png" ?
                                            <View style={styles.modalbtn}>
                                              <LeftIconButton
                                                showLoader={false}
                                                onPress={() => Certificatedownload(certificateData)}
                                                title={'Document'}
                                                icon2={'file-document'}
                                                color={Color.white}
                                                backgroundColor={Color.themeblue}
                                              />
                                            </View>
                                            : <></>}
                                          {certificateData?.website?.length > 0 ?
                                            <View style={styles.modalbtn}>
                                              <LeftIconButton
                                                showLoader={false}
                                                onPress={() => handelurl(certificateData?.website)}
                                                title={'Web site'}
                                                icon2={'earth'}
                                                color={Color.white}
                                                backgroundColor={Color.themepink}
                                              />
                                            </View>
                                            : <></>}

                                        </View>
                                      </View>
                                    </Modal>
                                  </List.Accordion>
                                </View>
                                : <></>
                              : <></>}
                            {/* <View style={styles.mb10}>
                      <List.Accordion
                        title="Made in"
                        style={styles.ExpandBox}
                        titleStyle={styles.ExpandTitle}>
                        <View style={styles.MadeInWraper}>
                          <View style={styles.madeRow}>
                            <View style={styles.flexStart}>
                              <Text
                                style={{
                                  fontSize: 14,
                                }}>
                                Made in :
                              </Text>
                            </View>
                            <View style={styles.flexEnd}>
                              <View style={styles.flagRow}>
                                <Image
                                  source={require('../assets/Images/china.png')}
                                  style={styles.FlagImg}
                                />
                                <Text
                                  style={{
                                    fontSize: 14,
                                  }}>
                                  China
                                </Text>
                              </View>
                            </View>
                          </View>

                          <View style={styles.SecondBox}>
                            <View style={styles.flexStart}>
                              <Text
                                style={{
                                  fontSize: 14,
                                }}>
                                Distance Travell
                              </Text>
                            </View>
                            <View style={styles.CenterFlags}>
                              <Image
                                source={require('../assets/Images/china.png')}
                                style={styles.CenterFlagLeft}
                              />
                              <FontAwesome
                                name="arrows-h"
                                size={20}
                                color="black"
                                style={styles.IconFlags}
                              />
                              <Image
                                source={require('../assets/Images/canada.png')}
                                style={styles.CenterFlagRight}
                              />
                            </View>
                            <View style={styles.flexEnd}>
                              <View style={styles.flagRow}>
                                <Text
                                  style={{
                                    fontSize: 14,
                                  }}>
                                  300 km
                                </Text>
                              </View>
                            </View>
                          </View>
                        </View>
                      </List.Accordion>
                    </View> */}

                          </View>
                        </List.Section>
                      </Surface>
                    </View>
                    {ProductDetails?.isRelatedProductDisplay === true ?
                      <View style={styles.similarItemWrapper}>
                        <View style={styles.alignSpace}>
                          <Text style={styles.sizeText}>Related Products</Text>
                          <TouchableOpacity onPress={() => { RelatedProduct(relatedProduct) }}>
                            <Text style={styles.linkText}>See More</Text>
                          </TouchableOpacity>
                        </View>
                        <View style={styles.SimilarData}>
                          <FlatList
                            horizontal={true}
                            showsVerticalScrollIndicator={true}
                            showsHorizontalScrollIndicator={true}
                            keyboardDismissMode={'on-drag'}
                            data={relatedProduct}
                            renderItem={({ item }) => (
                              <ProductItem item={item} onPressProduct={onCardClick} />
                            )}
                            keyExtractor={({ item }, index) => index.toString()}
                          />
                        </View>
                      </View>
                      : <></>}
                    {ProductDetails?.isArticleChatDisplay === true ?
                      <View style={styles.alignSpace2}>
                        {ProductDetails?.userCompanyID !== user?.id ?
                          <View style={styles.buttonContainer}>
                            <LeftIconButton
                              showLoader={false}
                              title={'Click to connect now !'}
                              color={Color.white}
                              backgroundColor={Color.themeColor}
                              onPress={Complaintheproduct}
                            />
                          </View>
                          :
                          <View style={styles.buttonContainer}>
                            <LeftIconButton
                              showLoader={false}
                              title={'Click to connect now !'}
                              color={Color.white}
                              backgroundColor={Color.themeColor}
                              onPress={ComplaintheproductError}
                            />
                          </View>
                        }
                      </View>
                      : <></>}
                  </View>
                  /*Offline Product Save Details Page*/

                  :
                  <View style={styles.mainContainer}>
                    {
                      articleImage.length > 0 ?
                        <View style={styles.center1}>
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

                              articleImage.length > 0 ?
                                articleImage?.map((itemsObj1, index) => (
                                  <View>
                                    {
                                      (itemsObj1?.filePath) ?
                                        <TouchableOpacity
                                          onPress={(e) => { OpenFullImage(articleImage, index) }}
                                        >
                                          <View style={styles.slide1}>
                                            <Image
                                              source={{ uri: baseURL + itemsObj1.filePath }}
                                              style={styles.dealImage}
                                            />
                                          </View>
                                        </TouchableOpacity>
                                        : <TouchableOpacity>
                                          <View style={styles.slide1}>
                                            <Image
                                              source={require('../assets/Images/NoImages.png')}
                                              style={styles.dealImage}
                                            />
                                          </View>
                                        </TouchableOpacity>
                                    }
                                    <ImageView
                                      images={images}
                                      imageIndex={currentImageIndex}
                                      presentationStyle="overFullScreen"
                                      visible={isVisible}
                                      onRequestClose={onRequestClose}
                                    />
                                  </View>

                                ))
                                :
                                <View>
                                  {

                                    (Combinationdetails?.attributeImagePath) ?

                                      <TouchableOpacity onPress={() => { OpenFullImage1(Combinationdetails.attributeImagePath) }}>
                                        {console.log('Combinationdetails.attributeImagePath', Combinationdetails.attributeImagePath)}
                                        <View style={styles.slide1}>
                                          <Image
                                            source={{ uri: config.contentUrl.concat("", Combinationdetails.attributeImagePath) }}
                                            style={styles.dealImage}
                                          />
                                        </View>
                                      </TouchableOpacity>
                                      : <>
                                        <TouchableOpacity>
                                          <View style={styles.slide1}>
                                            <Image
                                              source={require('../assets/Images/NoImages.png')}
                                              style={styles.dealImage}
                                            />
                                          </View>
                                        </TouchableOpacity>
                                      </>
                                  }
                                  {/* <TouchableOpacity onPress={() => { OpenFullImage1(Combinationdetails.attributeImagePath) }}>
                              <View style={styles.slide1}>
                                <Image
                                  source={{ uri: config.contentUrl.concat("", Combinationdetails.attributeImagePath) }}
                                  style={styles.dealImage}
                                />
                              </View>
                            </TouchableOpacity> */}
                                  <ImageView
                                    images={images}
                                    imageIndex={0}
                                    presentationStyle="overFullScreen"
                                    visible={isVisible}
                                    onRequestClose={onRequestClose}
                                  />
                                </View>
                            }
                          </Swiper>
                        </View>
                        : <></>}
                    <View style={styles.TopContent}>
                      <View style={styles.row}>
                        <View style={styles.maintitlecontainer}>
                          <Text style={styles.maintitle}>{ProductDetails?.articleName}</Text>
                          {ProductDetails?.sellPrice !== 0 ?
                            <Text style={styles.pricevalueSell}> {ProductDetails?.currencyDetail?.otherName} {ProductDetails?.sellPrice}</Text>
                            : <></>}
                        </View>
                        {/* <TouchableOpacity> */}
                        {ProductDetails?.productLogoPath !== null && ProductDetails?.productLogoPath !== undefined && ProductDetails?.productLogoPath !== "" ?
                          <View style={styles.logoWrapper}>
                            <Image
                              source={{ uri: baseURL + ProductDetails?.productLogoPath }}
                              style={styles.compLogoImg}
                            />
                          </View>
                          : <></>}
                        {/* </TouchableOpacity> */}
                      </View>
                    </View>
                    <View style={styles.RemarkContainer}>
                      {ProductDetails?.remarks !== null && ProductDetails?.shortDescription !== undefined && ProductDetails?.shortDescription !== "" ?
                        <View>
                          <Text style={styles.maintitle}>Remarks</Text>
                          <Text style={styles.DetailParagraph}>{ProductDetails?.remarks}</Text>
                        </View>
                        : <Text style={styles.DetailParagraph}></Text>}
                    </View>
                    {/* <View style={styles.textboxcontainer}> */}
                    {ProductDetails?.aarticleProductSegment.length > 0 ?
                      <View style={styles.filestextbox}>
                        <Text style={styles.labelInput}>Files</Text>
                        <Swiper
                          style={styles.wrapper1}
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
                            ProductDetails?.aarticleProductSegment.length > 0 ?
                              ProductDetails?.aarticleProductSegment[0]?.articleDocumentList.map((itemsObj1) => (
                                <View>
                                  {itemsObj1.fileExtension === ".pdf" ?
                                    <TouchableOpacity onPress={() => { downloadHistory(itemsObj1) }}>
                                      <View style={styles.slide1}>
                                        <Image
                                          resizeMode='contain'
                                          source={require('../assets/Images/pdf.png')}
                                          style={styles.docImage}
                                        />
                                      </View>
                                    </TouchableOpacity>
                                    :
                                    <View>
                                      <TouchableOpacity onPress={() => { OpenFullImagewithdock(ProductDetails?.aarticleProductSegment[0]?.articleDocumentList) }}>
                                        <View style={styles.slide1}>
                                          <Image
                                            resizeMode='contain'
                                            source={{ uri: config.contentUrl.concat("", itemsObj1.filePath) }}
                                            style={styles.dealImage1}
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
                              : <></>
                          }

                        </Swiper>
                      </View>
                      : <></>}
                    {/* </View> */}
                  </View>
                }
              </View>
            </ScrollView>
            : <View>
              <Text style={styles.UnPublishText}>Sorry the owner has stop the publishing</Text>
              <Image
                resizeMode='contain'
                source={require("../assets/Images/STT_UnPublish-removebg-preview.png")}
                style={styles.UnpublishImage}
              />
            </View>
          : <></>}
        <Modal isVisible={qrdownloadmodal}>
          <View style={styles.qrcodemodalbgModal}>
            <TouchableOpacity
              style={styles.posclose}
              onPress={toggleqrdownloadmodal}>
              <AntDesign
                name="closecircle"
                size={24}
                color={Color.black}
              />
            </TouchableOpacity>

            <Text style={styles.ModalTitle}>Qr Code</Text>
            <View style={{ alignItems: 'center', paddingVertical: 20, }}>
              {/* <Image
              source={require('../assets/Images/qr.png')}
              style={styles.qrcode}
            /> */}
              {
                (Url) ? <QRCode
                  value={Url}
                  size={160}
                  getRef={(ref) => (svgitem = ref)}
                /> : <> <QRCode
                  value={frontURL}
                  size={160}
                  getRef={(ref) => (svgitem = ref)}
                /></>
              }


              <View style={styles.btnrow}>
                <View style={styles.modalbtn}>
                  <LeftIconButton
                    showLoader={false}
                    title={'Download'}
                    icon={'download'}
                    color={Color.white}
                    backgroundColor={Color.ColorBlueBox}
                    onPress={() => { onQrcodeDownload() }}
                  />
                </View>
                {/* <View style={styles.modalbtn}>
                <LeftIconButton
                  showLoader={false}
                  title={'Download'}
                  icon={'download'}
                  color={Color.white}
                  backgroundColor={Color.themepink}
                />
              </View>
              <View style={styles.modalbtn}>
                <LeftIconButton
                  showLoader={false}
                  title={'Share'}
                  icon={'sharealt'}
                  color={Color.white}
                  backgroundColor={Color.themeColor}
                  onPress={onShare}
                />
              </View> */}
              </View>
            </View>
          </View>
        </Modal>
        <Height height={50} />
        <MainTabScreen active='home' />

      </SafeAreaView >
      {VideoUrl.isYouTubeLink === false ?
        <VideoPlayerModal
          visible={isGreenWashesModal}
          backdropOpacity={0.4}
          isYoutubleLink={VideoUrl.isYouTubeLink}
          onPressclose={GreenWashesModal}
          VedioUrl={{ uri: baseURL + VideoUrl?.filePath }}
        />
        : <VideoPlayerModal
          visible1={isGreenWashesModal}
          backdropOpacity={0.4}
          isYoutubleLink={VideoUrl.isYouTubeLink}
          onPressclose={GreenWashesModal}
          videoId={getVideoId(VideoUrl.youTubeLink)}
          play={playing}
          onChangeState={onStateChange}
          onFullScreenChange={status => console.log("Status=>", status)}
        />
      }
    </>
  );

};

const styles = StyleSheet.create({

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
    // elevation: 6,
    paddingLeft: 10,
    paddingRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  icontext: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 27,
  },
  certificatemodal: {
    backgroundColor: Color.white,
    padding: 10,
    borderRadius: 15,
    alignItems: 'center',
  },
  // certificatemodal: {
  //   backgroundColor: Color.white,
  //   padding: 10,
  //   borderRadius: 15,
  //   alignItems: 'center',
  // },
  tableicon: {
    height: 30,
    width: 25,
    borderRadius: 50,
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
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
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
  containerStyle: {
    marginTop: 5,
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  item: {
    borderBottomColor: Color.greybtn,
    borderBottomWidth: 0.5,
  },
  textItem: {
    fontSize: 16,
    marginVertical: 12,
    paddingHorizontal: 10,
    color: 'black'
  },

  selectedTextStyle: {
    color: Color.black,
  },

  textboxvontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  Textbox: {
    marginTop: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    color: Color.black,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 4,
    paddingBottom: 4,
    // width: '48%',
    color: Color.black,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '80%',
  },
  alignSpace2: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 0,
  },
  CertyImg: {
    height: 100,
    borderRadius: 5,
    width: 100,
    marginTop: 3,
    resizeMode: 'contain',
    marginRight: 5,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  CertyImgBox: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.white,
    borderRadius: 15,
    marginBottom: 15,
    marginRight: 12,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  CertyWraper: {
    marginHorizontal: 25,
    marginTop: 15,
  },
  CertyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',

  },
  detergentimg: {
    height: 136,
    width: 242,
  },
  youtubeicon: {
    position: 'absolute',
    top: '30%',
    left: '45%',
    opacity: 0.6,
  },
  detergenttext: {
    fontSize: SIZES.font16,
    color: Color.black,
    textAlign: 'center',
    marginTop: 10,
  },
  aboutcontainer: {
    backgroundColor: Color.white,
    // marginHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    alignItems: 'center',
    elevation: 3,
  },
  laundryicon: {
    position: 'absolute',
    top: 25,
    left: 25,
    opacity: 0.6,
  },
  laundryRow: {
    flexDirection: 'row',
    marginTop: 0,
    justifyContent: 'space-between',
  },
  SecondBox: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 7,
    elevation: 2,
  },
  MadeInWraper: {
    marginHorizontal: 25,
    marginTop: 10,
    marginBottom: 3,
  },
  madeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 7,
    elevation: 2,
    marginBottom: 2,
  },
  CenterFlagLeft: {
    height: 25,
    borderRadius: 5,
    width: 25,
    marginTop: 3,
    resizeMode: 'cover',
  },
  CenterFlagRight: {
    height: 33,
    borderRadius: 5,
    width: 33,
    marginTop: 3,
    resizeMode: 'contain',
    marginHorizontal: 10,
  },
  CenterFlags: {
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  laundryimgBox: {
    width: '48%',
    height: 120,
    textAlign: 'center',
    paddingVertical: 17,
    alignItems: 'center',
    backgroundColor: Color.white,
    borderRadius: 7,
    elevation: 3,
    marginBottom: 13,
  },
  laundryimg: {
    height: 85,
    borderRadius: 5,
    width: 85,
    marginTop: 3,
    resizeMode: 'contain',
    // marginRight: 5,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  laundrytext: {
    fontSize: 18,
    marginBottom: 3,
    paddingHorizontal: 5,
  },
  homelaundrycontainer: {
    paddingHorizontal: 25,
    marginTop: 15,
  },
  flagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  flexEnd: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ExpandTitle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: Color.black,
  },
  FlagImg: {
    height: 25,
    borderRadius: 5,
    width: 25,
    marginTop: 3,
    resizeMode: 'cover',
    marginRight: 10,
  },
  ExpandSubBox: {
    backgroundColor: '#fdfdfd',
    borderRadius: 10,
    marginHorizontal: 20,

    paddingVertical: 0,
    shadowColor: Color.black,
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 1 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 10 : 4,
    elevation: Platform.OS === 'android' ? 1 : 0,
  },
  posclose1: {
    position: 'absolute',
    bottom: '60%',
    right: 10,
    zIndex: 100,
  },
  ExploreWraper: {
    // alignItems: 'center',
    // justifyContent: 'center',
    marginHorizontal: 15,
    marginVertical: 20,
  },
  ReadMoreimg: {
    // height: 80,
    borderRadius: 5,
    // width: 84,
    marginTop: 3,
    resizeMode: 'contain',
    marginRight: 5,
    marginBottom: 10,
  },
  CopiedIcon: {
    width: "15%",
    backgroundColor: '#05A473',
    height: 40,
    borderRadius: 50,
    padding: 9,
    width: 40,
  },
  LinkCopy: {
    fontSize: SIZES.font16,
    color: Color.themeblue,
    marginRight: 10,
    marginLeft: 10,
    textDecorationLine: 'underline',
    marginTop: 5,
    // width: 275,
  },
  KnowMoreWraper: {
    // marginRight: 10,
    marginLeft: 20,
    marginTop: 0,
    paddingVertical: 15
  },
  width50: {
    width: '46%',
    // alignItems: 'center',
    // justifyContent: 'center',
    marginHorizontal: 5,
    // backgroundColor:'blue'
  },
  KnowMoreImg: {
    height: 130,
    borderRadius: 5,
    width: 160,
    marginTop: 5,
    marginBottom: 5,
  },
  KnowMoreTitleVideo: {
    fontSize: SIZES.font14,
    color: Color.black,
    marginVertical: 0,
    fontWeight: "700"
  },
  KnowMoreTitle: {
    fontSize: SIZES.font14,
    color: Color.black,
    marginVertical: 0,
    // fontWeight:"700"
  },
  YoutubeModal: {
    position: 'absolute',
    top: 50,
    left: '38%',
  },
  AllLinksWrapper: {
    marginHorizontal: 20,
    marginBottom: 0,
    marginTop: 18,
  },
  Link: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 13,
  },
  KnowMoreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    // backgroundColor:'red'
  },
  ExpandSubTitle: {
    color: Color.black,
    fontSize: SIZES.font14,
  },
  DetailParagraph: {
    fontSize: SIZES.font15,
    color: Color.black,
    marginVertical: 10
  },
  DescWrapper: {
    // alignItems: 'center',
    // justifyContent: 'center',
    marginHorizontal: 15,
    marginVertical: 15,
  },
  dealImage1: {
    width: '98%',
    height: 230,
    marginTop: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    resizeMode: 'contain',
    // borderRadius: 5,
  },
  docImage: {
    width: '98%',
    height: 150,
    marginTop: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    resizeMode: 'contain'
  },
  wrapper1: {
    marginTop: 4,
    height: 240,
  },
  surface: {
    marginTop: 0,
    backgroundColor: '#F2F2F2',
  },
  center1: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  ExpandTitle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: Color.black,
  },
  mb10: {
    marginBottom: 8,
  },
  ExpandBox: {
    backgroundColor: Color.white,
    borderRadius: 10,
    marginHorizontal: 15,
    padding: 3,
    color: Color.black,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  similarItemWrapper: {
    marginTop: 0,
    marginHorizontal: 10,
  },
  btnMaincontainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginHorizontal: 10,
    marginVertical: 10,
  },
  btncontainer: {
    width: '21%',
    marginHorizontal: -12,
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
    borderRadius: 20,
    width: '25%',
    marginTop: 0,
    marginHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
  },
  maintitlecontainer: {
    width: '75%',
    marginLeft: 5
  },
  pricevalueSell: {
    color: Color.black,
    // fontSize: SIZES.font20,
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
  },
  pricevalue: {
    color: '#BE0000',
    // fontSize: SIZES.font20,
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    textDecorationLine: 'line-through',
  },
  maintitle: {
    color: Color.black,
    fontSize: 16,
    width: '95%',
    fontWeight: "500",
    fontFamily: 'Poppins-Bold',
  },
  TopContent: {
    marginTop: SIZES.namemargin,
    marginHorizontal: 15,
  },
  pagemargin: {
    paddingHorizontal: 15,
  },
  // Modal
  posclose: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  HeadTitle: {
    color: Color.white,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    marginBottom: 0,
    width: 83,
    textAlign: 'center',
  },
  BodyTitle: {
    color: Color.black,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    marginBottom: 0,
    width: 83,
    textAlign: 'center',
    paddingVertical: 7,
    alignContent: 'center',
    justifyContent: 'center',
  },
  BodyTitle1: {
    width: 95,
    color: Color.black,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    marginBottom: 0,
    textAlign: 'center',
    paddingVertical: 7,
    alignContent: 'center',
    justifyContent: 'center',
  },
  HeadTitle1: {
    width: 95,
    color: Color.white,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    marginBottom: 0,
    textAlign: 'center',
  },
  TableRow: {
    flexDirection: 'row',
    marginTop: 15,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 4,
  },
  TableBody: {
    flexDirection: 'row',
    marginTop: 8,
    textAlign: 'center',
    paddingVertical: 3,
  },
  tshirtsize: {
    flex: 1,
    width: "100%",
    height: "100%",
    // resizeMode: 'contain',
  },
  ModalTitle: {
    color: Color.black,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    marginBottom: 20,
  },
  bgModal: {
    backgroundColor: 'white',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 10,
    height: 620,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  qrcodemodalbgModal: {
    backgroundColor: 'white',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  // end Modal
  alignSpace: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
  },
  roundBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.white,

    height: 46,
    width: 46,
    borderRadius: 50,
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 4,
    marginRight: 10,
  },
  ActiveBackground: {
    backgroundColor: '#00D393',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    height: 47,
    width: 47,
    borderRadius: 50,
    color: 'red',
    elevation: 4,
    // marginRight: 10,
  },
  sizeboxes: {
    paddingHorizontal: 8,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkText: {
    color: Color.link,
    fontFamily: 'Poppins-Medium',
    textDecorationLine: 'underline',
    fontSize: 16,
  },
  sizeWrapper: {
    marginTop: SIZES.radius,
  },
  flex1: {
    flex: 1,
  },
  ColorRedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.ColorRedBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: Color.ColorRedBox,
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorYellowBox: {
    backgroundColor: Color.ColorYellowBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Color.ColorYellowBox,
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorGrayBox: {
    backgroundColor: Color.ColorGrayBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorBlackBox: {
    backgroundColor: Color.ColorBlackBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorBlueBox: {
    backgroundColor: Color.ColorBlueBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorWhiteBox: {
    backgroundColor: Color.ColorWhiteBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ActiveBorder: {
    marginRight: 0,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 30,
    height: 46,
    width: 46,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  colormargin: {
    marginRight: 10,
  },
  Colorsboxes: {
    paddingHorizontal: 8,
    marginVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent:'space-around',
  },
  sizeText: {
    color: Color.black,
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
  },
  tableText: {
    color: Color.themeblue,
    fontSize: 13,
    textDecorationLine: 'underline',
    fontFamily: 'Poppins-Medium',
  },
  ColorsWrapper: {
    marginTop: SIZES.radius,
  },
  bgqrbox: {
    backgroundColor: Color.white,
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 50,
    width: 50,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4.65,
    elevation: 7,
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
    width: '98%',
    height: 350,
    marginTop: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    resizeMode: 'contain',
    // borderRadius: 5,
    // marginHorizontal:10
  },
  wrapper: {
    marginTop: 4,
    height: 360,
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
  shortDescriptionContainer: {
    marginHorizontal: 15
  },
  RemarkContainer: {
    marginHorizontal: 15,
    marginVertical: 15,
    borderWidth: 1,
    padding: 5,
    borderColor: 'gray',
    borderRadius: 5
  },
  DocumentContainer: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginVertical: 10,
    backgroundColor: Color.white,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  LinkContainer: {
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: Color.white,
    borderRadius: 10,
    width: '100%',
  },
  filestextbox: {
    paddingHorizontal: 10,
    marginVertical: 5,
    backgroundColor: 'white',
    borderRadius: 6,
    justifyContent: 'space-around',
    // ...Shadow,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
    marginHorizontal: 15,
  },
  UnpublishImage: {
    // marginRight: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
    alignSelf: 'center'
  },
  UnPublishText: {
    textAlign: 'center',
    marginTop: 20,
    color: Color.black,
    fontSize: 18,
    fontFamily: 'Poppins-Bold'
  }
});
export default Product_Detail;
