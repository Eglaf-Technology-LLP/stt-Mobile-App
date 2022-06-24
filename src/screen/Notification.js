import React, { Component } from 'react';
import { useEffect, useState, useRef } from 'react';
import {
    Image,
    ImageBackground,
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
} from 'react-native';
import { SliderBox } from 'react-native-image-slider-box';
import { Color, SIZES } from '../constants/Constants';

import { ScrollView } from 'react-native-gesture-handler';

import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import { Notificationitem } from '../components/Notificationitem';
import { Button, Paragraph, Dialog, Modal, Provider, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
// styles
import MainStyle from '../Style/Styles';
const wait = timeout => {
    return new Promise(resolve => setTimeout(resolve, timeout));
};

const Notification = ({ navigation }) => {
    //   List
    const [ProductData, setProductData] = useState([
        {
            id: '1',
            image: require('../assets/Images/profile-1.jpg'),
            title: ' Will JenkinsWill Jenkins',
            detail: 'Culpa cillum consectetur labore nulla nulla magna irure. Id veniam culpa.',
            date: 'April 30, 2014',
            time: ' 1:01 PM',
        },
        {
            id: '2',
            image: require('../assets/Images/Product/prod-1.png'),
            title: ' Will JenkinsWill Jenkins',
            detail: 'Culpa cillum consectetur labore nulla nulla magna irure. Id veniam culpa.',
            date: 'April 30, 2014',
            time: ' 1:01 PM',
        },
        {
            id: '3',
            image: require('../assets/Images/Product/prod-2.png'),
            title: ' Will JenkinsWill Jenkins',
            detail: 'Culpa cillum consectetur labore nulla nulla magna irure. Id veniam culpa.',
            date: 'April 30, 2014',
            time: ' 1:01 PM',
        },
    ])
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();

    const [visible1, setVisible1] = React.useState(false);
    const showModal = () => setVisible1(true);
    const hideModal = () => setVisible1(false);

    const [refreshing, setRefreshing] = React.useState(false);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        wait(1500).then(() => setRefreshing(false));
    }, []);
    const Message = () => {
        navigation.navigate('Message');
    };
    const containerStyle = {
        backgroundColor: 'white',
        marginHorizontal: 30,
        borderRadius: 10,
    };

    return (
        <SafeAreaView style={MainStyle.safeAreaView}>

            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                <View style={styles.contentView}>
                    <View style={styles.header}>
                        <Ripple
                            style={styles.backarrow}
                        >
                            <AntDesign name="arrowleft" size={21} color="black" />
                        </Ripple>
                        <View>
                            <Text style={styles.icontext}>My Notification</Text>
                        </View>
                        <View style={styles.searchicons}>
                            <TouchableOpacity></TouchableOpacity>
                        </View>
                    </View>



                    <View style={styles.SimilarData}>
                        <FlatList
                            keyboardDismissMode={'on-drag'}
                            data={ProductData}
                            renderItem={({ item }) => (
                                <Notificationitem
                                    item={item}
                                    onPress={Message}
                                    onreplypress={Message}
                                    onopenpress={Message}
                                    ondeletepress={() => {
                                        showModal();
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
                        <Text style={styles.modalheadertext}>Delete ?</Text>
                    </View>
                    <View style={styles.modaltext}>
                        <Text style={styles.modaltexttext}>
                            Do you want to delete?
                        </Text>
                        <View style={styles.flexbutton}>
                            <Button style={styles.canclebtn} onPress={hideModal}>
                                <Text style={styles.textcolor}>Cancel</Text>
                            </Button>
                            <Button style={styles.okbtn} onPress={hideModal}>
                                <Text style={styles.textcolor}>OK</Text>
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>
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
        lineHeight:20,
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
        elevation: 6,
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
