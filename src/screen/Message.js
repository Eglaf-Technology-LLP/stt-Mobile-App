/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    View,
    SafeAreaView,
    TextInput,
    Text,
    Image,
    TouchableOpacity,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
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
import { getallchatlist, getallchatmessage , createchat } from '../app/Api/ChatApi/api';
import { baseURL } from "../../config";
import Loader from '../components/Loader';
// components
import { LeftIconButton } from '../components/Button';

import { Provider } from 'react-native-paper';
const Message = ({ route}) => {
    const { roomId } = route.params;
    const navigation = useNavigation();
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);

    useEffect(() => {
        const interval = setInterval(() => {
            Getchatlistbyroomid();
        }, 10000);
        return () => clearInterval(interval);
    }, [])
    const [Productchat, setProductchat] = useState([]);
    const [Allchatmessage, setAllchatmessage] = useState([]);
    const [refreshing, setRefreshing] = React.useState(false);
    const [viewLoading, setViewLoading] = useState(false);
    const [description, setdescription] = useState('')
    const [descriptionError, setdescriptionError] = useState('')

    const backButtonClick = () => {

        navigation.goBack()

    }
    const infopage = () => {
        navigation.navigate('Mystuff_Detail', {});
    }
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();
    const Getchatlistbyroomid = async () => {
        if (user !== null && user !== "" && user !== undefined) {
            setViewLoading(true);
            await getallchatmessage(user?.id, roomId, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("resProductchat", res.data)
                    let Data = res.data?.chatList?.sort((a, b) => Date.parse(a?.createdDate) - Date.parse(b?.createdDate))
                    setProductchat(res.data)
                    setAllchatmessage(Data)
                    console.log("resProductchat After date", Data)
                    setViewLoading(false);
                    setRefreshing(false)
                    let temp = [];
                    // if (Data !== null && Data !== undefined) {
                    //     Data.map((item) => {
                    //         const messageModel = {
                    //             _id: res.data.?_id,
                    //             text: item.message,
                    //             createdAt: item.createdDate,
                    //             user: {
                    //                 _id: item.fromUserID,
                    //                 email: email,
                    //                 // avatar: config.contentUrl + oppositeUserId?.imagePath

                    //             }
                    //         }
                    //         temp.push(messageModel)
                    //     })
                    // }
                    // setAllchatmessage(temp)
                })
                .catch((err) => {
                    setProductchat([])
                    setAllchatmessage([])
                    setViewLoading(false);
                    setRefreshing(false)
                })
        }
    }
    const sendmessage = () => {
        if (description === null || description === "" || description === undefined) {
            // setdescriptionError('Please Fill description')
            return;
        }
        if (user !== null && user !== "" && user !== undefined) {
            setViewLoading(true)
            let chatmodel = {
                "userCompanyID": user?.id,
                // "isPublishedLogo": true,
                // "targetID": ProductDetails?._id,
                "targetType": "ArticleProductChat",
                "fromUserCompanyId": user?.id,
                "toUserCompanyId": Productchat?.toUserCompanyDetail?._id,
                "description": description,
                "isRead": false,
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
                    setViewLoading(false)
                    console.log("chates=>", res.data)
                    Alert.alert("your complain is submit ")

                })
                .catch((err) => {
                    console.log("100=>", err)
                    setViewLoading(false)
                    Alert.alert('Error' + "please contact administrator");
                })
        }
    }
    return (
        <Provider>
            <SafeAreaView style={MainStyle.safeAreaView}>
            <Loader visible={viewLoading} />

                <View style={styles.header}>
                    <View style={styles.Left_View}>
                        <Ripple
                            onPress={backButtonClick}
                            rippleContainerBorderRadius={50}
                            style={styles.backarrow}
                        >
                            <AntDesign name="arrowleft" size={21} color="black" />
                        </Ripple>
                        <Image
                            source={require('../assets/Images/profile-1.jpg')}
                            style={styles.ProfileImg}
                        />
                        <View>
                            <Text style={styles.ContentTitle}>
                                Will JenkinsWill Jenkins
                            </Text>
                            <Text style={styles.onlinetext}>
                                Online
                            </Text>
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
                                        closePopover();
                                        infopage();
                                    }}>
                                    <AntDesign name="infocirlce" size={18} color={Color.black} />
                                    <Text style={[styles.text, { color: Color.black },]}>Info</Text>
                                </TouchableOpacity>



                            </View>
                        </Popover>
                    </View>
                </View>
                <ScrollView>
                    <View style={styles.aligncenter}>
                        <View style={styles.msgdatecontainer}>
                            <Text style={styles.msgdatetext}>24 October, Sunday</Text>
                        </View>
                    </View>
                    <View style={styles.alignstart}>
                        <View style={styles.leftMessage}>
                            <Text style={styles.msgfontsize}>
                                This is a sample big message with a
                                longer text paragraph
                            </Text>
                        </View>
                        <Text style={styles.msgtime}>10:30 AM</Text>
                    </View>
                    <View style={styles.alignend}>
                        <View style={styles.rightMessage}>
                            <Text style={styles.msgfontsizeright}>
                                This is a sample big message with a
                                longer text paragraph
                            </Text>
                        </View>
                        <Text style={styles.msgtime}>10:30 AM</Text>
                    </View>
                    <View style={styles.alignstart}>
                        <View style={styles.leftMessage}>
                            <Text style={styles.msgfontsize}>
                                This is a sample big message with a
                                longer text paragraph
                            </Text>
                        </View>
                        <Text style={styles.msgtime}>10:30 AM</Text>
                    </View>
                    <View style={styles.alignend}>
                        <View style={styles.rightMessage}>
                            <Text style={styles.msgfontsizeright}>
                                This is a sample big message with a
                                longer text paragraph
                            </Text>
                        </View>

                        <Text style={styles.msgtime}>10:30 AM</Text>
                    </View>
                </ScrollView>
                <View style={styles.sendmsgcontainer}>
                    <View style={styles.Textbox}>
                        <Ripple  rippleContainerBorderRadius={50}>
                            <MaterialIcons name="attachment" size={20} color={Color.gray} />
                        </Ripple>
                        <TextInput
                            multiline={true}
                            placeholder="Enter"
                            style={styles.textinput}
                        />
                    </View>
                    <Ripple style={styles.sendiconcontainer} rippleContainerBorderRadius={10}>
                        <Ionicons name="send" size={20} color={Color.white} />
                    </Ripple>
                </View>
            </SafeAreaView>
        </Provider>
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
        width:'95%',
    },
    sendmsgcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor:'transparent'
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
        marginHorizontal: 17,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        elevation: 0,
        paddingHorizontal: 20,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        // paddingTop: 10,
        // paddingBottom: 10,
        width: '75%',
        color: Color.black,
    },
    msgfontsize: {
        fontSize: 13,
        fontFamily: 'Poppins-Regular',

    },
    msgfontsizeright: {
        fontSize: 13,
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

});
export default Message;
