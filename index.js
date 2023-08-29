/**
 * @format
 */
import 'react-native-gesture-handler';
import { AppRegistry } from 'react-native';
import PushNotification from './notificationSetup';
import App from './App';
import { name as appName } from './app.json';
// AppRegistry.registerComponent(appName, () => App);
// const PROVIDER = () => <PushNotification />;
AppRegistry.registerComponent(appName, () => App);
// AppRegistry.registerComponent(appName, () => PROVIDER);
