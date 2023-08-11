import React, { Component } from 'react';
import { useEffect, useState, useRef } from 'react';
import {
    Image,
    ImageBackground,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Pressable,
    useWindowDimensions,
    TextInput,
    FlatList,
    Picker,
    RefreshControl,
    Alert,
    Platform,
} from 'react-native';

import AntDesign from 'react-native-vector-icons/AntDesign';
import Ripple from 'react-native-material-ripple';
import { Color, mobileView, Shadow, SIZES } from '../constants/Constants';
import { useSelector } from 'react-redux'
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import { Popover, usePopover } from 'react-native-modal-popover';
import { Notificationitem } from '../components/Notificationitem';
import { Button, Paragraph, Dialog, Modal, Provider, Divider } from 'react-native-paper';
import Loader from '../components/Loader';
// styles
import MainStyle from '../Style/Styles';
import { getallchatlist, deleteChat, isReadMessege } from '../app/Api/ChatApi/api';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';

const wait = timeout => {
    return new Promise(resolve => setTimeout(resolve, timeout));
};

const Notification = ({ route }) => {
    //   List
    const navigation = useNavigation();
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const [chatId, setChatId] = useState('')

    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();
    const [Productchat, setProductchat] = useState([]);
    const [visible1, setVisible1] = React.useState(false);
    
    const showModal = (item) => {
        setChatId(item)
        setTimeout(
            () => {
                setVisible1(true);
            },
            Platform.OS === 'ios' ? 300 : 0,
        );

    }
    const hideModal = () => setVisible1(false);
    const [refreshing, setRefreshing] = React.useState(false);
    const [viewLoading, setViewLoading] = useState(false);
    const backButtonClick = () => {
        navigation.goBack()
    }
    useEffect(() => {
        console.log("auth0Tokeninfo =", auth0Tokeninfo?.accessToken)
        Getproductchat();
        const unsubscribe = navigation.addListener('focus', () => {
            Getproductchat();
        });
        return unsubscribe;
    }, [])
    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        Getproductchat()
        // wait(1500).then(() => setRefreshing(false));
    }, []);
    const GotoMessage = async (item) => {
        if (user !== null && user !== "" && user !== undefined) {
            setViewLoading(true);
            await isReadMessege(user?.id, item?.roomID, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("resProductchatdata", res.data)
                    setViewLoading(false)
                })
                .catch((err) => { })
            setViewLoading(false)
        }
        else {
            setViewLoading(false)
        }
        console.log("roomitem=", item)
        let roomId = item?.roomID;
        let targetID = item?.chatMessageRoomDetail?.targetID;
        console.log("roomId", roomId)
        if (roomId !== null) {
            setViewLoading(false)
            navigation.push('Message', { roomId: roomId, targetID: targetID });
        }
        else {
            setViewLoading(false)
            Alert.alert("please contact administrator");
        }

    };
    const containerStyle = {
        backgroundColor: 'white',
        marginHorizontal: 30,
        borderRadius: 10,
        width: mobileView ? '90%' : 400,
        alignSelf:'center',
    };
    const Deletechat = async (roomID) => {
        setVisible1(false)
        console.log('chatId=>', roomID)
        if (roomID !== null && roomID !== undefined && roomID !== "") {
            setViewLoading(true);
            await deleteChat(user?.id, roomID, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("resProductchatDeletechat", res.data)
                    if (responseType === "Success") {
                        Getproductchat();
                    }
                    else {
                        setRefreshing(false)
                        setViewLoading(false);
                    }
                })
                .catch((err) => {
                    setViewLoading(false);
                    setRefreshing(false)
                })
        }
        else {
            setViewLoading(false);
            setRefreshing(false)
        }
    }
    const Getproductchat = async () => {
        if (user !== null && user !== "" && user !== undefined) {
            setViewLoading(true);
            await getallchatlist(user?.id, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("resProductchat", res.data)
                    setProductchat(res.data)
                    setViewLoading(false);
                    setRefreshing(false)
                })
                .catch((err) => {
                    setProductchat([])
                    setViewLoading(false);
                    setRefreshing(false)
                })
        }
    }
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <Loader visible={viewLoading} />
            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <View style={styles.contentView}>
                    <View style={styles.header}>
                        <Ripple
                            style={styles.backarrow}
                            onPress={backButtonClick}
                        >
                            <AntDesign name="arrowleft" size={21} color="black" />
                        </Ripple>
                        <View>
                            <Text style={styles.icontext}>Inbox</Text>
                        </View>
                        <View style={styles.searchicons}>
                            <TouchableOpacity></TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.SimilarData}>
                        <FlatList
                            keyboardDismissMode={'on-drag'}
                            data={Productchat}
                            renderItem={({ item }) => (
                                <Notificationitem
                                    item={item}
                                    onPressMessage={(item) => {
                                        GotoMessage(item);
                                    }}
                                    ondeletepress={(item) => {
                                        showModal(item);
                                        console.log("itemk;lfdjbn=>", item)
                                    }} />
                            )}
                            keyExtractor={({ item }, index) => index.toString()}
                        />
                    </View>
                </View>
            </ScrollView>
            <Modal
                visible={visible1}
                onDismiss={hideModal}
                contentContainerStyle={containerStyle}>
                <View>
                    <View style={styles.modalheader}>
                        <Text style={styles.modalheadertext}>Delete {chatId?.name} ?</Text>
                    </View>
                    <View style={styles.modaltext}>
                        <Text style={styles.modaltexttext}>
                            Do you want to delete {chatId?.name} ?
                        </Text>
                        <View style={styles.flexbutton}>
                            <Button style={styles.canclebtn} onPress={hideModal}>
                                <Text style={styles.textcolor}>Cancel</Text>
                            </Button>
                            <Button style={styles.okbtn} onPress={() => { hideModal, Deletechat(chatId?.roomID) }} >
                                <Text style={styles.textcolor}>OK</Text>
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>
            <Height height={50} />
            <MainTabScreen active='home' />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    textcolor: {
        color: Color.black,
        fontSize: SIZES.font12,
    },
    canclebtn: {
        borderWidth: 0.5,
        borderColor: 'black',
        marginTop: 20,
        padding: 0,
        marginRight: 10,
        color: 'black',
    },
    okbtn: {
        borderWidth: 0.5,
        backgroundColor: Color.gray,
        marginTop: 20,
        paddingVertical: 0,
    },
    modaltexttext: {
        fontSize: 18,
        color: 'black',
    },

    modalheadertext: {
        fontSize: 15,
        color: Color.white,
        fontFamily: 'Poppins-SemiBold',
        lineHeight: 20,
    },
    flexbutton: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    modaltext: {
        padding: 10,
    },
    modalheader: {
        backgroundColor: 'red',
        padding: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    text: {
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
        marginLeft: 15,
    },
    iconcontainer: {
        flexDirection: 'row',
        alignItems: "center",
        paddingVertical: 8,
    },
    content: {
        width: 120,
        paddingHorizontal: 5,
        paddingVertical: 8,
        backgroundColor: 'white',
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 15,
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
        fontSize: 20,
        lineHeight: 28,
        fontFamily: 'Poppins-Medium',
        color: Color.black,
    },
    Imageview: {
        marginLeft: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    MainImage: {
        height: 350,
        width: 350,
    },
    EmptyTitle: {
        color: Color.black,
        fontFamily: 'Poppins-Semibold',
        fontSize: SIZES.font22,
        marginLeft: 10,
    },
    EmptySubTitle: {
        color: Color.lightGray,
        fontFamily: 'Poppins-Regular',
        fontSize: 16,
        marginVertical: 13,
    },
    ProfileImg: {
        height: 45,
        width: 45,
        borderRadius: 80,
        elevation: 5,
    },
    ContentText: {
        color: Color.black,
        fontFamily: 'Poppins-Regular',
        fontSize: 13,
        marginVertical: 3,
    },
    ContentTitle: {
        color: Color.black,
        fontFamily: 'Poppins-Medium',
        fontSize: 14,
    },
    TimeText: {
        color: Color.black,
        fontFamily: 'Poppins-Medium',
        fontSize: 13,
        marginLeft: 10,
    },
    TrashIcon: {
        height: 40,
        width: 40,
        borderRadius: 10,
        padding: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    LeftIcon: {
        color: Color.black,
    },
    ModalTitle: {
        color: Color.black,
        fontFamily: 'Poppins-SemiBold',
        fontSize: 15,
        marginBottom: 0,
        marginLeft: 9,
        marginTop: 5,
    },
    Notifi_Main_View: {
        marginBottom: 10,
        marginHorizontal: 15,
        backgroundColor: 'white',
        elevation: 6,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 9,
    },
    Notifi_Content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    Left_View: {
        width: '15%',
        marginRight: 5,
        alignItems: 'flex-start',
        marginTop: 16,
    },
    Center_View: {
        width: '75%',
        marginRight: 5,
    },
    Right_View: {
        width: '10%',
        marginLeft: 5,
        alignItems: 'flex-end',
        marginTop: 16,
    },

    MainContainer: {
        backgroundColor: '#F2F2F2',
        paddingBottom: 0,
        flex: 1,
    },



});
export default Notification;
