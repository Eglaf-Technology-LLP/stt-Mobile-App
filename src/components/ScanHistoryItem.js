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
import { Color, SIZES } from '../constants/Constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Popover, usePopover } from 'react-native-modal-popover';
import Ripple from 'react-native-material-ripple';
import { useNavigation } from '@react-navigation/native';
import qs from 'qs';
import { Linking } from 'react-native';
// components
import {
    LeftIconButton,
    TextButton,
    RoundIconButton,
} from '../components/Button';
import moment from 'moment';
// create a component
export const ScanHistoryItem = props => {
    const [HeartActive, setHeartActive] = useState(true);

    // const OnHeartClick = () => {
    //     if (HeartActive === true) {
    //         setHeartActive(false);
    //     } else {
    //         setHeartActive(true);
    //     }
    // };

    const navigation = useNavigation();
    const { item, onPressdelete, onscanClick, onPressedit, onPressShare, selectedelement, SelectedElement } = props;
    console.log("SELECTED eLEMEN=>", SelectedElement)

    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();


    return (
        <Pressable
            android_ripple={{ color: Color.gray }}
            // onPress={onscanClick}
            onPress={() => { SelectedElement.length > 0 ? selectedelement(item) : onscanClick() }}
            delayLongPress={100}
            onLongPress={() => { selectedelement(item) }}
            // style={[styles.qrcodemaincontainer,{ backgroundColor: item?.isDeleted===true ? 'lightblue' : 'white'}]}
            style={[styles.qrcodemaincontainer, { backgroundColor: (SelectedElement.includes(item._id) === true) ? 'lightblue' : 'white' }]}
        // style={[
        //     styles.item,
        //     { backgroundColor: selected ? '#6e3b6e' : '#f9c2ff' },
        //   ]}
        >

            <View style={[styles.qricon]}>
                <MaterialCommunityIcons name="qrcode" size={20} color="black" />
            </View>

            <View style={styles.name}>
                <Text style={styles.title}>{item?.historyName}</Text>
                <Text style={styles.subtext}>{moment(item?.scanDate).format('DD-MM-YYYY')} {moment(item?.scanDate).format('hh:mm A')} {item.url}</Text>
            </View>
            <View style={styles.heartcontainer}>
                {/* <View style={styles.hearticon}>
                    {item?.isMyWishList === true ? (
                        <TouchableOpacity onPress={OnHeartClick}>
                            <AntDesign name="heart" size={20} color={Color.pink} />
                        </TouchableOpacity>
                    ) : (

                        <TouchableOpacity onPress={OnHeartClick}>
                            <AntDesign name="hearto" size={20} color={Color.pink} />
                        </TouchableOpacity>
                    )}
                </View> */}
            </View>
            <TouchableOpacity
                style={styles.Width2}
                ref={touchableRef}
                onPress={openPopover}>
                <Entypo name="dots-three-vertical" size={24} color="black" />
            </TouchableOpacity>
            <View>
                <Popover
                    contentStyle={styles.content}
                    arrowStyle={styles.arrow}
                    placement="bottom"
                    backgroundStyle={styles.background}
                    visible={popoverVisible}
                    onClose={closePopover}
                    fromRect={popoverAnchorRect}
                    supportedOrientations={['portrait', 'landscape']}>
                    <View style={styles.flex5}>
                        <TouchableOpacity style={styles.iconcontainer}
                            onPress={() => {
                                onPressedit();
                                closePopover();
                            }}>
                            <MaterialIcons name="mode-edit" size={18} color={Color.themeblue} />
                            <Text style={styles.text}>Edit</Text>
                        </TouchableOpacity>
                        <Divider />
                        <TouchableOpacity style={styles.iconcontainer}
                            onPress={() => {
                                onPressdelete();
                                closePopover();
                            }}>
                            <FontAwesome name="trash" size={18} color={Color.red} />
                            <Text style={styles.text}>Delete</Text>
                        </TouchableOpacity>
                        <Divider />
                        <TouchableOpacity style={styles.iconcontainer}
                            onPress={() => {
                                onPressShare();
                                closePopover();
                            }}
                        >
                            <FontAwesome name="share-alt" size={18} color={Color.greybtn} />
                            <Text style={styles.text}>Share</Text>
                        </TouchableOpacity>
                        <Divider />
                        {/* <TouchableOpacity style={styles.iconcontainer}
                            onPress={() => {
                                onPressSave();
                                closePopover();
                            }}
                        >
                            <FontAwesome name="save" size={18} color={Color.themeColor} />
                            <Text style={styles.text}>Save</Text>
                        </TouchableOpacity> */}
                        <Divider />
                    </View>
                </Popover>
            </View>

        </Pressable>
    );
};
export const ScanOfflineHistoryItem = props => {
    const { item, onPressdelete, onscanClick, onPressedit, onPressShare, selectedelement, SelectedElement } = props;
    // console.log("itemofflinehistory=>", SelectedElement)
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();
    return (
        <Pressable
            android_ripple={{ color: Color.gray }}
            // onPress={onscanClick}
            onPress={() => { SelectedElement.length > 0 ? selectedelement(item) : onscanClick(item) }}
            delayLongPress={100}
            onLongPress={() => { selectedelement(item) }}
            // style={[styles.qrcodemaincontainer,{ backgroundColor: item?.isDeleted===true ? 'lightblue' : 'white'}]}
            style={[styles.qrcodemaincontainer, { backgroundColor: (SelectedElement.includes(item.id) === true) ? 'lightblue' : 'white' }]}
        // style={[
        //     styles.item,
        //     { backgroundColor: selected ? '#6e3b6e' : '#f9c2ff' },
        //   ]}
        >

            <View style={[styles.qricon]}>
                <MaterialCommunityIcons name="qrcode" size={20} color="black" />
            </View>

            <View style={styles.name}>
                <Text style={styles.title}>{item.HistoryName}</Text>
                <Text numberOfLines={5} style={styles.subtext}>{moment(item?.createdDate).format('DD-MM-YYYY')} {moment(item?.createdDate).format('hh:mm A')} {item.Url}</Text>
            </View>
            <View style={styles.heartcontainer}>
            </View>
            <TouchableOpacity
                style={styles.Width2}
                ref={touchableRef}
                onPress={openPopover}>
                <Entypo name="dots-three-vertical" size={24} color="black" />
            </TouchableOpacity>
            <View>
                <Popover
                    contentStyle={styles.content}
                    arrowStyle={styles.arrow}
                    placement="bottom"
                    backgroundStyle={styles.background}
                    visible={popoverVisible}
                    onClose={closePopover}
                    fromRect={popoverAnchorRect}
                    supportedOrientations={['portrait', 'landscape']}>
                    <View style={styles.flex5}>
                        <TouchableOpacity style={styles.iconcontainer}
                            onPress={() => {
                                onPressedit(item);
                                closePopover();
                            }}>
                            <MaterialIcons name="mode-edit" size={18} color={Color.themeblue} />
                            <Text style={styles.text}>Edit</Text>
                        </TouchableOpacity>
                        <Divider />
                        <TouchableOpacity style={styles.iconcontainer}
                            onPress={() => {
                                onPressdelete(item);
                                closePopover();
                            }}>
                            <FontAwesome name="trash" size={18} color={Color.red} />
                            <Text style={styles.text}>Delete</Text>
                        </TouchableOpacity>
                        <Divider />
                        <TouchableOpacity style={styles.iconcontainer}
                            onPress={() => {
                                onPressShare(item);
                                closePopover();
                            }}
                        >
                            <FontAwesome name="share-alt" size={18} color={Color.greybtn} />
                            <Text style={styles.text}>Share</Text>
                        </TouchableOpacity>
                        <Divider />
                        <Divider />
                    </View>
                </Popover>
            </View>

        </Pressable>
    );
};
export const sendEmail = async (to, subject, body, options = {}) => {
    const { cc, bcc } = options;

    let url = `mailto:${to}`;

    // Create email link query
    const query = ({
        subject: subject,
        body: body,
        cc: cc,
        bcc: bcc
    });

    if (query.length) {
        url += `?${query}`;
    }
    console.log("`?${query}`=>", url)
    // check if we can use this link
    // const canOpen = await Linking.canOpenURL(url);

    // if (!canOpen) {
    //     throw new Error('Provided URL can not be handled');
    // }

    return Linking.openURL('mailto:praveenu416@gmail.com?subject=We need your feedback&body=UserName we need minutes');
}
const styles = StyleSheet.create({
    subtext: {
        fontSize: 13,
        fontFamily: 'Poppins-Regular',
        color: Color.themeblack,
        lineHeight: 20,
    },
    title: {
        fontSize: 15,
        fontFamily: 'Poppins-SemiBold',
        color: Color.themeblack,
        lineHeight: 20,
    },
    text: {
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        color: Color.themeblack,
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
    heartcontainer: {
        width: '10%',
        alignItems: "center",
    },
    Width2: {
        width: '10%',
        alignItems: "center",
    },
    name: {
        width: '70%',
    },
    qricon: {
        width: '10%',
        alignItems: "center",
    },
    hearticon: {

        backgroundColor: 'white',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 4 : 3,
        borderRadius: 50,
        height: 35,
        width: 35,
        justifyContent: 'center',
        alignItems: 'center',
    },

    qrcodemaincontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 5,
        paddingVertical: 5,
        borderRadius: 10,
    },


})