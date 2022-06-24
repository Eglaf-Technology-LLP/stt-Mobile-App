import React, { useState, useEffect } from 'react';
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
} from 'react-native';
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
import Swiper from 'react-native-swiper';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import {
    LeftIconButton,
    RoundIconButton,
} from '../../components/Button';
import config from '../../../config';
import Loader from '../../components/Loader';

import moment from "moment";

const Mystuff_Detail = ({ route }) => {
    debugger;
    const [ProductID, setProductID] = useState(route.params.ProductID);

    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();
    const [isModalVisible, setModalVisible] = useState(false);
    const [ProductName, setProductName] = useState('');
    const [ProductCategory, setProductCategory] = useState('');
    const [ProductSubcategory, setProductSubcategory] = useState('');
    const [ProductRemark, setProductRemark] = useState('');
    const [ProductPrice, setProductPrice] = useState('0');
    const [ProductPurchaseDate, setProductPurchaseDate] = useState('');
    const [ProductExpiryDate, setProductExpiryDate] = useState('');
    const [ProductImageList, setProductImageList] = useState([]);
    const [ProductDocumentList, setProductDocumentList] = useState([]);
    const [ProductReminderList, setProductReminderList] = useState([]);
    const [viewLoading, setViewLoading] = useState(false);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            GetProductDetlis(ProductID);
        });
        //GetProductDetlis(ProductID);
    }, []);
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };

    const [hidePass, setHidePass] = useState(true);
    const navigation = useNavigation();
    const backButtonClick = () => {
        navigation.goBack()
    }


    const GetProductDetlis = (ProductIDObj) => {
        debugger;
        if (ProductIDObj != null && ProductIDObj != "" && ProductIDObj != "undefined") {
            debugger;
            setViewLoading(true);
            AsyncStorage.getItem("UserId")
                .then((value) => {
                    value = "620202488a12a21da0b536fe";
                    if (value !== "" && value != undefined && value != null) {
                        fetch(config.apiUrl + "ArticleProduct/AppById?id=" + ProductIDObj,
                            {
                                method: "GET",
                                headers: {
                                    'Content-Type': 'application/json',
                                    "userCompanyID": value,
                                },
                            })
                            .then((resp) => {
                                resp.json().then((result) => {
                                    debugger;
                                    setViewLoading(false);
                                    if (result !== null) {
                                        setProductName(result.articleName);
                                        if (result.categorydetail != null && result.categorydetail != "") {
                                            setProductCategory(result.categorydetail.name);
                                            if (result.subCategoryDetail != null && result.subCategoryDetail != "") {
                                                setProductSubcategory(result.subCategoryDetail.name);
                                            }
                                        }
                                        setProductRemark(result.remarks);
                                        setProductPrice(result.regularPrice);
                                        setProductPurchaseDate(result.purchaseDate);
                                        setProductExpiryDate(result.warrantyExpiryDate);
                                        setProductImageList(result.articleImage);
                                        setProductDocumentList(result.aarticleProductSegment);
                                        setProductReminderList(result.alarmReminderList);
                                    }
                                    else {
                                    }
                                });
                            }).catch((error) => {
                                debugger;
                                setViewLoading(false);
                            });

                    }
                    else {
                        debugger;
                        setViewLoading(false);
                    }
                })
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
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <ScrollView>
                <View>
                    <View style={styles.header}>
                        <Ripple
                            style={styles.backarrow}
                            onPress={backButtonClick}>
                            <AntDesign name="arrowleft" size={21} color={Color.black} />
                        </Ripple>
                        <View style={styles.icontext}>
                            <Text style={styles.headertext}>My Stuff</Text>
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
                                ProductImageList != null ?
                                    ProductImageList.map((itemsObj1) => {
                                        return <View style={styles.slide1}>
                                            <Image
                                                source={{ uri: config.contentUrl.concat("", itemsObj1.filePath) }}
                                                style={styles.dealImage}
                                            />
                                        </View>
                                    })
                                    : <>
                                        <Image
                                            //source={require('../../assets/Images/Product/prod-1.png')}
                                            source={require("../../assets/Images/noproduct.jpg")}
                                            //source={{ uri: config.contentUrl.concat("",itemsObj1.filePath) }}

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
                                    onPress={onShare}>
                                    <MaterialCommunityIcons name="share-variant" size={20} color={Color.black} />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.editiconbtn}>
                                <TouchableOpacity
                                    onPress={() => {
                                        navigation.navigate('SaveProduct');
                                    }}>
                                    <MaterialIcons name="mode-edit" size={20} color={Color.themeblue} />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.editiconbtn}>
                                <TouchableOpacity>
                                    <FontAwesome name="trash" size={20} color={Color.red} />
                                </TouchableOpacity>
                            </View>


                        </Popover>
                    </View>

                    <View>
                        <View style={styles.row}>
                            <View style={styles.maintitlecontainer}>
                                <View style={styles.Textbox}>
                                    <Text style={styles.namelabelInput}>Name :</Text>
                                    <Text style={styles.namelabeltext}>{ProductName}</Text>
                                </View>
                                <View style={styles.Textbox}>
                                    <Text style={styles.categorylabelInput}>Category :</Text>
                                    <Text style={styles.categorylabeltext}>{ProductCategory} / {ProductSubcategory}</Text>
                                </View>
                            </View>

                            <TouchableOpacity style={styles.logoWrapper} onPress={toggleModal}>
                                <Image
                                    source={require('../../assets/Images/qr.png')}
                                    style={styles.compLogoImg}
                                />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.textboxcontainer}>
                            <View style={styles.Textbox2}>
                                <Text style={styles.labelInput}>Remark :</Text>
                                <Text style={styles.remarktext}>
                                    {ProductRemark}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.textboxcontainer}>
                            <View style={styles.Textbox2}>
                                <Text style={styles.labelInput}>Price :</Text>
                                <Text style={styles.remarktext}>{ProductPrice} €</Text>
                            </View>
                        </View>
                        <View style={styles.row}>
                            <View style={styles.datetextbox}>
                                <Text style={styles.labelInput}>Purchase Date</Text>
                                {
                                    (ProductPurchaseDate != null && ProductPurchaseDate != "") ?
                                        <Text style={styles.remarktext}>{moment(ProductPurchaseDate).format("DD-MM-YYYY")}</Text>
                                        : <><Text style={styles.remarktext}></Text></>
                                }

                            </View>
                            <View style={styles.datetextbox}>
                                <Text style={styles.labelInput}>Warranty Expiry Date</Text>
                                {
                                    (ProductExpiryDate != null && ProductExpiryDate != "") ?
                                        <Text style={styles.remarktext}>{moment(ProductExpiryDate).format("DD-MM-YYYY")}</Text>
                                        : <><Text style={styles.remarktext}></Text></>
                                }
                            </View>
                        </View>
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
                                        //ProductDocumentList != null ?
                                        //ProductDocumentList.map((itemsObj1) => {
                                        ProductImageList != null ?
                                            ProductImageList.map((itemsObj1) => {
                                                return <View style={styles.slide1}>
                                                    <Image
                                                        //source={require('../../assets/Images/Product/prod-1.png')}
                                                        source={{ uri: config.contentUrl.concat("", itemsObj1.filePath) }}
                                                        style={styles.docimage}
                                                    />
                                                </View>
                                            })
                                            : <>
                                                <Image
                                                    //source={require('../../assets/Images/Product/prod-1.png')}
                                                    source={require("../../assets/Images/noproduct.jpg")}
                                                    //source={{ uri: config.contentUrl.concat("",itemsObj1.filePath) }}

                                                    style={styles.dealImage} />
                                            </>
                                    }

                                    {/* <View style={styles.slide1}>
                                        <Image
                                            source={require('../../assets/Images/Product/prod-1.png')}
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
                                            source={require('../../assets/Images/Product/prod-3.png')}
                                            style={styles.docimage}
                                        />
                                    </View> */}
                                </Swiper>
                            </View>

                        </View>

                        <View style={styles.textboxcontainer}>
                            <View style={styles.alarmcontainer}>
                                <Text style={styles.labelInput}>Reminder :</Text>
                                <View style={styles.alarmbox}>
                                    {
                                        ProductReminderList != null ?
                                            ProductDocumentList.map((itemsObj1) => {
                                                <View style={styles.flex}>
                                                    <Text style={styles.remarktext}>Birthday Gift - 20-12-2025</Text>
                                                    <Ripple
                                                        onPress={() => {
                                                            navigation.navigate('EditReminders', {});
                                                        }}
                                                        style={styles.editbtn}>
                                                        <Text style={styles.btntext}>Edit</Text>
                                                    </Ripple>

                                                </View>
                                            })
                                            : <></>
                                    }
                                </View>
                                {/* <Text style={styles.remarktext}>Birthday Gift - 20-12-2025</Text> */}
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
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
                            <Image
                                source={require('../../assets/Images/QRcode.png')}
                                style={styles.QRCodeImage}
                            />
                        </View>
                        <View style={styles.iconbtnposition}>

                            <View style={styles.editiconbtn}>
                                <TouchableOpacity
                                >
                                    <MaterialIcons name="mode-edit" size={20} color={Color.themeblue} />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.editiconbtn}>
                                <TouchableOpacity
                                >
                                    <FontAwesome name="trash" size={20} color={Color.red} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.btnrow}>
                            <View style={styles.buttonContainer3}>
                                <LeftIconButton
                                    title={'Open'}
                                    icon={'folderopen'}
                                    color={Color.white}
                                    backgroundColor={Color.themeblue}
                                />
                            </View>
                            <View style={styles.buttonContainer3}>
                                <LeftIconButton
                                    title={'Download'}
                                    icon={'download'}
                                    color={Color.white}
                                    backgroundColor={Color.themepink}
                                />
                            </View>
                            <View style={styles.buttonContainer3}>
                                <LeftIconButton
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
                                    title={'Copy'}
                                    icon={'copy1'}
                                    color={Color.white}
                                    backgroundColor={Color.themeColor}
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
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
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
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
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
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
    modaltext: {
        padding: 10,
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
        elevation: 3,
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
        paddingHorizontal: 8,
        paddingVertical: 5,
        marginHorizontal: 4,
        borderRadius: 3,
        // width:'20%',
    },
    addbtn: {
        backgroundColor: Color.themeColor,
        paddingHorizontal: 8,
        paddingVertical: 5,
        marginHorizontal: 4,
        borderRadius: 3
    },
    // slide1: {
    //     flexDirection: 'row',
    //     alignItems:'center',
    //     justifyContent:'center',
    // },
    alarmbox: {

        flexDirection: 'row',
        justifyContent: 'space-between',

    },
    filestextbox: {
        paddingHorizontal: 10,
        marginVertical: 5,
        backgroundColor: 'white',
        borderRadius: 6,
        justifyContent: 'space-around',
        elevation: 3,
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
        elevation: 3,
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
    categorylabeltext: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
        width: '75%',

    },
    categorylabelInput: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Bold',
        lineHeight: 20,
        marginRight: 8,

        width: '27%',
    },
    namelabelInput: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Bold',
        lineHeight: 20,
        marginRight: 8,
        width: '20%',
    },
    remarktext: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
        width: '80%',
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
        elevation: 3,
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
        elevation: 3,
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
        elevation: 3,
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
        width: '100%',
        height: 290,
        marginTop: 0,
        alignSelf: 'center',
        justifyContent: 'center',
        resizeMode: 'contain',
        borderRadius: 5,
    },
    docimage: {
        height: 130,
        width: 130,
        alignSelf: 'center',
        marginTop: 0,
        borderRadius: 5,
    },
    wrapper: {
        marginTop: 4,
        height: 270,
    },
    doccontainer: {
        marginTop: 4,
        height: 140,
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
    SimilarData: {
        paddingHorizontal: 10,
        marginTop: 6,
    },
});

export default Mystuff_Detail;
