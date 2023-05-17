/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState, useRef } from 'react';
import {
    StyleSheet,
    View,
    SafeAreaView,
    TextInput,
    Text,
    Image,
    TouchableOpacity,
    Linking,
    Platform,
    ScrollView,
    KeyboardAvoidingView
} from 'react-native';
// import { ScrollView } from 'react-native-gesture-handler';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import { SIZES, Color } from '../constants/Constants';
// icon
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import { useSelector } from 'react-redux'
import { useNavigation } from '@react-navigation/native';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import Modal from 'react-native-modal';
import { getallchatlist, getallchatmessage, createchat, clearChat, isReadMessege } from '../app/Api/ChatApi/api';
import { baseURL } from "../../config";
import { deletemystuff, getMystuffByID } from '../app/Api/MyStuffApi/api';
import { getQrcodestring, getProductarticleCombination } from '../app/Api/ScanHistoryApi/api';
import Loader from '../components/Loader';
import { dynamicSize } from '../constants/Responsive';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// import {
//     LeftIconButton,
//     RoundIconButton,
// } from '../components/Button';
// components
import { LeftIconButton } from '../components/Button';
import moment from 'moment';
import { Provider } from 'react-native-paper';
const Message = ({ route }) => {
    const [roomId, setroomId] = useState(route.params.roomId)
    const [targetID, settargetID] = useState(route.params.targetID)
    const navigation = useNavigation();
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const [interval, setintervalobj] = React.useState(null);
    const [isModalVisible, setModalVisible] = useState(false);
    const [Productchat, setProductchat] = useState([]);
    const [Allchatmessage, setAllchatmessage] = useState([]);
    const [clearchat, setClearChat] = useState('');
    const [refreshing, setRefreshing] = React.useState(false);
    const [viewLoading, setViewLoading] = useState(false);
    const [description, setdescription] = useState('')
    const [descriptionError, setdescriptionError] = useState('')
    const [ProductDetails, setProductDetails] = useState(null)
    const [CombinationID, setCombinationID] = React.useState(null);
    const [productID, setproductID] = React.useState(null);
    const [mapID, setMapId] = useState(null)
    const scrollViewRef = useRef();
    const backButtonClick = () => {
        // clearInterval(interval);
        navigation.goBack()

    }
    const infopage = (ProductID) => {
        console.log('ProductId=>', ProductID)
        // clearInterval(interval);
        navigation.push('Mystuff_Detail', { ProductID });
    }
    const handelurl = (item) => {
        if (item.slice(0, 4) === 'http') {
            Linking.openURL(item);
        }
        else {
            Linking.openURL("https://" + item)
        }
    }
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();
    useEffect(() => {
        Getchatlistbyroomid();
        console.log("roomId", roomId)
        console.log("targetID", targetID)
        const unsubscribe = navigation.addListener('focus', () => {
            Getchatlistbyroomid();
            // setintervalobj(interval)
            // const interval1 = setInterval(() => {
            //     Getchatlistbyroomid();
            //     isReadMessege(user?.id, roomId, auth0Tokeninfo?.accessToken)
            //         .then((res) => {
            //         })
            //         .catch((err) => { })
            // }, 1000);
            // setintervalobj(interval1)
        });
        // return () => clearInterval(interval);
        return unsubscribe();
    }, [])
    const toggleModal = () => {
        setTimeout(
            () => {
                setModalVisible(!isModalVisible);
            },
            Platform.OS === 'ios' ? 300 : 0,
        );

    };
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
                        closePopover();
                        toggleModal()
                        setViewLoading(false);

                    })
                    .catch((err) => {
                        console.log(err)
                    })
            }
            else {
                setViewLoading(false);
            }
        }
        else {
            setViewLoading(false);
        }

    }
    const Getchatlistbyroomid = async () => {
        if (user !== null && user !== "" && user !== undefined) {
            await getallchatmessage(user?.id, roomId, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    setViewLoading(false);
                    let Data = res.data?.chatList?.sort((a, b) => Date.parse(a?.createdDate) - Date.parse(b?.createdDate))
                    setProductchat(res.data)
                    setAllchatmessage(Data)
                    setTimeout(() => {
                        Getchatlistbyroomid()
                        isReadMessege(user?.id, roomId, auth0Tokeninfo?.accessToken)
                            .then((res) => {
                            })
                            .catch((err) => { })
                    }, 1000);
                    if (Data.length > 0) {
                        Data.map((item) => (
                            setClearChat(item)
                        ))
                    }
                })
                .catch((err) => {
                    setProductchat([])
                    setAllchatmessage([])
                    setViewLoading(false);
                })
        }
    }
    const sendmessage = () => {
        if (description === null || description === "" || description === undefined) {
            // setdescriptionError('Please Fill description')
            return;
        }
        if (user !== null && user !== "" && user !== undefined) {
            // setViewLoading(true)
            let chatmodel = {
                "userCompanyID": user?.id,
                // "isPublishedLogo": true,
                "targetID": targetID,
                "targetType": "ArticleProductChat",
                "fromUserCompanyId": user?.id,
                "toUserCompanyId": Productchat?.toUserCompanyDetail?._id,
                "description": description,
                // "isRead": false,
                "createdBy": user?.id,
                "updatedBy": user?.id,
                "createdDate": new Date(),
                "updatedDate": new Date(),
                "isDeleted": false,
                "roomID": roomId,
            }
            console.log("chatmodel ->", JSON.stringify(chatmodel))
            createchat(user?.id, JSON.stringify(chatmodel), auth0Tokeninfo?.accessToken)
                .then((res) => {
                    setdescription('');
                    setViewLoading(false)
                    console.log("chates=>", res.data)
                    Getchatlistbyroomid();

                })
                .catch((err) => {
                    console.log("100=>", err)
                    setViewLoading(false)
                    // Alert.alert('Error' + "please contact administrator");
                })
        }
    }
    const ScrollViewChanges = () => {
        scrollViewRef.current.scrollToEnd({ animated: false })
    }
    const ClearChat = async (roomID) => {
        console.log('chatId=>', roomID)
        if (roomID !== null && roomID !== undefined && roomID !== "") {
            // setViewLoading(true);
            await clearChat(user?.id, roomID, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("resProductchatDelete", res.data)
                    if (responseType === "Success") {
                        Getchatlistbyroomid();
                    }
                    else {

                        setViewLoading(false);
                    }
                })
                .catch((err) => {
                    setViewLoading(false);

                })
        }
        else {
            setViewLoading(false);

        }
    }
    const onOpen = (ProductID) => {
        // clearInterval(interval)
        toggleModal()
        navigation.push('Product_Detail', { ProductID })
        // if (mapID !== null && mapID !== undefined && mapID !== "") {
        //     if (productID !== null && productID !== "" && productID !== undefined) {
        //         let ProductID = productID;
        //         let combinationID = CombinationID;
        //         let url = Url
        //         console.log("ProductID=>302", ProductID)
        //         console.log("combinationID=>325", combinationID)
        //         // setProductDetails("")
        //         // setproductID("")
        //         navigation.push('Product_Detail', { ProductID, combinationID, url })
        //     }
        //     else {
        //         let ProductID = null;
        //         let url = Url
        //         let combinationID = CombinationID;
        //         // setProductDetails("")
        //         // setproductID("")
        //         navigation.push('Product_Detail', { ProductID, combinationID, url })
        //     }
        // }
        // else {
        //     if (Url.slice(0, 4) === 'http') {
        //         Linking.openURL(Url);
        //     }
        //     else {
        //         Linking.openURL("https://" + Url)
        //     }
        // }
    }
    return (

        <Provider>
            <SafeAreaView style={MainStyle.safeAreaView}>
                <KeyboardAvoidingView
                    // keyboardVerticalOffset={Platform.OS == 'android' ? dynamicSize(25) : 0}
                    keyboardVerticalOffset={Platform.select({ ios: 100, android: 500 })}
                    style={{ flex: 1 }}
                    behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
                >
                    {/* <KeyboardAwareScrollView
                    keyboardShouldPersistTaps={'handled'}
                    contentContainerStyle={{ paddingBottom: getBottomSpace() }}>
                    <Loader visible={viewLoading} /> */}
                    <View style={styles.header}>
                        <View style={{ flex: 1 }}>
                            <View style={styles.Left_View}>
                                <Ripple
                                    onPress={backButtonClick}
                                    rippleContainerBorderRadius={50}
                                    style={styles.backarrow}
                                >
                                    <AntDesign name="arrowleft" size={21} color="black" />
                                </Ripple>
                                {
                                    Productchat?.toUserCompanyDetail?.profilePicture ?
                                        <Image
                                            source={{ uri: baseURL + Productchat?.toUserCompanyDetail?.profilePicture }}
                                            style={styles.ProfileImg}
                                        />
                                        : <Image
                                            source={require('../assets/Images/Profile.png')}
                                            style={styles.ProfileImg}
                                        />
                                }
                                <View style={{ flex: 1 }}>
                                    <Text numberOfLines={2} style={styles.ContentTitle}>
                                        {Productchat?.toUserCompanyDetail?.name}
                                    </Text>
                                    {/* <Text style={styles.onlinetext}>
                            </Text> */}
                                </View>
                            </View>
                        </View>
                        <View style={styles.Right_View}>
                            <Ripple
                                rippleContainerBorderRadius={50}
                                ref={touchableRef}
                                onPress={openPopover}
                                style={styles.Width2}>
                                <Entypo name="dots-three-vertical" size={24} color="black" />
                            </Ripple>
                        </View>
                        <View>
                            <Popover
                                contentStyle={styles.content}
                                arrowStyle={styles.arrow}
                                placement="bottom"
                                backgroundStyle={styles.background}
                                onClose={closePopover}
                                visible={popoverVisible}
                                fromRect={popoverAnchorRect}
                                supportedOrientations={['portrait', 'landscape']}>

                                <View style={styles.flex5}>
                                    <TouchableOpacity style={styles.iconcontainer}
                                        onPress={() => {

                                            // infopage(targetID);
                                            // toggleModal()
                                            GetProductDetlis(targetID)
                                        }}>
                                        <AntDesign name="infocirlce" size={18} color={Color.black} />
                                        <Text style={[styles.text, { color: Color.black },]}>Info</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.iconcontainer}
                                        onPress={() => {
                                            closePopover();
                                            ClearChat(clearchat.roomID);
                                        }}>
                                        <AntDesign name="message1" size={18} color={Color.black} />
                                        <Text style={[styles.text, { color: Color.black },]}>Clear Chat</Text>
                                    </TouchableOpacity>
                                </View>
                            </Popover>
                        </View>
                    </View>
                    <ScrollView
                        ref={scrollViewRef}
                        onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: false })}
                    >
                        {Allchatmessage.length > 0 ?
                            Allchatmessage.map((item, i) => (
                                <View key={i}>
                                    <View style={styles.aligncenter}>
                                    </View>
                                    {
                                        item.fromUserCompanyId !== user?.id ?
                                            <View style={styles.alignstart}>
                                                <View style={styles.leftMessage} >
                                                    {((item.description.split('.co').length - 1) > 0 || (item.description.split('http').length - 1) > 0 || (item.description.split('www.').length - 1) > 0) ?
                                                        <Text style={styles.msgfontsize}
                                                            onPress={() => { handelurl(item.description) }} >
                                                            {item.description}
                                                        </Text>
                                                        :
                                                        <Text style={styles.msgfontsize} selectable>
                                                            {item.description}
                                                        </Text>

                                                    }
                                                </View>
                                                <Text style={styles.msgtime}> {moment(item.createdDate).format('hh:mm A')}</Text>
                                            </View>
                                            :
                                            <View style={styles.alignend}>
                                                <View style={styles.rightMessage}>
                                                    {/* } {(item.description.split('.co').length - 1) === 0 */}
                                                    {((item.description.split('.co').length - 1) > 0 || (item.description.split('http').length - 1) > 0 || (item.description.split('www.').length - 1) > 0) ?
                                                        <Text style={[styles.msgfontsizeright, {}]}
                                                            onPress={() => { handelurl(item.description) }} >
                                                            {item.description}
                                                        </Text>
                                                        :
                                                        <Text style={styles.msgfontsizeright} selectable>
                                                            {item.description}
                                                        </Text>

                                                    }
                                                </View>
                                                <Text style={styles.msgtime}>{moment(item.createdDate).format('hh:mm A')}</Text>
                                            </View>
                                    }
                                </View>
                            ))
                            :
                            <Text style={styles.emptynotitext}>
                                You have no new messages
                            </Text>}
                    </ScrollView>
                    <View style={styles.sendmsgcontainer}>
                        <View style={styles.Textbox}>
                            <TextInput
                                // onTouchStart={() => scrollViewRef.current.scrollToEnd({ animated: false })}
                                multiline={true}
                                placeholder="Enter text here"
                                style={styles.textinput}
                                value={description}
                                onChange={(e) => {
                                    setdescription(e.nativeEvent.text)
                                    setdescriptionError('')
                                }}
                            />
                        </View>
                        <Ripple style={styles.sendiconcontainer} onPress={sendmessage} rippleContainerBorderRadius={10}>
                            <Ionicons name="send" size={20} color={Color.white} />
                        </Ripple>
                    </View>
                    <Modal isVisible={isModalVisible}>
                        <View style={styles.containerStyle}>
                            <View style={styles.modalheader}>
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
                                {ProductDetails?.articleImage.length > 0 ?
                                    <View style={styles.slide1}>
                                        <Image
                                            resizeMode='contain'
                                            source={{ uri: baseURL + (ProductDetails?.articleImage[0]).filePath }}
                                            style={styles.dealImage}
                                        />
                                    </View>
                                    :
                                    <View style={styles.ProductImageContainer}>
                                        <Image
                                            resizeMode='contain'
                                            source={require("../assets/Images/noproduct.jpg")}
                                            style={styles.dealImage}
                                        />
                                    </View>
                                }
                                <Text style={styles.ContentTitle}>{ProductDetails?.articleName ? ProductDetails?.articleName : "N/A"}</Text>
                                <View style={styles.buttonContainer3}>
                                    <LeftIconButton
                                        // onPress={() => { onOpen(ProductDetails?.oldScanURL) }}
                                        onPress={() => { onOpen(ProductDetails._id) }}
                                        showLoader={false}
                                        title={'Product Details'}
                                        // icon={'folderopen'}
                                        color={Color.white}
                                        backgroundColor={Color.green}
                                    />
                                </View>
                            </View>
                        </View>
                    </Modal>
                    <Height height={50} />
                    {/* </KeyboardAwareScrollView> */}
                </KeyboardAvoidingView>
                <MainTabScreen active='home' />

            </SafeAreaView>
            {/* </KeyboardAvoidingView > */}
        </Provider >

    );
};

