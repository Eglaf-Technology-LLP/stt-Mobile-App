import React, { useState, createRef, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Platform,
    Alert,
    ToastAndroid,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { deleteUser, userLogin } from '../../app/Api/LoginApi/api';
import { Color, Shadow, SIZES } from '../../constants/Constants';
import Loader from '../../components/Loader';
import Auth0 from 'react-native-auth0';
import { Modal } from 'react-native-paper';
import Toast from 'react-native-root-toast';
import Ripple from 'react-native-material-ripple';
var credentials = require('./auth0-configuration');
const auth0 = new Auth0(credentials);
var credentialsios = require('./auth0-configuration-ios');
const auth0ios = new Auth0(credentialsios);
const DeleteAccount = ({ route }) => {
    const dispatch = useDispatch();
    const navigation = useNavigation()
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const [deletevisible, setdeletevisible] = React.useState(false);
    const [viewLoading, setViewLoading] = useState(false);
    useEffect(() => {
        // Alert.alert('Alert', 'Once your account is deleted, we will log you out, cancel all memberships on the last day of your membership date and you will not be able to log back in, are you sure to delete it ?', [
        //     {
        //         text: 'Cancel',
        //         onPress: () => { navigation.goBack() },
        //         style: 'cancel',
        //     },
        //     { text: 'OK', onPress: () => DeleteMyAccount() },
        // ]);
        setdeletevisible(true)
    }, [])
    const mapDispatchToProps = async (value) => {
        dispatch({ type: 'update_redux', payload: value });
    };
    const onLogout = async () => {
        auth0.webAuth
            .clearSession()
            .then(async success => {
                // await AsyncStorage.setItem("FCMToken", "");
                await mapDispatchToProps({ user: null })
                await mapDispatchToProps({ auth0Tokeninfo: null })
                await mapDispatchToProps({ auth0User: null })
                navigation.push('Login')
                console.log("PraveenLogout=>", success)
            })
            .catch(error => {
                console.log('Log out cancelled');
            });

    }
    const onLogoutios = async () => {
        auth0ios.webAuth
            .clearSession({})
            .then(async success => {
                await mapDispatchToProps({ user: null })
                await mapDispatchToProps({ auth0Tokeninfo: null })
                await mapDispatchToProps({ auth0User: null })
                navigation.push('Login')
                console.log("login")
            })
            .catch(error => {
                console.log('Log out cancelled');
            });

    }
    const hideModalDelete = () => {
        setdeletevisible(false)
        // navigation.goBack();
    }
    const DeleteMyAccount = async () => {
        if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
            setViewLoading(true);
            deleteUser(user?.id, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log('res======>', res?.data)
                    setViewLoading(false);
                    if (res?.data) {
                        "ios" === Platform.OS ? Toast.show('Your account delete successfully', Toast.LONG) : ToastAndroid.show('Your account deleted successfully', ToastAndroid.LONG);
                        if (
                            Platform.OS === 'ios'
                        ) {
                            onLogoutios();
                        }
                        else {
                            onLogout();
                        }
                    }
                    setViewLoading(true);
                }
                )
                .catch((err) => {
                    setViewLoading(false);
                    Alert.alert(err.data.status)
                    console.log(err)
                })
        }

    }
    const containerStyle = {
        backgroundColor: 'white',
        marginHorizontal: 30,
        borderRadius: 10,
    };
    return (
        <View style={styles.container}>
            {/* <ActivityIndicator color={Color.darkgray} size={60} /> */}
            <Loader visible={viewLoading} />
            <Modal
                visible={deletevisible}
                onDismiss={hideModalDelete}
                contentContainerStyle={containerStyle}>
                <View>
                    <View style={styles.modalheader}>
                        <Text style={styles.modalheadertext}>Delete Account ?</Text>
                    </View>
                    <View style={styles.modaltext}>
                        <Text style={styles.modaltexttext}>Once your account is deleted, we will log you out, cancel all memberships on the last day of your membership date and you will not be able to log back in, are you sure to delete it?</Text>
                        <View style={styles.flexbutton}>
                            <Ripple style={styles.canclebtn} onPress={() => { hideModalDelete(); navigation.goBack(); }}>
                                <Text style={styles.textcolor}>Cancel</Text>
                            </Ripple>
                            <Ripple style={styles.okbtn} onPress={() => { DeleteMyAccount(), hideModalDelete() }}
                            >
                                <Text style={styles.textcolor}>OK</Text>
                            </Ripple>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
};
export default DeleteAccount;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Color.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainBody: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#307ecc',
        alignContent: 'center',
    },
    SectionStyle: {
        flexDirection: 'row',
        height: 40,
        marginTop: 20,
        marginLeft: 35,
        marginRight: 35,
        margin: 10,
    },
    buttonStyle: {
        backgroundColor: '#7DE24E',
        borderWidth: 0,
        color: '#FFFFFF',
        borderColor: '#7DE24E',
        height: 40,
        alignItems: 'center',
        borderRadius: 30,
        marginLeft: 35,
        marginRight: 35,
        marginTop: 20,
        marginBottom: 25,
    },
    buttonTextStyle: {
        color: '#FFFFFF',
        paddingVertical: 10,
        fontSize: 16,
    },
    inputStyle: {
        flex: 1,
        color: 'white',
        paddingLeft: 15,
        paddingRight: 15,
        borderWidth: 1,
        borderRadius: 30,
        borderColor: '#dadae8',
    },
    registerTextStyle: {
        color: '#FFFFFF',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 14,
        alignSelf: 'center',
        padding: 10,
    },
    errorTextStyle: {
        color: 'red',
        textAlign: 'center',
        fontSize: 14,
    },
    modaltext: {
        padding: 15,
    },
    modalheader: {
        backgroundColor: 'red',
        padding: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    modaltexttext: {
        fontSize: 15,
        color: 'black',
        fontFamily: 'Poppins-Regular',
        lineHeight: 19,
    },
    modalheadertext: {
        fontSize: 16,
        color: Color.white,
        fontFamily: 'Poppins-Medium',
        lineHeight: 19,
    },
    flexbutton: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 20,
    },
    canclebtn: {
        backgroundColor: Color.gray,
        marginHorizontal: 5,
        height: 35,
        paddingHorizontal: 10,
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    okbtn: {
        backgroundColor: Color.gray,
        marginHorizontal: 5,
        height: 35,
        paddingHorizontal: 10,
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textcolor: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 22,
    },
});