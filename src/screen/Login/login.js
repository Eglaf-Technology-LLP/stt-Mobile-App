import React, { useState, createRef, useEffect } from 'react';
import {
    StyleSheet,
    TextInput,
    View,
    Text,
    ScrollView,
    Image,
    Keyboard,
    TouchableOpacity,
    KeyboardAvoidingView,
    ActivityIndicator,
    Alert,
    Platform,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { auth0Token, userLogin ,getDominUrl } from '../../app/Api/LoginApi/api';
import { Color } from '../../constants/Constants';
import Loader from '../../components/Loader';
import moment from 'moment';
import { getCoustomerSetting} from '../../app/Api/Setting/api';
import Auth0 from 'react-native-auth0';
import jwtDecode from "jwt-decode";

var credentials = require('./auth0-configuration');
const auth0 = new Auth0(credentials);
var credentialsios = require('./auth0-configuration-ios');
const auth0ios = new Auth0(credentialsios);

const Login = ({ route }) => {
    const dispatch = useDispatch();
    const navigation = useNavigation()
    const { isSurvey, user, OfflineScanHistory } = useSelector(state => state.userReducer)
    const [userEmail, setUserEmail] = useState('dabhi@123gmail.com');
    const [userPassword, setUserPassword] = useState('Eglaf@123');
    const [loading, setLoading] = useState(false);
    const [errortext, setErrortext] = useState('');
    const [showSlider, setShowSlider] = useState(true)
    const [viewLoading, setViewLoading] = useState(false);
    const [accessToken, setAccessToken] = useState(null);
    const passwordInputRef = createRef();
    const GotoHome = () => {
        setViewLoading(false)
        navigation.push('SideDrower')
    }

    useEffect(() => {
        console.log("ShowSlider ", showSlider)
        console.log("user ", user)
        console.log("accessToken", accessToken)
        if (user !== null && user !== undefined && user !== "") {
            console.log("54user ", user)
            navigation.push('SideDrower')
        }
        else {
            console.log("58user ", user)
            setShowSlider(true)
        }
        if (Platform.OS === 'ios') {
            AuthoLoginios()
        }
        else {
            AuthoLogin()
        }
    }, [])

    const handleSubmitPress = async (Credentials) => {
        const auth0user = await getUserData(Credentials.idToken);
        console.log("auth0user====>", auth0user)
        if (auth0user !== null && auth0user !== undefined && auth0user !== "") {
            if (auth0user?.email_verified === true || auth0user?.email_verified === "true") {
                let FCMToken = await AsyncStorage.getItem("FCMToken");
                console.log("FCMToken ->", JSON.stringify(FCMToken))
                var LoginModel = {
                    "email": auth0user?.email,
                    "name": auth0user?.nickname,
                    "FCMToken": FCMToken,
                    "Auth0ID": auth0user?.sub
                };
                console.log("LoginModel ->", JSON.stringify(LoginModel))
                userLogin(JSON.stringify(LoginModel))
                    .then(async (res) => {
                        console.log("Login=>", res.data)
                        if ((res?.data?.id !== null && res?.data?.id !== undefined && res?.data?.id !== "") ||
                            (res?.data?._id !== null && res?.data?._id !== undefined && res?.data?._id !== "")) {
                            if (res?.data?.id === null || res?.data?.id === undefined || res?.data?.id === "") {
                                res.data.id = res?.data?._id;
                            }
                            if (res?.data?.isCancelAccount === true || res?.data?.isCancelAccount === "true") {
                                alert('We regret to inform you that your account has been deleted. To address this matter or seek further information, please contact our administrator.')
                                setViewLoading(false)
                            }
                            else {
                                // getDominUrl().then(async(dominres)=>{
                                //     console.log("domimnres===,", dominres);
                                //     await mapDispatchToProps({ dominUrl:  dominres})
                                // })
                                getCoustomerSetting(res.data?.id, Credentials?.accessToken)
                                    .then(async (resp) => {
                                        console.log("UpdateResponseUrlGetMethodData=>", resp?.data)
                                        console.log("auth0user 64->", auth0user)
                                        console.log("Credentials 65->", Credentials)
                                        await AsyncStorage.setItem("SplashScreenShow", "SplashFalse");
                                        await mapDispatchToProps({ coustomerSetting: resp?.data })
                                        await mapDispatchToProps({ OfflineScanHistory: OfflineScanHistory ? OfflineScanHistory : [] })
                                        await mapDispatchToProps({ user: res.data })
                                        await mapDispatchToProps({ auth0Tokeninfo: Credentials })
                                        await mapDispatchToProps({ auth0User: auth0user })
                                        await mapDispatchToProps({ openFirstPage: resp?.data?.openingAPPNextPage })
                                        GotoHome()
                                    })
                                    .catch((error) => {
                                        setViewLoading(false)
                                        console.log("UpdateResponseUrlGetMethodError=>", error)
                                    })
                            }
                        }
                        else {
                            Alert.alert('please contact administrator 113');
                            setViewLoading(false)
                        }
                    })
                    .catch((err) => {
                        setViewLoading(false)
                        if (err?.data?.status === 404) {
                            Alert.alert('please contact administrator 120');
                        }
                        else {
                            Alert.alert(err?.data);
                        }
                        console.log(',fbhsf===>', err)
                    })
            }
            else {
                setViewLoading(false)
                Alert.alert("Email not verified verfy and login again")
            }
        }
        else {
            setViewLoading(false)
            auth0.webAuth
                .clearSession({})
                .then(success => {
                    Alert.alert("User Not Found")
                })
                .catch(error => {
                    console.log('Log out cancelled');
                });
        }


    };

    const gettoken = () => {
        auth0Token()
            .then((res) => {
                console.log("auth=>", res.data)
            })
            .catch((err) => {

                console.log(err)
            })

    }

    const mapDispatchToProps = async (value) => {
        await dispatch({ type: 'update_redux', payload: value });
    };

    const AuthoLogin = async () => {
        setViewLoading(true)
        console.log("142")
        try {
            auth0.webAuth
                .authorize({
                    scope: 'openid profile email',
                    // audience: 'https://stt-api-stage.eagletechsolutions.uk/weatherforecast',
                    audience: 'https://api.qrcode-stt.com/weatherforecast',
                    // device: DeviceInfo.getUniqueID(),
                    prompt: "login",
                },
                    {
                        useLegacyCallbackUrl: true
                    })
                .then(async credentials => {
                    console.log("credentials", credentials)
                    const user_data = await getUserData(credentials.idToken);
                    setAccessToken(credentials.accessToken);
                    // mapDispatchToProps({ auth0User: user_data })
                    console.log("accessToken", credentials?.accessToken)
                    // gettoken()
                    handleSubmitPress(credentials)
                })
                .catch((error) => { setViewLoading(false); console.log(error) });
        } catch (error) {
            setViewLoading(false)
            console.log("142")
            console.log("error ", error)
        }


    }

    const AuthoLoginios = async () => {
        setViewLoading(true)
        try {
            auth0ios.webAuth
                .authorize({
                    scope: 'openid profile email',
                    // audience: 'https://stt-api-stage.eagletechsolutions.uk/weatherforecast',
                    audience: 'https://api.qrcode-stt.com/weatherforecast',
                    // device: DeviceInfo.getUniqueID(),
                    prompt: "login"
                },
                    { useLegacyCallbackUrl: true })
                .then(async credentialsios => {
                    // console.log("credentials", credentials)
                    // const user_data = await getUserData(credentials.idToken);
                    // console.log("user_data", user_data)
                    setAccessToken(credentialsios.accessToken);
                    // mapDispatchToProps({ auth0User: user_data })
                    // console.log("accessToken", credentials?.accessToken)
                    // gettoken()
                    handleSubmitPress(credentialsios)
                })
                .catch((error) => {
                    setViewLoading(false);
                    console.log(error)
                });
        } catch (error) {
            setViewLoading(false)
            console.log("error ", error)
        }


    }

    const getUserData = async id => {
        const idToken = id;
        console.log("idToken =", jwtDecode(idToken))
        console.log("TodateValue =", moment(new Date()).valueOf())
        const { name, picture, exp, email, nickname, sid, iss, aud,
            email_verified, iat, sub, updated_at
        } = jwtDecode(idToken);

        if (exp < Date.now() / 1000) {
            throw new Error('ID token expired!');
        }

        return {
            name,
            picture,
            exp,
            email,
            nickname,
            sid,
            iss,
            aud,
            email_verified,
            iat,
            sub,
            updated_at

        };
    };

    if (showSlider === true) {
        return (
            <View style={[styles.mainBody, { backgroundColor: viewLoading === true ? '#fff' : '#307ecc' }]}>
                <Loader visible={viewLoading} />
                {viewLoading === false ?
                    <ScrollView
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{
                            flex: 1,
                            justifyContent: 'center',
                            alignContent: 'center',
                        }}>
                        <View>
                            <KeyboardAvoidingView enabled>
                                <View style={{ alignItems: 'center' }}>
                                    <Image
                                        source={require('../../assets/Images/login.png')}
                                        style={{
                                            width: '50%',
                                            height: 100,
                                            resizeMode: 'contain',
                                            margin: 30,
                                        }}
                                    />
                                </View>
                                {
                                    Platform.OS === 'ios' ?
                                        <TouchableOpacity
                                            style={styles.buttonStyle}
                                            activeOpacity={0.5}
                                            //onPress={handleSubmitPress}
                                            // onPress={AuthoLogin}
                                            onPress={AuthoLoginios}
                                        >
                                            <Text style={styles.buttonTextStyle}>Auth LOGIN</Text>
                                        </TouchableOpacity>
                                        :
                                        <TouchableOpacity
                                            style={styles.buttonStyle}
                                            activeOpacity={0.5}
                                            //onPress={handleSubmitPress}
                                            onPress={AuthoLogin}
                                        >
                                            <Text style={styles.buttonTextStyle}>Auth LOGIN</Text>
                                        </TouchableOpacity>
                                }
                            </KeyboardAvoidingView>
                        </View>
                    </ScrollView>
                    : <></>}
            </View>
        );
    }
    else {
        return (
            <View style={styles.container}>
                {
                    showSlider === false ? <ActivityIndicator color={Color.darkgray} size={60} />
                        : <></>
                }
            </View>

        )
    }
};
export default Login;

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
        // backgroundColor: '#307ecc',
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
});