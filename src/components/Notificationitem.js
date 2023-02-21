//import liraries
import React, { Component, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Image,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { Divider, Badge, Modal, Button } from 'react-native-paper';
import { Color, Shadow, SIZES } from '../constants/Constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Popover, usePopover } from 'react-native-modal-popover';
import Ripple from 'react-native-material-ripple';
import { baseURL } from "../../config";
import moment from 'moment';
import { useSelector } from 'react-redux';
// create a component
export const Notificationitem = props => {
    const { user } = useSelector(state => state.userReducer);
    const { item, onPressMessage, onreplypress, onopenpress, ondeletepress } = props;
    console.log('itemPraveen=>', item)
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();

    return (
        <Pressable
            onPress={() => { onPressMessage(item) }}
            style={[styles.Notifi_Main_View, { backgroundColor: item.chatMessageDetail._id !== null ? (item.chatMessageDetail.fromUserCompanyId !== user?.id) && (item.chatMessageDetail.isRead === false) ? 'lightblue' : 'white' : 'white' }]}>
            <View style={styles.Notifi_Content}>
                <View style={styles.Left_View}>
                    {
                        item?.profilePicture ?
                            <Image
                                // source={item.image}
                                source={{ uri: baseURL + item?.profilePicture }}
                                style={styles.ProfileImg}
                            />
                            : <Image
                                source={require('../assets/Images/Profile.png')}
                                style={styles.ProfileImg}
                            />
                    }

                </View>
                <View style={styles.Center_View}>
                    <Text style={styles.ContentTitle}>
                        {item.name}
                    </Text>
                    {item?.chatMessageDetail?.description !== null ?
                        <Text numberOfLines={1} style={styles.ContentText}>
                            {item?.chatMessageDetail?.description}
                        </Text>
                        : <></>}
                </View>
                <View style={styles.Right_View}>
                    <Ripple
                        rippleContainerBorderRadius={50}
                        style={styles.Width2}
                        ref={touchableRef}
                        onPress={openPopover}>
                        <Entypo name="dots-three-vertical" size={24} color="black" />
                    </Ripple>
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
                                        onPressMessage(item)
                                        closePopover();
                                    }}>
                                    <AntDesign name="folderopen" size={18} color={Color.themeColor} />
                                    <Text style={[styles.text, { color: Color.themeColor },]}>Open</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.iconcontainer}
                                    onPress={() => {
                                        onPressMessage(item)
                                        closePopover();
                                    }}>
                                    <FontAwesome name="reply" size={18} color={Color.themeblue} />
                                    <Text style={[styles.text, { color: Color.themeblue },]}>Reply</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.iconcontainer}
                                    onPress={() => {
                                        ondeletepress(item);
                                        closePopover();
                                    }}
                                >
                                    <FontAwesome name="trash" size={18} color={Color.red} />
                                    <Text style={[styles.text, { color: Color.red },]}>Delete</Text>
                                </TouchableOpacity>

                            </View>
                        </Popover>
                    </View>

                </View>
            </View>
            <View style={styles.Notifi_Content}>
                <View style={styles.Center_View}>
                    {item?.chatMessageDetail?.updatedDate !== '0001-01-01T00:00:00' ?
                        <Text style={styles.LabelText}>{(moment(item?.chatMessageDetail?.createdDate).calendar()).split("Today at")}</Text>
                        : <></>}
                </View>
            </View>
        </Pressable>
    );
};
const styles = StyleSheet.create({
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.41)',
    },

    arrow: {
        borderTopColor: 'white',
    },
    Width2: {
        height: 35,
        width: 35,
        alignItems: "center",
        justifyContent: 'center',

        borderRadius: 50,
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
        marginTop: 5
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
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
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
        marginTop: 10,
    },
    Center_View: {
        width: '75%',
        marginRight: 5,
    },
    Right_View: {
        width: '10%',
        marginLeft: 5,
        alignItems: 'flex-end',
        marginTop: 10,
    },

    MainContainer: {
        backgroundColor: '#F2F2F2',
        paddingBottom: 0,
        flex: 1,
    },
    contentView: {
        paddingVertical: 3,
        // paddingHorizontal: 10,
        marginVertical: 10,
    },

    MainTitle: {
        fontSize: 18,
        marginTop: 7,
        marginBottom: 0,
        marginHorizontal: 19,
        alignContent: 'center',
        justifyContent: 'center',
        fontFamily: 'Poppins-Medium',
    },


})