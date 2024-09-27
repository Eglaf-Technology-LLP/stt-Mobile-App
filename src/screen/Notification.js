import AsyncStorage from "@react-native-async-storage/async-storage";
import messaging from "@react-native-firebase/messaging";
import React, { useEffect, useState } from "react";
import NotificationManager from "../constants/NotificationService";
import PushNotification from "react-native-push-notification";
import { useNavigation } from '@react-navigation/native';
import { PermissionsAndroid } from "react-native";
import notifee from "@notifee/react-native"

const Notification = () => {
    const [token, setToken] = useState("");
    const navigation = useNavigation();
    const setupCloudMessaging = async () => {
        const authStatus = await messaging().requestPermission();
        messaging().setBackgroundMessageHandler(async remoteMessage => {
            console.log('HEADLESS BACKGROUND:', JSON.stringify(remoteMessage));
        });
        messaging().onNotificationOpenedApp(async remoteMessage => {
            console.log('HEADLESS zopend App:cdszf ', JSON.stringify(remoteMessage));
            navigation.push('Mystuff_Detail', { ProductID: remoteMessage?.data?.productId });
        });
        messaging()
            .getInitialNotification()
            .then((remoteMessage) => {
                if (remoteMessage) {
                    navigation.push('SideDrower', { ProductID: remoteMessage?.data?.productId, NotificationFire: 'NotificationFire' });
                }
                else {
                    navigation.push('SplashScreen');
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
    

    useEffect(() => {
        if (token != '') {
            AsyncStorage.setItem('FCMToken', token);
            NotificationManager().configure(token);
        }
        setupCloudMessaging();
        const unsubscribe = messaging().onMessage(async remoteMessage => {
            console.log('remoteNotification2dgsifg', remoteMessage);
            // NotificationManager().showNotification(
            //     remoteMessage.messageId,
            //     remoteMessage.notification.title,
            //     remoteMessage.notification.body,
            //     {},
            //     {},
            // );
            await showNotification(
                remoteMessage.notification.title,
                remoteMessage.notification.body,
                remoteMessage.data,
             )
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
   
};

export default Notification;
