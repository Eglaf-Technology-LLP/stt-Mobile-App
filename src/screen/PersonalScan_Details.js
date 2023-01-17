import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
    Linking,
    PermissionsAndroid
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../Style/Styles';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fabbutton from '../components/Fabbutton';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import Loader from '../components/Loader';
// components
import {
    LeftIconButton,
    TextButton,
    RoundIconButton,
    HorizontalButton,
} from '../components/Button';
import { Badge, Modal, Button } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Color, Shadow, SIZES, numberoftext } from '../constants/Constants';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import { FAB } from 'react-native-paper';
import * as AddCalendarEvent from 'react-native-add-calendar-event';
import Contacts from 'react-native-contacts';
const DEVICE_HEIGHT = Dimensions.get(`window`).height / 1.3;
const PersonalScan_Details = ({ route }) => {
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const PersonalDetails = route.params.PersonalScanData;
    const [contacts, setContacts] = useState([]);
    console.log("PersonalDetails=>", PersonalDetails)
    const backButtonClick = () => {
        navigation.goBack();
    };
    const OpenCalender = () => {
        const eventConfig = {
            title: PersonalDetails?.subject,
            startDate: moment.utc(PersonalDetails?.startDate).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'),
            endDate: moment.utc(PersonalDetails?.endDate).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'),
            location: PersonalDetails?.location,
            description: PersonalDetails?.desctiption
        };
        AddCalendarEvent.presentEventCreatingDialog(eventConfig)
            .then((eventInfo) => {
                console.warn(JSON.stringify(eventInfo));
            })
            .catch((error) => {
                console.warn(error);
            });
    }
    const OpenWifi = () => {
        if (Platform.OS === 'ios') {
            Linking.openURL('App-Prefs:Wifi');
        } else if (Platform.OS === 'android') {
            Linking.sendIntent("android.settings.WIFI_SETTINGS");;
        }
    }
    const GotoDialPad = () => {
        let url = `tel:${PersonalDetails.phoneNo}`
        Linking.openURL(url);
    }
    const GotoGmail = () => {
        let url = `mailto:${PersonalDetails.email}?subject=${PersonalDetails.subject}&body=${PersonalDetails?.desctiption}`
        Linking.openURL(url);
    }
    const SaveContact = () => {
        PermissionsAndroid.requestMultiple([
            // PermissionsAndroid.PERMISSIONS.WRITE_CONTACTS,
            PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        ])
        let newPerson = {
            emailAddresses: [{
                label: "work",
                email: PersonalDetails?.email,
            }],
            phoneNumbers: [{
                label: 'phone',
                number: PersonalDetails.phoneNo,
            }],
            displayName: PersonalDetails.subject,
            company: PersonalDetails?.organization,
        }
        Contacts.openContactForm(newPerson).then(contact => {
            // contact has been saved
        })
        // Contacts.addContact().then(contacts => {
        //     console.log('hello=>>>>>', contacts);
        //     // setMblContacts(contacts);
        // })

    }
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            {/* <Loader visible={viewLoading} /> */}
            <View style={styles.maincontainer}>
                <ScrollView style={{flex:1}}>
                    <View style={styles.header}>
                        <Ripple style={styles.backarrow} onPress={backButtonClick}>
                            <AntDesign name="arrowleft" size={21} color={Color.black} />
                        </Ripple>
                        <View style={styles.icontext}>
                            <Text style={styles.headertext}>Personal Qr Details</Text>
                        </View>
                        <View style={{ width: 30, height: 30 }}>
                            <TouchableOpacity></TouchableOpacity>
                        </View>
                    </View>
                    {PersonalDetails.qrCodeType === "Text" && PersonalDetails?.desctiption?.length > 0 ?
                        <View style={styles.linkcontainer}>
                            <Text style={styles.linktext}>
                                {PersonalDetails?.desctiption}
                            </Text>
                        </View>
                        : PersonalDetails.qrCodeType === "Calendar" ?
                            <View style={styles.linkcontainer}>
                                <View style={styles.row}>
                                    <View style={styles.labelIcon}>
                                        <Ionicons name="call" size={25} color={Color.lightGray} />
                                    </View>
                                    <View style={styles.InputContainer}>
                                        <Text style={styles.labelInput}>{PersonalDetails?.subject}</Text>
                                        <Text style={styles.remarktext}>Event Name</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <View style={styles.labelIcon}>
                                        <Ionicons name="ios-calendar" size={25} color={Color.lightGray} />
                                    </View>
                                    <View style={styles.InputContainer}>
                                        <Text style={styles.labelInput}>{moment(PersonalDetails?.startDate).format('DD-MM-YYYY')}</Text>
                                        <Text style={styles.remarktext}>Start Date</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <View style={styles.labelIcon}>
                                        <Ionicons name="ios-calendar" size={25} color={Color.lightGray} />
                                    </View>
                                    <View style={styles.InputContainer}>
                                        <Text style={styles.labelInput}>{moment(PersonalDetails?.startDate).format('DD-MM-YYYY')}</Text>
                                        <Text style={styles.remarktext}>End Date</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <View style={styles.labelIcon}>
                                        <Ionicons name="location" size={25} color={Color.lightGray} />
                                    </View>
                                    <View style={styles.InputContainer}>
                                        <Text style={styles.labelInput}>{PersonalDetails?.location}</Text>
                                        <Text style={styles.remarktext}>Location</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <View style={styles.labelIcon}>
                                        <Ionicons name="document-text-sharp" size={25} color={Color.lightGray} />
                                    </View>
                                    <View style={styles.InputContainer}>
                                        <Text style={styles.labelInput}>{PersonalDetails?.desctiption}</Text>
                                        <Text style={styles.remarktext}>Description</Text>
                                    </View>
                                </View>
                            </View>
                            : PersonalDetails.qrCodeType === "Wifi" ?
                                <View style={styles.linkcontainer}>
                                    <View style={styles.Column}>
                                        <Text style={styles.labelInput}>{PersonalDetails?.subject}</Text>
                                        <Text style={styles.remarktext}>Network Name</Text>
                                    </View>
                                    <View style={styles.Column}>
                                        <Text style={styles.labelInput}>{(PersonalDetails?.wifiTypeDetail?.name)}</Text>
                                        <Text style={styles.remarktext}>Type</Text>
                                    </View>
                                    <View style={styles.Column}>
                                        <Text style={styles.labelInput}>
                                            {PersonalDetails?.password}
                                        </Text>
                                        <Text style={styles.remarktext}>Password</Text>
                                    </View>
                                </View>
                                : PersonalDetails.qrCodeType === "MyQR" ?
                                    <View style={styles.linkcontainer}>
                                        <View style={styles.btnrow}>
                                            <View style={styles.buttonContainer3}>
                                                <LeftIconButton
                                                    // showLoader={viewLoading}
                                                    title={'Phone'}
                                                    showLoader={false}
                                                    icon2={'phone'}
                                                    color={Color.white}
                                                    backgroundColor={Color.themeColor}
                                                    onPress={GotoDialPad}
                                                />
                                            </View>
                                            <View style={styles.buttonContainer3}>
                                                <LeftIconButton
                                                    showLoader={false}
                                                    title={'Gmail'}
                                                    icon2={'email'}
                                                    onPress={GotoGmail}
                                                    color={Color.white}
                                                    backgroundColor={Color.themeColor}
                                                />
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="person" size={25} color={Color.lightGray} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.labelInput}>{PersonalDetails?.subject}</Text>
                                                <Text style={styles.remarktext}>Name</Text>
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="call" size={25} color={Color.lightGray} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.labelInput}>{PersonalDetails?.phoneNo}</Text>
                                                <Text style={styles.remarktext}>Mobile</Text>
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="mail" size={25} color={Color.lightGray} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.labelInput}>{PersonalDetails?.email}</Text>
                                                <Text style={styles.remarktext}>Gmail</Text>
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="document-text-sharp" size={25} color={Color.lightGray} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.labelInput}>{PersonalDetails?.organization}</Text>
                                                {/* <Text style={styles.remarktext}>Description</Text> */}
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="document-text-sharp" size={25} color={Color.lightGray} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.labelInput}>{PersonalDetails?.desctiption}</Text>
                                                <Text style={styles.remarktext}>Description</Text>
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="location" size={25} color={Color.lightGray} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.labelInput}>{PersonalDetails?.address}</Text>
                                                <Text style={styles.remarktext}>Location</Text>
                                            </View>
                                        </View>

                                    </View>

                                    : <></>}
                </ScrollView>
            </View>

            {/* <Fabbutton /> */}
            {PersonalDetails.qrCodeType === "Calendar" ?
                <TouchableOpacity style={styles.CalendarButton} onPress={() => OpenCalender()}>
                    <AntDesign name="calendar" size={25} color={Color.white} />
                </TouchableOpacity>
                : PersonalDetails.qrCodeType === "Wifi" ?
                    <TouchableOpacity style={styles.WifiButton} onPress={() => { OpenWifi() }}>
                        <AntDesign name="wifi" size={30} color={Color.ColorBlueBox} />
                    </TouchableOpacity>
                    : PersonalDetails.qrCodeType === "MyQR" ?
                        <TouchableOpacity style={styles.CalendarButton} onPress={() => { SaveContact() }}>
                            <Ionicons name="person-add" size={25} color={Color.white} />
                        </TouchableOpacity>
                        : <></>}
            <Height height={50} />
            <MainTabScreen active='home' />
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        marginVertical: 10,
        paddingHorizontal: 10,
    },
    Column: {
        // flexDirection: 'row',
        marginVertical: 10,
        paddingHorizontal: 10,
    },
    remarktext: {
        color: Color.black,
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Regular',
        lineHeight: 20,
    },
    labelIcon: {
        width: "20%",
        // color: Color.gray,
        backgroundColor: Color.gray,
        fontFamily: 'Poppins-Bold',
        marginRight: 15,
        width: 40,
        height: 40,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
    },
    InputContainer: {
        width: '78%',
        justifyContent: 'center',
    },
    labelInput: {
        color: Color.black,
        fontFamily: 'Poppins-Bold',
        marginRight: 8,
        lineHeight: 20,
    },
    linktext: {
        fontFamily: 'Poppins-SemiBold',
        fontSize: 16,
        lineHeight: 25,
        // color: Color.black,
    },
    linkcontainer: {
        backgroundColor: Color.white,
        paddingVertical: 10,
        marginVertical: 10,
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingBottom: 25,
        // height: DEVICE_HEIGHT
    },
    content: {
        width: 100,
        borderRadius: 5,
    },
    name: {
        width: '70%',
        paddingHorizontal: 10,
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
        paddingVertical: 10,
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
    maincontainer: {
        flex: 1,
        paddingHorizontal: 15,
    },
    Subject: {
        paddingVertical: 20,
        paddingHorizontal: 10,
        backgroundColor: Color.themeblue,
    },
    CalendarButton: {
        backgroundColor: Color.pink,
        width: 50,
        height: 50,
        borderRadius: 50,
        alignSelf: 'flex-end',
        bottom: 80,
        right: 5,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        marginRight: 20,
    },
    WifiButton: {
        backgroundColor: Color.gray,
        width: 50,
        height: 50,
        borderRadius: 50,
        alignSelf: 'flex-end',
        bottom: 80,
        right: 5,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        marginRight: 20,
    },
    btnrow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 5,
    },
    buttonContainer3: {
        width: '30%',

        marginHorizontal: 7,
    },
});

export default PersonalScan_Details;