const styles = StyleSheet.create({
    text: {
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
        marginLeft: 5,
    },
    iconcontainer: {
        flexDirection: 'row',
        alignItems: "center",
        paddingVertical: 8,
    },
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.41)',
    },

    arrow: {
        borderTopColor: 'white',
    },
    content: {
        // width: 120,
        paddingHorizontal: 10,
        paddingVertical: 8,
        backgroundColor: 'white',
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
    },
    Width2: {
        height: 35,
        width: 35,
        alignItems: "center",
        justifyContent: 'center',

        borderRadius: 50,
    },
    Right_View: {
        width: 45,
        alignItems: 'center',
        justifyContent: 'center'
    },
    backarrow: {
        marginRight: 5,
        height: 35,
        width: 35,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textinput: {
        marginLeft: 6,
        marginRight: 6,
        width: '95%',
        maxHeight: 150,
        minHeight: Platform.OS === 'ios' ? 45 : 45,
        backgroundColor: 'transparent'
    },
    sendmsgcontainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginVertical: 15,
        backgroundColor: 'transparent',
    },
    sendiconcontainer: {
        backgroundColor: Color.themeColor,
        height: 45,
        width: 45,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    Textbox: {
        marginHorizontal: 15,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        alignContent: 'center',
        backgroundColor: Color.white,
        borderRadius: 10,
        elevation: 0,
        paddingHorizontal: 15,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        // backgroundColor: 'transparent',
        // paddingTop: 10,
        // paddingBottom: 10,
        width: '75%',
        color: Color.black,
        opacity: 0.7
    },
    msgfontsize: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',

    },
    msgfontsizeright: {
        fontSize: 14,
        color: Color.white,
        fontFamily: 'Poppins-Regular',
    },
    msgtime: {
        fontSize: 8,
        color: Color.black,
        marginLeft: 5,
        fontFamily: 'Poppins-Regular',
    },
    rightMessage: {
        backgroundColor: Color.themeColor,
        marginVertical: 5,
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        borderBottomRightRadius: 2,
        borderBottomLeftRadius: 15,
    },
    leftMessage: {
        backgroundColor: Color.white,
        marginVertical: 5,
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        borderBottomRightRadius: 15,
        borderBottomLeftRadius: 2,
    },
    msgdatetext: {
        fontSize: 11,
        color: Color.black,
        fontFamily: 'Poppins-Regular',
        lineHeight: 16,
    },
    alignend: {
        alignItems: 'flex-end',
        marginHorizontal: 15,
    },
    alignstart: {
        alignItems: 'flex-start',
        maxWidth: '75%',
        marginHorizontal: 15,
    },
    aligncenter: {
        alignItems: 'center',
    },
    msgdatecontainer: {
        backgroundColor: Color.white,
        marginVertical: 10,
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 50,
    },
    onlinetext: {
        fontSize: 12,
    },
    ContentTitle: {
        fontSize: 16,
        fontFamily: 'Poppins-SemiBold',
        color: Color.themeblack,
        lineHeight: 24,
        flexWrap: 'nowrap'
    },
    Left_View: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ProfileImg: {
        height: 50,
        width: 50,
        borderRadius: 100,
        marginRight: 15,
    },
    header: {
        backgroundColor: Color.white,
        elevation: 3,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 16,
        paddingVertical: 8,
        paddingRight: 15,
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
    modalcontant: {
        alignItems: 'center',

    },
    buttonContainer3: {
        marginVertical: 10,
    },
    closeicon: {
        position: 'absolute',
        right: 8,
        top: 8,
    },
    dealImage: {
        width: 240,
        height: 240,
        alignSelf: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        // borderRadius:20
    },
    slide1: {
        width: 240,
        height: 240,
        borderRadius: 20,
        marginVertical: 10,
    },
    prodname: {

    }

});
export default Message;
