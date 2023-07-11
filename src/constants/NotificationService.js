import PushNotification from "react-native-push-notification";
import { AppState, Platform } from 'react-native';
import PushNotificationIOS from "@react-native-community/push-notification-ios";
// import { isIOS } from "../constants/Constants";

const NotificationManager = () => {
  const configure = (token) => {
    PushNotification.configure({
      onRegister: function () { },

      onNotification: function (notification) {
        notification.finish(PushNotificationIOS.FetchResult.NoData);
      },
    });
  };
  const buildAndoidNotification = (
    id,
    title,
    message,
    data = {},
    option = {}
  ) => {
    console.log("Pravbszdsfjins=>", title)
    return {
      id: id,
      autoCancel: true,
      largeIcon: option.largeIcon || "ic_launcher",
      smallIcon: option.smallIcon || "ic_launcher",
      bigText: message || "",
      subText: title || "",
      vibrate: option.virbrate || false,
      vibration: option.vibration || 300,
      priority: option.priority || "high",
      importance: option.importance || "high",
      data: data,
      foreground: true,
    };
  };
  const buildIOSNotification = (id, title, message, data = {}, option = {}) => {
    return {
      alertAction: option.alertAction || "view",
      category: option.category || "",
      userInfo: {
        id: id,
        item: data,
      },
    };
  };
  const showNotification = (id, title, message, data = {}, option = {}) => {
    var RandomNumber = Math.floor(Math.random() * 10000) + 1;
    PushNotification.localNotification({
      ...buildAndoidNotification(RandomNumber, title, message, data, option),
      ...buildIOSNotification(RandomNumber, title, message, data, option),
      title: title || "",
      message: message || "",
      playSound: true,
      soundName: "default",
      userInteraction: false,
      channelId: 'sound-channel-id',
      //channelId: RandomNumber,
      // channelName: "My channel" + id, // (required)
    });


  };
  const cancelAllLocalNotification = () => {
    let isIOS = Platform.OS === 'ios'
    if (isIOS) {
      PushNotificationIOS.removeAllDeliveredNotifications();
    } else {
      PushNotification.cancelAllLocalNotifications();
    }
  };
  const unregister = () => {
    PushNotification.unregister();
  };
  return {
    configure,
    showNotification,
    cancelAllLocalNotification,
    unregister,
  };
};

export default NotificationManager;
