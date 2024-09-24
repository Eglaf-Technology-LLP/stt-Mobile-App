import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
import Navigation from './src/appnavigation/StackNavigator';
import { Alert, Linking, LogBox, PermissionsAndroid, Platform, Text } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/es/integration/react';
import configureStore from './src/redux/store';
import 'react-native-gesture-handler';
import messaging from "@react-native-firebase/messaging";
import { StripeProvider } from '@stripe/stripe-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { STRIPE_PUBLISHABLE_KEY } from './config';
import { DataProvider } from './src/constants/dominurl';

const { persistor, store } = configureStore();

const app = () => {
  useEffect(() => {
    LogBox.ignoreLogs(["VirtualizedLists should never be nested"])
  }, [])
  const requestNotificationPermission = async () => {
    try {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      )
    } catch (err) {
      if (__DEV__) console.warn('requestNotificationPermission error: ', err)
    }
  }
  const getFCMToken = async () => {
    try {
      const token = await messaging().getToken();
      console.log('token===>', token)
      await AsyncStorage.setItem("FCMToken", token);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const GetFcm = async () => {
      let FCMToken = await AsyncStorage.getItem("FCMToken");
      console.log('FCMToken===>', FCMToken)
      if (FCMToken === null || FCMToken === "" || FCMToken === undefined) {
        getFCMToken();
      }
      if (Platform.OS === 'android') {
        requestNotificationPermission();
      }
    }
    GetFcm();
  }, []);

  useEffect(() => {
    Linking.getInitialURL().then((url) => {
      if (url) {
        Linking.canOpenURL(url).then((supported) => {
          if (supported) {
            handleUrl(url);
          }
        });
      }
    })
      .catch((err) => {
        console.warn('An error occurred', err);
      });
  }, [])
  const handleUrl = (url: any) => {
    // do something, navigate in your router 
  }
  return (

    <StripeProvider
      publishableKey={STRIPE_PUBLISHABLE_KEY}
      merchantIdentifier="merchant.com.scantotellv1"
    >

      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <DataProvider>
            <Navigation />
          </DataProvider>
        </PersistGate>
      </Provider>

    </StripeProvider>
  );
};



export default app;
