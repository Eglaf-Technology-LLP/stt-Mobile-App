import AsyncStorage from "@react-native-async-storage/async-storage";
import messaging from "@react-native-firebase/messaging";
import React, { useEffect, useState } from "react";
import App from "./App";
import NotificationManager from "./src/constants/NotificationService";
import PushNotification from "react-native-push-notification";

const NotificationSetup = () => {
  const [token, setToken] = useState("");

  const setupCloudMessaging = async () => {
    const authStatus = await messaging().requestPermission();
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('HEADLESS BACKGROUND: ' + JSON.stringify(remoteMessage));
    });
    messaging().onNotificationOpenedApp(async remoteMessage => {
      console.log('HEADLESS zopend App: ' + JSON.stringify(remoteMessage));
    });
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          console.log("remoteNotification1", remoteMessage);
          NotificationManager().showNotification(
            remoteMessage.messageId,
            remoteMessage.notification.title,
            remoteMessage.notification.body,
            {},
            {}
          );
        }
      });

    if (token !== (await messaging().getToken())) {
      console.log("token ===>", await messaging().getToken());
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
      console.log('remoteNotification2', remoteMessage);
      NotificationManager().showNotification(
        remoteMessage.messageId,
        remoteMessage.notification.title,
        remoteMessage.notification.body,
        {},
        {},
      );
    });
    PushNotification.createChannel(
      {
        channelId: "sound-channel-id",
        channelName: `Sound channel`,
      },
      (created) => console.log(`createChannel 'sound-channel-id' returned '${created}'`)
    );
    return unsubscribe;
    // const getMessage = async () => {
    //   if (token != "") {
    //     await AsyncStorage.setItem("FCMToken", token);
    //     NotificationManager().configure(token);
    //   }
    //   setupCloudMessaging();
    //   const unsubscribe = messaging().onMessage(async (remoteMessage) => {
    //     console.log("remoteNotification2", remoteMessage);
    //     NotificationManager().showNotification(
    //       remoteMessage.messageId,
    //       remoteMessage.notification.title,
    //       remoteMessage.notification.body,
    //       {},
    //       {}
    //     );
    //   });
    //   return unsubscribe;
    // };
    // getMessage();
  }, []);
  return <App fcmToken={token} />;
};

export default NotificationSetup;
