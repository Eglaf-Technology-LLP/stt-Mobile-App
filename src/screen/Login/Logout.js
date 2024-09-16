import React, { useState, createRef, useEffect } from 'react';
import {
    StyleSheet,
    TextInput,
    View,
    Text,
    Platform,
    Image,
    Keyboard,
    TouchableOpacity,
    KeyboardAvoidingView,
    ActivityIndicator,
    Alert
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
var credentialsios = require('./auth0-configuration-ios');
const auth0ios = new Auth0(credentialsios);
const Logout = ({ route }) => {
    const dispatch = useDispatch();
    const navigation = useNavigation()
    const { isSurvey, user } = useSelector(state => state.userReducer)
    useEffect(() => {
        if (
            Platform.OS === 'ios'
        ) {
            onLogoutios();
        }
        else {
            onLogout();
        }
    }, [])
    const mapDispatchToProps = async (value) => {
        dispatch({ type: 'update_redux', payload: value });
    };
    const onLogout = async () => {
        auth0.webAuth
            .clearSession(
                {},
                { useLegacyCallbackUrl: true }
            )
            .then(async success => {
                // await AsyncStorage.setItem("FCMToken", "");
                await mapDispatchToProps({ user: null })
                await mapDispatchToProps({ auth0Tokeninfo: null })
                await mapDispatchToProps({ auth0User: null })
                navigation.push('Login')
                console.log("PraveenLogout=>", success)
            })
            .catch(error => {
                console.log('Log out cancelled', error);
            });

    }
    const onLogoutios = async () => {
        auth0ios.webAuth
            .clearSession(
                {},
                { useLegacyCallbackUrl: true })
            .then(async success => {
                await mapDispatchToProps({ user: null })
                await mapDispatchToProps({ auth0Tokeninfo: null })
                await mapDispatchToProps({ auth0User: null })
                navigation.push('Login')
                console.log("login")
            })
            .catch(error => {
                console.log('Log out cancelled', error);
                navigation.goBack()
            });

    }


    return (
        <View style={styles.container}>
            {/* <ActivityIndicator color={Color.darkgray} size={60} /> */}

        </View>
    )
};
export default Logout;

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