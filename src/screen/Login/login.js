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
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { userLogin } from '../../app/Api/LoginApi/api';
import { Color } from '../../constants/Constants';
import Loader from '../../components/Loader';


import Auth0 from 'react-native-auth0';
var credentials = require('./auth0-configuration');
const auth0 = new Auth0(credentials);
const login = ({ route }) => {
    const dispatch = useDispatch();
    let navigation = useNavigation()
    const { isSurvey, user } = useSelector(state => state.userReducer)
    const [userEmail, setUserEmail] = useState('dabhi@123gmail.com');
    const [userPassword, setUserPassword] = useState('Eglaf@123');
    const [loading, setLoading] = useState(false);
    const [errortext, setErrortext] = useState('');
    const [showSlider, setShowSlider] = useState(false)
    const [accessToken, setAccessToken] = useState(null);
    const passwordInputRef = createRef();
    const GotoHome = () => {
        navigation.navigate('SideDrower')
    }
    const handleSubmitPress = () => {
        setErrortext('');
        if (!userEmail) {
            alert('Please fill Email');
            return;
        }
        if (!userPassword) {
            alert('Please fill Password');
            return;
        }
        //   setLoading(true);
        let LoginModel = { "Email": userEmail, "Password": userPassword };
        console.log("LoginModel ->", JSON.stringify(LoginModel))
        userLogin(JSON.stringify(LoginModel))
            .then((res) => {
                console.log("stuff=>", res.data)
                if (res?.data?.id !== null && res?.data?.id !== undefined && res?.data?.id !== "") {
                    mapDispatchToProps({ user: res.data })
                    // console.log("accessToken", accessToken)
                    // mapDispatchToProps({ accessToken: accessToken })
                    GotoHome()
                }
                else {
                    Alert.alert('Your Email And Password Incorrect');
                }
            })
            .catch((err) => {
                if (err?.data?.status === 404) {
                    Alert.alert('Your Email And Password Incorrect');
                }
                console.log(err.data)
            })

    };
    const mapDispatchToProps = (value) => {
        dispatch({ type: 'update_redux', payload: value });
    };
    const AuthoLogin = async () => {
        try {


            auth0.webAuth
                .authorize({
                    scope: 'openid profile email'
                })
                .then(credentials => {
                    // let user = auth0.users(credentials?.accessToken)
                    console.log("user=", user)
                    console.log("credentials", credentials)
                    // Alert.alert('AccessToken: ' + credentials.accessToken);
                    setAccessToken(credentials.accessToken);
                    handleSubmitPress()

                })
                .catch(error => console.log(error));
        } catch (error) {
            console.log("error ", error)
        }
        console.log("Autho call")

        // auth0
        //     .webAuth
        //     .authorize({ scope: 'openid profile email' })
        //     .then(credentials =>
        //         // Successfully authenticated
        //         // Store the accessToken
        //         console.log("accessToken:" , credentials.accessToke)
        //     )
        //     .catch(error => console.log("Error",error));
    }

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
                            <View style={styles.SectionStyle}>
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
                            ) : null}
                            <TouchableOpacity
                                style={styles.buttonStyle}
                                activeOpacity={0.5}
                                //onPress={handleSubmitPress}
                                onPress={AuthoLogin}
                            >
                                <Text style={styles.buttonTextStyle}>LOGIN</Text>
                            </TouchableOpacity>
                            {/* <TouchableOpacity
                                style={styles.buttonStyle}
                                activeOpacity={0.5}
                                // onPress={handleSubmitPress}
                                onPress={onLogout}
                            >
                                <Text style={styles.buttonTextStyle}>Logout</Text>
                            </TouchableOpacity> */}

                            <Text
                                style={styles.registerTextStyle}
                            // onPress={() => navigation.navigate('RegisterScreen')}
                            >
                                New Here ? Register
                            </Text>
                        </KeyboardAvoidingView>
                    </View>
                </ScrollView>
            </View>
        );
    }


    return (
        <View style={styles.container}>
            <ActivityIndicator color={Color.darkgray} size={60} />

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