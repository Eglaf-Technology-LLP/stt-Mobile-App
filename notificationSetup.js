import AsyncStorage from "@react-native-async-storage/async-storage";
import messaging from "@react-native-firebase/messaging";
import React, { useEffect, useState } from "react";
import App from "./App";
import NotificationManager from "./src/constants/NotificationService";
import PushNotification from "react-native-push-notification";
import { useNavigation } from '@react-navigation/native';
import notifee from "@notifee/react-native"
import { AppState } from 'react-native';

AppState.addEventListener('change', async (nextAppState) => {
  if (nextAppState === 'active') {
    // Handle notification display for foreground
    await showNotification(1, 'Title', 'Message', { key: 'value' });
  }
});

const NotificationSetup = () => {
  const [token, setToken] = useState("");
  const navigation = useNavigation();


  const showNotification = async (title, message, data) => {
    console.log('title===>',title);
    await notifee.displayNotification({
      title: title || "",
      body: message || "",
      android: {
        channelId: 'sound-channel-id',
        badgeCount: 5
      },
      ios:{
        sound: 'default'
      },
      data: {
        data
      }
    })
    notifee.onForegroundEvent(({ type, detail }) => {
      console.log('forground')
     

    });


  }

  const setupCloudMessaging = async () => {
    const authStatus = await messaging().requestPermission();
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('HEADLESS BACKGROUND:', JSON.stringify(remoteMessage));
    });
    messaging().onNotificationOpenedApp(async remoteMessage => {
      console.log('HEADLESS zopend App: ', JSON.stringify(remoteMessage));
    });
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
        }
      });

    if (token !== (await messaging().getToken())) {
      setToken(await messaging().getToken());
      await AsyncStorage.setItem("FCMToken", await messaging().getToken());
      NotificationManager().configure();
    }
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
    }
  };

  useEffect(() => {
    if (token != '') {
      AsyncStorage.setItem('FCMToken', token);
      NotificationManager().configure(token);
    }
    setupCloudMessaging();
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('remoteNotification2dfd', remoteMessage);
     await showNotification(
        remoteMessage.notification.title,
        remoteMessage.notification.body,
        remoteMessage.data,
     )
      // NotificationManager().showNotification(
      //   remoteMessage.messageId,
      //   remoteMessage.notification.title,
      //   remoteMessage.notification.body,
      //   {},
      //   {},
      // );
    });
    PushNotification.createChannel(
      {
        channelId: "sound-channel-id",
        channelName: `Sound channel`,
      },
      (created) => console.log(`createChannel 'sound-channel-id' returned '${created}'`)
    );
    return unsubscribe;
  }, []);
  return <App fcmToken={token} />;
};

export default NotificationSetup;
