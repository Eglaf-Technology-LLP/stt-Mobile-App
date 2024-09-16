import AsyncStorage from "@react-native-async-storage/async-storage";
import messaging from "@react-native-firebase/messaging";
import React, { useEffect, useState } from "react";
import NotificationManager from "../constants/NotificationService";
import PushNotification from "react-native-push-notification";
import { useNavigation } from '@react-navigation/native';
import { PermissionsAndroid } from "react-native";

const Notification = () => {
    console.log("PraveenUpajhdsjdfn")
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
                    console.log("remoteNotification1gfdg123", remoteMessage);
                    navigation.push('SideDrower', { ProductID: remoteMessage?.data?.productId, NotificationFire: 'NotificationFire' });
                }
                else {
                    console.log("remoteNotification1gfdg", remoteMessage);
                    navigation.push('SplashScreen');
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
    }, []);
    // PushNotification.checkPermissions((item) => {
    //     console.log("dfjgsdjgfndfgd", item)
    //     if (item?.alert == false) {
    //         PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    //     }
    // })
};

export default Notification;
