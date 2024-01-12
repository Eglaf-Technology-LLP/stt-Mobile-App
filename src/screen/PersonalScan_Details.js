import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    Dimensions,
    Linking,
    PermissionsAndroid,
    Image,
    Clipboard,
    Pressable,
    ToastAndroid,
    Platform,
} from 'react-native';
import Toast from 'react-native-root-toast';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../Style/Styles';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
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
import { contentUrl } from '../../config'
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
        let url = `mailto:${PersonalDetails.email}?subject=${PersonalDetails.subject}&body=${""}`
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
            phoneNumbers: [
                {
                    label: 'Mobile',
                    number: PersonalDetails.phoneNo,
                },
                {
                    label: 'Office',
                    number: PersonalDetails.officeNo,
                }],
            displayName: PersonalDetails.subject,
            company: PersonalDetails?.organization,
            postalAddresses: [{
                label: "Address",
                formattedAddress: "",
                street: PersonalDetails.street,
                pobox: "",
                neighborhood: "",
                city: PersonalDetails.city,
                region: "",
                state: "",
                postCode: PersonalDetails.postCode,
                country: ""
            }],
            thumbnailPath: contentUrl + PersonalDetails?.ownerImage,
            hasThumbnail: true
        }
        Contacts.openContactForm(newPerson).then(contact => {
            // contact has been saved
        })
        // Contacts.addContact().then(contacts => {
        //     console.log('hello=>>>>>', contacts);
        //     // setMblContacts(contacts);
        // })

    }
    const copyToClipboard = (item) => {
        Clipboard.setString(item)
        // ToastAndroid.show("Link Copied", ToastAndroid.LONG);
        "ios" === Platform.OS ? Toast.show('Link Copied', Toast.LONG) : ToastAndroid.show('Link Copied', ToastAndroid.LONG);
    }
    const handelurl = (item) => {
        if (item.slice(0, 4) === 'http') {
            Linking.openURL(item);
        }
        else {
            Linking.openURL("https://" + item)
        }
    }
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            {PersonalDetails?.isPublished === true ?
                <View style={{ flex: 1 }}>
                    {/* <Loader visible={viewLoading} /> */}
                    <View style={styles.maincontainer}>
                        <ScrollView>
                            <View style={styles.header}>
                                <Ripple style={styles.backarrow} onPress={backButtonClick}>
                                    <AntDesign name="arrowleft" size={21} color={Color.black} />
                                </Ripple>
                                {PersonalDetails?.qrCodeType === "Text" ?
                                    <View style={styles.icontext}>
                                        <Text style={styles.headertext}>Text</Text>
                                    </View>
                                    : PersonalDetails?.qrCodeType === "Wifi" ?
                                        <View style={styles.icontext}>
                                            <Text style={styles.headertext}>Wifi</Text>
                                        </View>
                                        : PersonalDetails?.qrCodeType === "Calendar" ?
                                            <View style={styles.icontext}>
                                                <Text style={styles.headertext}>Calender Event</Text>
                                            </View>

                                            : <View style={styles.icontext}>
                                                <Text style={styles.headertext}>Personal Qr Details</Text>
                                            </View>
                                }
                                <View style={{ width: 30, height: 30 }}>
                                    <TouchableOpacity></TouchableOpacity>
                                </View>
                            </View>
                            {PersonalDetails?.qrCodeType === "Text" && PersonalDetails?.desctiption?.length > 0 ?
                                <View style={styles.linkcontainer}>
                                    <Text style={styles.linktext}>
                                        {PersonalDetails?.desctiption ? PersonalDetails?.desctiption : 'N/A'}
                                    </Text>
                                </View>
                                : PersonalDetails?.qrCodeType === "Calendar" ?
                                    <View style={styles.linkcontainer}>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <MaterialIcons name="event" size={25} color={Color.themeblue} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.remarktext}>Event Name</Text>
                                                <Text style={styles.labelInput}>{PersonalDetails?.subject ? PersonalDetails?.subject : 'N/A'}</Text>
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="ios-calendar" size={25} color={Color.greenbtn} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.remarktext}>Start Date</Text>
                                                <Text style={styles.labelInput}>{moment(PersonalDetails?.startDate).format('DD-MM-YYYY')}</Text>
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="ios-calendar" size={25} color={Color.themeColor} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.remarktext}>End Date</Text>
                                                <Text style={styles.labelInput}>{moment(PersonalDetails?.startDate).format('DD-MM-YYYY')}</Text>
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="location" size={25} color={Color.purple} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.remarktext}>Location</Text>
                                                <Text style={styles.labelInput}>{PersonalDetails?.location ? PersonalDetails?.location : 'N/A'}</Text>
                                            </View>
                                        </View>
                                        <View style={styles.row}>
                                            <View style={styles.labelIcon}>
                                                <Ionicons name="document-text-sharp" size={25} color={'gray'} />
                                            </View>
                                            <View style={styles.InputContainer}>
                                                <Text style={styles.remarktext}>Description</Text>
                                                <Text style={styles.labelInput}>{PersonalDetails?.desctiption ? PersonalDetails?.desctiption : 'N/A'}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    : PersonalDetails?.qrCodeType === "Wifi" ?
                                        <View style={styles.linkcontainer}>
                                            <View style={styles.Column}>
                                                <Text style={styles.labelInput}>{PersonalDetails?.subject ? PersonalDetails?.subject : 'N/A'}</Text>
                                                <Text style={styles.remarktext}>Network Name</Text>
                                            </View>
                                            <View style={styles.Column}>
                                                <Text style={styles.labelInput}>{(PersonalDetails?.wifiTypeDetail?.name ? PersonalDetails?.wifiTypeDetail?.name : 'N/A')}</Text>
                                                <Text style={styles.remarktext}>Type</Text>
                                            </View>
                                            <View style={styles.Column}>
                                                {PersonalDetails.isStatic === true ?
                                                    <Text style={styles.labelInput}>
                                                        {PersonalDetails?.password ? PersonalDetails?.password : 'N/A'}
                                                    </Text>
                                                    :
                                                    <Text style={styles.labelInput}>
                                                        ********
                                                    </Text>
                                                }
                                                <Text style={styles.remarktext}>Password</Text>
                                            </View>
                                        </View>
                                        : PersonalDetails?.qrCodeType === "MyQR" ?
                                            <View style={styles.linkcontainer}>
                                                {PersonalDetails?.imagePath !== null && PersonalDetails?.imagePath !== undefined && PersonalDetails?.imagePath !== "" && PersonalDetails?.imagePath !== "/FilesUpload/fe66e0a5-bb21-4d7a-9b60-1d5832b1af01noimage.png" ?
                                                    <View style={{ alignItems: 'center' }} >
                                                        <View style={styles.dealImagecontainer}>
                                                            {PersonalDetails?.imagePath !== null && PersonalDetails?.imagePath !== undefined && PersonalDetails?.imagePath !== "" ?
                                                                <Image
                                                                    // source={require('../assets/Images/Product/prod-1.png')}
                                                                    source={{ uri: contentUrl + PersonalDetails?.imagePath }}
                                                                    style={styles.dealImage}
                                                                />
                                                                : <Image
                                                                    source={require("../assets/Images/noproduct.jpg")}
                                                                    // resizeMode="contain"
                                                                    style={styles.dealImage}
                                                                />}
                                                        </View>
                                                    </View>
                                                    : <></>
                                                }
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
                                                            title={'Email'}
                                                            icon2={'email'}
                                                            onPress={GotoGmail}
                                                            color={Color.white}
                                                            backgroundColor={Color.themeColor}
                                                        />
                                                    </View>
                                                </View>
                                                <View style={styles.row}>
                                                    <View style={styles.labelIcon}>
                                                        <Ionicons name="person" size={25} color={Color.themeblue} />
                                                    </View>
                                                    <View style={styles.InputContainer}>
                                                        <Text style={styles.labelInput}>{PersonalDetails?.subject ? PersonalDetails?.subject : "N/A"}</Text>
                                                        <Text style={styles.remarktext}>Name</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.row}>
                                                    <View style={styles.labelIcon}>
                                                        <Ionicons name="call" size={25} color={Color.greenbtn} />
                                                    </View>

                                                    <View style={styles.InputContainer}>
                                                        <Text style={styles.labelInput}>{PersonalDetails?.phoneNo ? PersonalDetails?.phoneNo : "N/A"}</Text>
                                                        <Text style={styles.remarktext}>Mobile</Text>

                                                    </View>
                                                </View>
                                                {PersonalDetails?.officeNo ?
                                                    <View style={styles.row}>
                                                        <View style={styles.labelIcon}>
                                                            <Ionicons name="call" size={25} color={Color.themeblack} />
                                                        </View>
                                                        <View>
                                                            <Text style={styles.labelInput}>{PersonalDetails?.officeNo ? PersonalDetails?.officeNo : 'N/A'}</Text>
                                                            <Text style={styles.remarktext}>Office</Text>
                                                        </View>
                                                    </View>
                                                    : <></>}
                                                <View style={styles.row}>
                                                    <View style={styles.labelIcon}>
                                                        <Ionicons name="mail" size={25} color={Color.themeColor} />
                                                    </View>
                                                    <View style={styles.InputContainer}>
                                                        <Text style={styles.labelInput}>{PersonalDetails?.email ? PersonalDetails?.email : "N/A"}</Text>
                                                        <Text style={styles.remarktext}>Email</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.row}>
                                                    <View style={styles.labelIcon}>
                                                        <Ionicons name="document-text-sharp" size={25} color={Color.purple} />
                                                    </View>
                                                    <View style={styles.InputContainer}>
                                                        <Text style={styles.labelInput}>{PersonalDetails?.organization ? PersonalDetails?.organization : "N/A"}</Text>
                                                        {/* <Text style={styles.remarktext}>Description</Text> */}
                                                    </View>
                                                </View>
                                                <View style={styles.row}>
                                                    <View style={styles.labelIcon}>
                                                        <Ionicons name="document-text-sharp" size={25} color={'gray'} />
                                                    </View>
                                                    <View style={styles.InputContainer}>
                                                        <Text style={styles.labelInput}>{PersonalDetails?.desctiption ? PersonalDetails?.desctiption : "N/A"}</Text>
                                                        <Text style={styles.remarktext}>Description</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.row}>
                                                    <View style={styles.labelIcon}>
                                                        <Ionicons name="location" size={25} color="#0085F8" />
                                                    </View>
                                                    {PersonalDetails?.houseNo || PersonalDetails?.street || PersonalDetails?.city || PersonalDetails?.postcode ?
                                                        <View style={styles.InputContainer}>
                                                            {/* <Text style={styles.labelInput}>{PersonalDetails?.houseNo ? PersonalDetails?.houseNo : 'N/A' + ',' + PersonalDetails?.street ? PersonalDetails?.street : 'N/A' + ',' + PersonalDetails?.city ? PersonalDetails?.city : 'N/A' + ',' + PersonalDetails?.postcode ? PersonalDetails?.postcode : 'N/A'}</Text> */}
                                                            <Text style={styles.labelInput}>
                                                                {PersonalDetails.houseNo ? PersonalDetails.houseNo + ' , ' : ""}
                                                                {PersonalDetails.city ? PersonalDetails.city + ' , ' : ""}
                                                                {PersonalDetails.street ? PersonalDetails.street + ' , ' : ""}
                                                                {PersonalDetails.postcode ? PersonalDetails.postcode : ""}
                                                            </Text>
                                                            <Text style={styles.remarktext}>Location</Text>
                                                        </View>
                                                        :
                                                        PersonalDetails?.address ?
                                                            <View style={styles.InputContainer}>
                                                                <Text style={styles.labelInput}>{PersonalDetails?.address ? PersonalDetails?.address : 'N/A'}</Text>
                                                                <Text style={styles.remarktext}>Location</Text>
                                                            </View>
                                                            : <Text style={[styles.labelInput, { marginTop: 10 }]}>{'N/A'}</Text>}
                                                </View>
                                                <View style={styles.row}>
                                                    <View style={styles.labelIcon}>
                                                        {/* <Ionicons name="location" size={25} color={Color.lightGray} /> */}
                                                    </View>
                                                    <View>
                                                        {PersonalDetails?.externalLink?.length > 0 ?
                                                            PersonalDetails?.externalLink.map((item) => (
                                                                // <View style={styles.InputContainer}>
                                                                //     <Text style={styles.labelInput}>{item.linkURL}</Text>
                                                                //     <Text style={styles.remarktext}>{item.name}</Text>
                                                                // </View>
                                                                <View style={styles.linkcontainerLink}>
                                                                    {item.name?.length > 0 ? <Text style={{ color: Color.black }}>{item?.name ? item?.name : 'N/A'}</Text> : 'N/A'}
                                                                    <View style={styles.Link}>
                                                                        <Pressable
                                                                            onPress={() => { handelurl(item.linkURL) }}
                                                                            style={{ width: "75%" }}
                                                                        >
                                                                            <Text numberOfLines={2} style={styles.LinkCopy}>
                                                                                {item.linkURL}
                                                                            </Text>
                                                                        </Pressable>
                                                                        <TouchableOpacity
                                                                            onPress={(e) => copyToClipboard(item.linkURL)}
                                                                            style={styles.CopiedIcon}>
                                                                            <MaterialIcons
                                                                                name="content-copy"
                                                                                size={22}
                                                                                color={Color.white}
                                                                            />
                                                                        </TouchableOpacity>
                                                                    </View>
                                                                </View>
                                                            ))
                                                            : <></>}
                                                    </View>
                                                </View>
                                            </View>

                                            : <></>}
                        </ScrollView>
                    </View>

                    {/* <Fabbutton /> */}
                    {PersonalDetails?.qrCodeType === "Calendar" ?
                        <TouchableOpacity style={styles.CalendarButton} onPress={() => OpenCalender()}>
                            <AntDesign name="calendar" size={25} color={Color.white} />
                        </TouchableOpacity>
                        : PersonalDetails?.qrCodeType === "Wifi" ?
                            <TouchableOpacity style={styles.WifiButton} onPress={() => { OpenWifi() }}>
                                <AntDesign name="wifi" size={30} color={Color.ColorBlueBox} />
                            </TouchableOpacity>
                            : PersonalDetails?.qrCodeType === "MyQR" ?
                                <TouchableOpacity style={styles.CalendarButton} onPress={() => { SaveContact() }}>
                                    <Ionicons name="person-add" size={25} color={Color.white} />
                                </TouchableOpacity>
                                : <></>}
                    <Height height={50} />
                </View>
                :
                <View>
                    <Text style={styles.errorText}>Sorry the owner has stop the publishing</Text>
                    <Image
                        resizeMode='contain'
                        source={require("../assets/Images/STT_UnPublish-removebg-preview.png")}
                        style={styles.UnpublishImage}
                    />
                </View>}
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
        backgroundColor: Color.white,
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
    linkcontainerLink: {
        backgroundColor: "#fafafa",
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingBottom: 25,
        marginRight: 10,
        marginBottom: 10,
        paddingTop: 5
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
        elevation: 0,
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
        marginBottom: 15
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
    dealImage: {
        height: 140,
        width: 140,
        borderRadius: 5
    },
    dealImagecontainer: {
        height: 150,
        width: 150,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        marginBottom: 5,
        ...Shadow,
    },
    PhoneContainer: {
        marginBottom: 20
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
        textDecorationLine: 'underline',
        marginTop: 5,
        // width: 275,
    },
    Link: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        // marginBottom: 13,
    },
    UnpublishImage: {
        // marginRight: 0,
        alignItems: 'center',
        justifyContent: 'center',
        width: '80%',
        alignSelf: 'center'
    },
    errorText: {
        textAlign: 'center',
        marginTop: 20,
        color: Color.black,
        fontSize: 18,
        fontFamily: 'Poppins-Bold'
    }
});

export default PersonalScan_Details;
