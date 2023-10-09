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
import { Divider, Badge } from 'react-native-paper';
import { Color, SIZES } from '../constants/Constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Popover, usePopover } from 'react-native-modal-popover';
import Ripple from 'react-native-material-ripple';
import { useNavigation } from '@react-navigation/native';
import { contentUrl } from '../../config';
// components
import {
    LeftIconButton,
    TextButton,
    RoundIconButton,
} from '../components/Button';
import { Item } from 'react-native-paper/lib/typescript/components/List/List';

// create a component

export const MyWishListItem = props => {
    const { item, MyWishlistRemoved, onimagePress, onimage1Press, } = props;

    const [HeartActive, setHeartActive] = useState(true);
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();
    // const OnHeartClick = () => {
    //     if (HeartActive === true) {
    //         setHeartActive(false);
    //     } else {
    //         setHeartActive(true);
    //     }
    // };
    let FullPath = `${contentUrl + item.articlePics}`;

    return (
        <Pressable style={styles.dataripple}>
            <View style={styles.similarSubBox}>
                {(item.articlePics != null && item.articlePics != "") ? (
                    <Ripple onPress={() => { onimagePress(item._id) }}>
                        <View>
                            <Image
                                source={{ uri: FullPath }}
                                resizeMode="contain"
                                style={styles.similarmainimg}
                                onError={(e) => {
                                    e.target.onerror = null
                                    e.target.src = '../assets/Images/noproduct.jpg'
                                }}
                            />
                        </View>
                    </Ripple>
                ) : (
                    <Ripple onPress={() => { onimagePress(item._id) }}>
                        <View>
                            <Image
                                source={require("../assets/Images/noproduct.jpg")}
                                resizeMode="contain"
                                style={styles.similarmainimg}
                            />
                        </View>
                    </Ripple>
                )}
                <Text style={styles.similarItemText}>
                    {item.articleName}
                </Text>

                <View style={styles.alarmicon}>
                    <TouchableOpacity onPress={() => { MyWishlistRemoved(item); }} style={styles.delete}>
                        <FontAwesome name="trash" size={19} color={Color.red} />
                    </TouchableOpacity>

                </View>
                <View style={styles.hearticon}>
                    {item.isMyWishList === false ? (
                        <TouchableOpacity onPress={() => { MyWishlistRemoved(item); }}>
                            <AntDesign name="hearto" size={20} color={Color.pink} />
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity onPress={() => { MyWishlistRemoved(item); }}>
                            <AntDesign name="heart" size={20} color={Color.pink} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </Pressable>
    );
};

// define your styles
const styles = StyleSheet.create({
    textfontsize: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
        color: Color.themeblack,
        lineHeight: 18,
        marginLeft: 5,
    },
    alarm: {
        flexDirection: "row",
        alignItems: 'center',
        marginTop: 4,
    },
    edit: {
        flexDirection: "row",
        alignItems: 'center',
        marginTop: 8,
    },
    delete: {
        flexDirection: "row",
        alignItems: 'center',
    },
    arrow: {
        borderTopColor: 'white',
    },
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.41)',
    },
    content: {
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: 'white',
        borderRadius: 8,

    },
    removetext: {
        color: Color.red,
        fontFamily: 'Poppins-Medium',
        fontSize: 13,
        lineHeight: 18,
        marginLeft: 4,
    },
    editbtn: {
        backgroundColor: Color.themeColor,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        height: 30,
        paddingHorizontal: 8,
        marginHorizontal: 5,
        borderRadius: 6,
    },
    removebtn: {
        backgroundColor: Color.white,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        height: 30,
        paddingHorizontal: 8,
        marginHorizontal: 5,
        borderRadius: 6,
    },
    flexrow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    subtitletext: {
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        color: '#898686',
    },
    subtitle1: {
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-SemiBold',
        color: Color.themeblack,
    },
    title: {
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Bold',
        color: Color.themeblack,
    },
    edittext: {
        color: Color.white,
        fontFamily: 'Poppins-Medium',
        fontSize: 13,
        lineHeight: 18,
        marginLeft: 4,
    },
    dealImage: {
        height: 100,
        width: 100,
    },
    bgwhite: {
        backgroundColor: Color.white,
        flexDirection: 'row',

        marginBottom: 9,
        borderRadius: 10,
        padding: 10,
        shadowColor: 'black',
        shadowOffset: {
            width: 1,
            height: 1,
        },
        shadowOpacity: 0.8,
        shadowRadius: 2.92,
        elevation: 2,
    },
    // component
    remarksubtitle: {
        color: 'gray',
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        marginBottom: 0,
        marginTop: 4,
    },
    remarkbox: {
        backgroundColor: 'white',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: '#cacaca',
        // height: 60,
        width: 160,
        marginBottom: 6,
        marginTop: 5,
    },
    alarmicon: {
        backgroundColor: 'white',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        height: 35,
        width: 35,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 50,
        position: 'absolute',
        top: 0,
        right: 5,
        zIndex: 1000,
        alignItems: 'center',
    },
    hearticon: {
        backgroundColor: 'white',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        height: 35,
        width: 35,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 50,
        position: 'absolute',
        top: 0,
        left: 5,
        alignItems: 'center',
    },
    subcategorytext: {
        color: Color.black,
        fontFamily: 'Poppins-Regular',
        fontSize: 10,
        // fontSize:SIZES.base,
        marginBottom: 0,
    },
    remarkTitle: {
        color: Color.black,
        fontFamily: 'Poppins-Medium',
        fontSize: 14,
        marginBottom: 0,
    },
    similarItemText: {
        color: Color.black,
        fontFamily: 'Poppins-Medium',
        fontSize: 16,
        lineHeight: 18,
        marginBottom: 0,
        marginTop: 4,
        paddingVertical: 5,
    },
    similarmainimg: {
        width: 140,
        marginHorizontal: 13,
        borderRadius: 5,
        height: 140,
        marginBottom: 5,
    },
    dataripple: {
        backgroundColor: 'white',
        width: '48%',
        marginBottom: 10,
        borderRadius: 8,
        paddingTop: 10,
        paddingBottom: 5,
        paddingHorizontal: 5,
        alignItems: 'center',
        justifyContent: 'center',
        // elevation: 1,
        borderColor: '#CACACA',
        borderWidth: 0.5,
        marginRight: 5,
    },
    similarSubBox: {
        marginHorizontal: 0,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },

    SimilarData2: {},
});
