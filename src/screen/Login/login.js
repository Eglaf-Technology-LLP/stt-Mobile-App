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
import { auth0Token, userLogin } from '../../app/Api/LoginApi/api';
import { Color } from '../../constants/Constants';
import Loader from '../../components/Loader';
import { getCoustomerSetting } from '../../app/Api/Setting/api';
// import SInfo from "react-native-sensitive-info";

import Auth0 from 'react-native-auth0';



var credentials = require('./auth0-configuration');
const auth0 = new Auth0(credentials);
var credentialsios = require('./auth0-configuration-ios');
const auth0ios = new Auth0(credentialsios);

import jwtDecode from "jwt-decode";
const login = ({ route }) => {
    const dispatch = useDispatch();
    let navigation = useNavigation()
    const { isSurvey, user } = useSelector(state => state.userReducer)
    const [userEmail, setUserEmail] = useState('dabhi@123gmail.com');
    const [userPassword, setUserPassword] = useState('Eglaf@123');
    const [loading, setLoading] = useState(false);
    const [errortext, setErrortext] = useState('');
    const [showSlider, setShowSlider] = useState(true)
    const [accessToken, setAccessToken] = useState(null);
    const passwordInputRef = createRef();
    const GotoHome = () => {
        navigation.navigate('SideDrower')
    }
    // useEffect(() => {
    //     navigation.addListener('beforeRemove', (e) => {
    //         e.preventDefault()
    //     })
    // }, [navigation])
    const handleSubmitPress = async (Credentials) => {
        setErrortext('');
        // if (!userEmail) {
        //     alert('Please fill Email');
        //     return;
        // }
        // if (!userPassword) {
        //     alert('Please fill Password');
        //     return;
        // }
        const auth0user = await getUserData(Credentials.idToken);

        // console.log("auth0user->", auth0user)
        // console.log("Credentials->", Credentials)
        //   setLoading(true);
        if (auth0user !== null && auth0user !== undefined && auth0user !== "") {
            // let LoginModel = { "Email": auth0user?.email, "Password": userPassword };
            var LoginModel = {
                "email": auth0user?.email,
                "name": auth0user?.nickname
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
                        getCoustomerSetting(res.data?.id, Credentials?.accessToken)
                            .then(async (resp) => {
                                console.log("UpdateResponseUrlGetMethodError=>", resp?.data)
                                console.log("auth0user 64->", auth0user)
                                console.log("Credentials 65->", Credentials)
                                await mapDispatchToProps({ user: res.data })
                                await mapDispatchToProps({ auth0Tokeninfo: Credentials })
                                await mapDispatchToProps({ auth0User: auth0user })
                                await mapDispatchToProps({ openFirstPage: resp?.data?.openingAPPNextPage })
                                GotoHome()
                            })
                            .catch((error) => {
                                console.log("UpdateResponseUrlGetMethodError=>", error?.data)
                            })
                    }
                    else {
                        Alert.alert('please contact administrator');
                    }
                })
                .catch((err) => {
                    if (err?.data?.status === 404) {
                        Alert.alert('please contact administrator');
                    }
                    else {
                        Alert.alert(err.data);
                    }
                    console.log(err.data)
                })
        }
        else {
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
        try {
            auth0.webAuth
                .authorize({
                    scope: 'openid profile email',
                    audience: 'https://stt-api-stage.eagletechsolutions.uk/weatherforecast',
                    // device: DeviceInfo.getUniqueID(),
                    prompt: "login"
                })
                .then(async credentials => {
                    // console.log("credentials", credentials)
                    // const user_data = await getUserData(credentials.idToken);
                    // console.log("user_data", user_data)
                    setAccessToken(credentials.accessToken);
                    // mapDispatchToProps({ auth0User: user_data })
                    // console.log("accessToken", credentials?.accessToken)
                    // gettoken()
                    handleSubmitPress(credentials)
                })
                .catch(error => console.log(error));
        } catch (error) {
            console.log("error ", error)
        }


    }
    const AuthoLoginios = async () => {
        try {
            auth0ios.webAuth
                .authorize({
                    scope: 'openid profile email',
                    audience: 'https://stt-api-stage.eagletechsolutions.uk/weatherforecast',
                    // device: DeviceInfo.getUniqueID(),
                    prompt: "login"
                })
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
                .catch(error => console.log(error));
        } catch (error) {
            console.log("error ", error)
        }


    }
    const getUserData = async id => {
        const idToken = id;
        console.log("idToken =", jwtDecode(idToken))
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
    const onLogout = async () => {
        auth0.webAuth
            .clearSession({})
            .then(success => {
                console.log('Log out success');
            })
            .catch(error => {
                console.log('Log out cancelled');
            });
        // await mapDispatchToProps({ user: null })
        // navigation.navigate('Login')
    }
    useEffect(() => {
        console.log("ShowSlider ", showSlider)
        console.log("user ", user)
        console.log("accessToken", accessToken)
        if (user) {
            navigation.navigate('SideDrower')
        }
        else {
            setShowSlider(true)
        }
    }, [])
    if (showSlider) {
        return (
            <View style={styles.mainBody}>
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
                            {/* <View style={styles.SectionStyle}>
                                <TextInput
                                    editable={false}
                                    value={userEmail}
                                    style={styles.inputStyle}
                                    onChangeText={(UserEmail) =>
                                        setUserEmail(UserEmail)
                                    }
                                    placeholder="Enter Email" //dummy@abc.com
                                    placeholderTextColor="#8b9cb5"
                                    autoCapitalize="none"
                                    keyboardType="email-address"
                                    returnKeyType="next"
                                    onSubmitEditing={() =>
                                        passwordInputRef.current &&
                                        passwordInputRef.current.focus()
                                    }
                                    underlineColorAndroid="#f000"
                                    blurOnSubmit={false}
                                />
                            </View>
                            <View style={styles.SectionStyle}>
                                <TextInput
                                    style={styles.inputStyle}
                                    value={userPassword}
                                    editable={false}
                                    onChangeText={(UserPassword) =>
                                        setUserPassword(UserPassword)
                                    }
                                    placeholder="Enter Password" //12345
                                    placeholderTextColor="#8b9cb5"
                                    keyboardType="default"
                                    ref={passwordInputRef}
                                    onSubmitEditing={Keyboard.dismiss}
                                    blurOnSubmit={false}
                                    secureTextEntry={true}
                                    underlineColorAndroid="#f000"
                                    returnKeyType="next"
                                />
                            </View>
                            {errortext != '' ? (
                                <Text style={styles.errorTextStyle}>
                                    {errortext}
                                </Text>
                            ) : null} */}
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
                            {/* <TouchableOpacity
                                style={styles.buttonStyle}
                                activeOpacity={0.5}
                                // onPress={handleSubmitPress}
                                onPress={onLogout}
                            >
                                <Text style={styles.buttonTextStyle}>Logout</Text>
                            </TouchableOpacity> */}

                            {/* <Text
                                style={styles.registerTextStyle}
                             onPress={() => navigation.navigate('RegisterScreen')}
                            >
                                New Here ? Register
                            </Text> */}
                        </KeyboardAvoidingView>
                    </View>
                </ScrollView>
            </View>
        );
    }


    return (
        <View style={styles.container}>
            {
                showSlider === false ? <ActivityIndicator color={Color.darkgray} size={60} />
                    : <></>
            }


        </View>

    )
};
export default login;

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
});