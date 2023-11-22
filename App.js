// import React, { useEffect } from 'react';
// // import Navigation from './src/navigation/Navigation';
// import Navigation from './src/appnavigation/StackNavigator';
// import { LogBox ,Text} from 'react-native';
// import { Provider } from 'react-redux';
// import { PersistGate } from 'redux-persist/es/integration/react';
// import configureStore from './src/redux/store';
// import 'react-native-gesture-handler';
// const { persistor, store } = configureStore();

// const App = () => {

//   useEffect(() => {
//     LogBox.ignoreLogs(["VirtualizedLists should never be nested"])
//   }, [])
// // praveen416@googleMapIsInstalled.com
//   return (
//     <Provider store={store}>
//       <PersistGate persistor={persistor}>
//         <Navigation />
//      </PersistGate>
//     </Provider>
//     // <Auth0Provider domain={"dev-3yjin90z.us.auth0.com"} clientId={"Mrv3Wd6tmEnvpkBOxyg8kYfpygFJh3EG"}>
//     // <Provider store={store}>
//     //   <PersistGate persistor={persistor}>
//     //     <Navigation />
//     //   </PersistGate>
//     // </Provider>
//     // </Auth0Provider>
//   );
// };



// export default App;
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
// import Navigation from './src/navigation/Navigation';
import Navigation from './src/appnavigation/StackNavigator';
import { Alert, LogBox, PermissionsAndroid, Platform, Text } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/es/integration/react';
import configureStore from './src/redux/store';
import 'react-native-gesture-handler';
import messaging from "@react-native-firebase/messaging";
import { StripeProvider } from '@stripe/stripe-react-native';
const { persistor, store } = configureStore();

const app = () => {

  useEffect(() => {
    LogBox.ignoreLogs(["VirtualizedLists should never be nested"])
  }, [])
  const requestNotificationPermission = async () => {
    try {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATION,
      )
    } catch (err) {
      if (_DEV_) console.warn('requestNotificationPermission error: ', err)
    }
  }
  const getFCMToken = async () => {
    try {
      const token = await messaging().getToken();
      await AsyncStorage.setItem("FCMToken", token);
      console.log("token Raani===>", token)
    } catch (e) {
      console.log(error);
    }
  };

  useEffect(() => {
    const GetFcm = async () => {
      let FCMToken = await AsyncStorage.getItem("FCMToken");
      if (FCMToken === null || FCMToken === "" || FCMToken === undefined) {
        getFCMToken();
      }
      if (Platform.OS === 'android') {
        requestNotificationPermission();
      }
    }
    GetFcm();
  }, []);
  // praveen416@googleMapIsInstalled.com
  return (

    <StripeProvider
      publishableKey="pk_test_51BTUDGJAJfZb9HEBwDg86TN1KNprHjkfipXmEDMb0gSCassK5T3ZfxsAbcgKVmAIXF7oZ6ItlZZbXO6idTHE67IM007EwQ4uN3"
      merchantIdentifier="merchant.com.scantotellv1"
    >
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <Navigation />
        </PersistGate>

      </Provider>
    </StripeProvider>
    // <Auth0Provider domain={"dev-3yjin90z.us.auth0.com"} clientId={"Mrv3Wd6tmEnvpkBOxyg8kYfpygFJh3EG"}>
    // <Provider store={store}>
    //   <PersistGate persistor={persistor}>
    //     <Navigation />
    //   </PersistGate>
    // </Provider>
    // </Auth0Provider>
  );
};



export default app;
