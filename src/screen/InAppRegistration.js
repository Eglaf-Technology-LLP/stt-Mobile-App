/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    View,
    SafeAreaView,
    Text,
    TouchableOpacity,
    TextInput,
    Image,
    Alert,
} from 'react-native';
import moment from 'moment';

import { ScrollView } from 'react-native-gesture-handler';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import { SIZES, Color, Shadow } from '../constants/Constants';
// icon
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ripple from 'react-native-material-ripple';
import { Dropdown } from 'react-native-element-dropdown';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { BottomSheet } from 'react-native-btr';
import ImagePicker from 'react-native-image-crop-picker';
// components
import { LeftIconButton } from '../components/Button';
import { registrationapp } from '../app/Api/OtherApi/api';

import { useNavigation } from '@react-navigation/native';
const data = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
];

const InAppRegistration = ({ route }) => {
    let navigation = useNavigation()
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
    const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const [Fname, setFname] = useState('');
    const [FnameError, setFnameError] = useState('');
    const [Lname, setLname] = useState('');
    const [LnameError, setLnameError] = useState('');
    const [UserGender, setUserGender] = useState('');
    const [GenderError, setGenderError] = useState('');
    const [Email, setEmail] = useState('');
    const [EmailError, setEmailError] = useState('');
    const [Password, setPassword] = useState('');
    const [PasswordError, setPasswordError] = useState('');
    const [PhoneNumber, setPhoneNumber] = useState('');
    const [PhoneNumberError, setPhoneNumberError] = useState('');
    const [DOB, setDob] = useState(moment(new Date()).format('DD-MM-YYYY'));
    const [DOBFinal, setDobFinal] = useState(new Date());
    // DatePicker
    const [DateObj, setDate] = React.useState(
        moment(new Date()).format('DD-MM-YYYY'),
    );
    const showDatePicker = () => {
        setDatePickerVisibility(true);
    };
    const backButtonClick = () => {
        navigation.goBack()
    }

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };
    const handleConfirm = date => {
        console.log(date.getDate());
        // console.warn('A date has been picked: ', date);
        setDob(moment(date).format('DD-MM-YYYY'));
        setDate(moment(date).format('DD-MM-YYYY'))
        setDobFinal(date)
        hideDatePicker();
    };
    // End DatePicker
    const isvalid = async () => {
        let isvalid = true;
        if (Fname === null || Fname === "" || Fname === undefined) {
            isvalid = false
            setFnameError("Please Fill First Name")
            return;
        }
        if (Lname === null || Lname === "" || Lname === undefined) {
            isvalid = false
            setLnameError("Please Fill Last Name")
            return;
        }
        if (UserGender === null || UserGender === "" || UserGender === undefined) {
            isvalid = false
            setGenderError("Please Select Gender")
            return;
        }
        if (Email === null || Email === "" || Email === undefined) {
            isvalid = false
            setEmailError("Please Fill Email")
            return;
        }
        else {
            const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
            if (reg.test(Email) === false) {
                isvalid = false
                setEmailError("Please Valid Email")
                return;
            }
        }

        if (Password === null || Password === "" || Password === undefined) {
            isvalid = false
            setPasswordError("Please Fill Password")
            return;
        }
        if (PhoneNumber === null || PhoneNumber === "" || PhoneNumber === undefined) {
            isvalid = false
            setPhoneNumberError("Please Fill Phone Number")
            return;
        }
        if (isvalid) {
            console.log("isvalid")
            CreateRegistration()
        }

    }
    const CreateRegistration = async () => {
        let registrationModel =
        {
            "email": Email,
            "name": Fname,
            "lastName": Lname,
            "contactNo": PhoneNumber,
            "password": Password,
            "gender": UserGender,
            "createdDate": new Date(),
            "updatedDate": new Date(),
            "isPublishedLogo": true,
            "dob": DOBFinal

        };
        console.log("registrationModel ->", JSON.stringify(registrationModel))
        registrationapp(JSON.stringify(registrationModel))
            .then((res) => {
                console.log("registrationRes=>", res.data)
                // if (res?.data?.id !== null && res?.data?.id !== undefined && res?.data?.id !== "") {
                //     mapDispatchToProps({ user: res.data })
                //     GotoHome()
                // }
                if (res.data?.responseType === "Error") {
                    Alert.alert(res.data?.message)
                }
                else if (res.data?.responseType === "Success") {
                    Alert.alert("your account has been credited")
                    navigation.navigate('Login');
                }

            })
            .catch((err) => {
                // if (err?.data?.status === 404) {
                //     Alert.alert('Your Email And Password Incorrect');
                // }
                console.log("171=>",err)
                Alert.alert('Error' + "please contact administrator");
            })

    }

    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <ScrollView>
                <View style={styles.header}>
                    <Ripple
                        style={styles.backarrow}
                        onPress={backButtonClick}>
                        <AntDesign name="arrowleft" size={21} color="black" />
                    </Ripple>
                    <View>
                        <Text style={styles.icontext}>App Registration</Text>
                    </View>
                    <View style={styles.searchicons}>
                        <TouchableOpacity></TouchableOpacity>
                    </View>
                </View>
                <View styles={styles.FormView}>


                    <View styles={styles.ColInput}>
                        <Text style={styles.labelInput}>First Name </Text>
                        <TextInput
                            placeholder="Enter your First Name"
                            style={styles.Textbox}
                            value={Fname}
                            onChange={(e) => {
                                setFnameError('')
                                setFname(e.nativeEvent.text)
                            }}
                        />
                        {FnameError.length > 0 ? <Text style={{ color: 'red', marginLeft: 15, marginVertical: 4, fontSize: SIZES.font15 }}>{FnameError}</Text> : <></>}
                    </View>
                    <View styles={styles.ColInput}>
                        <Text style={styles.labelInput}>Last Name</Text>
                        <TextInput
                            placeholder="Enter your Last Name"
                            style={styles.Textbox}
                            value={Lname}
                            onChange={(e) => {
                                setLnameError('')
                                setLname(e.nativeEvent.text)
                            }}
                        />
                        {LnameError.length > 0 ? <Text style={{ color: 'red', marginLeft: 15, marginVertical: 4, fontSize: SIZES.font15 }}>{LnameError}</Text> : <></>}
                    </View>
                    <View styles={styles.ColInput}>
                        <Text style={styles.labelInput}>Gender</Text>
                        <View style={styles.SelectBox}>
                            <View style={styles.container}>
                                <Dropdown
                                    style={styles.Textbox}
                                    //   style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                                    placeholderStyle={styles.placeholderStyle}
                                    selectedTextStyle={styles.selectedTextStyle}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    iconStyle={styles.iconStyle}
                                    data={data}
                                    search={false}
                                    maxHeight={110}
                                    labelField="label"
                                    valueField="value"
                                    placeholder={!isFocus ? 'Select item' : '...'}
                                    searchPlaceholder="Search..."
                                    value={value}
                                    onFocus={() => setIsFocus(true)}
                                    onBlur={() => setIsFocus(false)}
                                    onChange={item => {
                                        setGenderError('')
                                        setUserGender(item.value);
                                        setIsFocus(false);
                                    }}
                                />
                            </View>
                        </View>
                        {GenderError.length > 0 ? <Text style={{ color: 'red', marginLeft: 15, marginVertical: 4, fontSize: SIZES.font15 }}>{GenderError}</Text> : <></>}
                    </View>
                    <View styles={styles.ColInput}>
                        <Text style={styles.labelInput}>Email</Text>
                        <TextInput placeholder="Enter your Email"
                            style={styles.Textbox}
                            value={Email}
                            onChange={(e) => {
                                setEmailError('')
                                setEmail(e.nativeEvent.text)
                            }}
                        />
                        {EmailError.length > 0 ? <Text style={{ color: 'red', marginLeft: 15, marginVertical: 4, fontSize: SIZES.font15 }}>{EmailError}</Text> : <></>}
                    </View>
                    <View styles={styles.ColInput}>
                        <Text style={styles.labelInput}>Password</Text>
                        <TextInput placeholder="Enter your Password"
                            style={styles.Textbox}
                            value={Password}
                            onChange={(e) => {
                                setPasswordError('')
                                setPassword(e.nativeEvent.text)
                            }}
                        />
                        {PasswordError.length > 0 ? <Text style={{ color: 'red', marginLeft: 15, marginVertical: 4, fontSize: SIZES.font15 }}>{PasswordError}</Text> : <></>}
                    </View>
                    <View styles={styles.ColInput}>
                        <Text style={styles.labelInput}>Your BirthDate</Text>

                        <View style={styles.Textbox1}>
                            <TextInput editable={false} value={DateObj} />
                            <Ripple
                                rippleColor={Color.gray}
                                rippleSize={200}
                                style={styles.ripple}
                                onPress={showDatePicker}>
                                <AntDesign name="calendar" size={18} color={Color.white} />
                            </Ripple>
                        </View>
                        <DateTimePickerModal
                            isVisible={isDatePickerVisible}
                            mode="date"
                            locale="en_GB"
                            onConfirm={handleConfirm}
                            onCancel={hideDatePicker}
                        />
                    </View>
                    <View styles={styles.ColInput}>
                        <Text style={styles.labelInput}>Phone Number</Text>
                        <TextInput
                            placeholder="Enter your Phone Number"
                            keyboardType="phone-pad"
                            style={styles.Textbox}
                            value={PhoneNumber}
                            onChange={(e) => {
                                setPhoneNumberError('')
                                setPhoneNumber(e.nativeEvent.text)
                            }}
                        />
                        {PhoneNumberError.length > 0 ? <Text style={{ color: 'red', marginLeft: 15, marginVertical: 4, fontSize: SIZES.font15 }}>{PhoneNumberError}</Text> : <></>}
                    </View>
                    <View style={styles.btnrow}>
                        <View style={styles.buttonContainer}>
                            <LeftIconButton
                                showLoader={false}
                                title={'Register'}
                                color={Color.white}
                                backgroundColor={Color.themeColor}
                                onPress={isvalid}
                            />
                        </View>
                        <View style={styles.buttonContainer}>
                            <LeftIconButton
                                showLoader={false}
                                title={'Discard'}
                                color={Color.themeColor}
                                backgroundColor={Color.white}
                                onPress={backButtonClick}
                            />
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    imgprofile: {
        height: 45,
        width: 45,
        borderRadius: 50,
    },
    searchicons: {
        height: 25,
        width: 25,
    },
    rightSectionProfile: {
        marginHorizontal: 15,
    },
    userInfoSection: {
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: "center",
        marginLeft: 10,
        marginVertical: 10,
        borderRadius: 10,
    },
    iconcontainer: {
        backgroundColor: Color.themeColor,
        position: 'absolute',
        padding: 10,
        borderRadius: 50,
        right: 0,
        elevation: 5,
        bottom: 10,
    },
    mainimg: {
        height: 130,
        width: 130,
        borderRadius: 100,
    },
    Textbox2: {
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        marginBottom: 10,
        height: 140,
        width: 140,
        borderRadius: 100,
    },
    labelInput1: {
        color: Color.black,
        fontSize: 18,
        fontFamily: 'Poppins-Medium',
        marginLeft: 20,
    },
    ColInput1: {
        alignItems: 'center',
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    btnrow: {
        flexDirection: 'row',
        marginTop: 10,
        justifyContent: 'center',
        marginBottom: 10,
    },
    buttonContainer: {
        width: '30%',
        marginHorizontal: 7,
    },
    ripple: {
        height: 35,
        width: 35,
        borderRadius: 50,
        backgroundColor: Color.themeColor,
        elevation: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    Textbox1: {
        marginHorizontal: 17,
        marginVertical: 5,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 6,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 1,
        paddingBottom: 1,
        width: '90%',
        color: Color.black,
    },
    labelInput: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 18,
        marginLeft: 15,
        marginVertical: 4,
        alignContent: 'center',
    },
    labelInput2: {
        color: Color.black,
        fontSize: 18,
        fontFamily: 'Poppins-Medium',
        lineHeight: 25,
        marginLeft: 15,
    },
    Textbox: {
        marginHorizontal: 17,
        marginVertical: 5,
        paddingHorizontal: 10,
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 20,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
        width: '90%',
        color: Color.black,
    },
    ColInput: {
        marginTop: 0,
        marginBottom: 5,
        marginHorizontal: 10,
        alignContent: 'center',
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
       ...Shadow,
        paddingLeft: 10,
        paddingRight: 10,
        paddingVertical: 10,
        borderRadius: 8,
    },
    icontext: {
        fontSize: 20,
        fontFamily: 'Poppins-Medium',
        color: Color.black,
        lineHeight: 28,
    },
});
export default InAppRegistration;
