import React, { useEffect } from 'react';
//import liraries
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import DrawerContent from './DrawerContent';

// Screens
import SplashScreen from '../screen/SplashScreen';
import ScanScreen from '../screen/ScanScreen';
import Product_Detail from '../screen/Product_Detail';
import Camera from '../screen/Camera';
import QRCodeScannerScreen from '../screen/QRCodeScannerScreen';
import QRCodeScannerScreen1 from '../screen/QRCodeScannerScreen';
import ComplainProduct from '../screen/ComplainProduct';
import MyCategory from '../screen/CategoryScreens/MyCategory';
import MyStuffcategory from '../screen/CategoryScreens/MyStuffcategory'
import EditCategory from '../screen/CategoryScreens/EditCategory';
import AddNewCategory from '../screen/CategoryScreens/AddNewCategory';
import CreateQrCode from '../screen/QrCodeScreens/CreateQrCode';
import Url from '../screen/QrCodeScreens/Url';
import TextPage from '../screen/QrCodeScreens/Text';
import Contact from '../screen/QrCodeScreens/Contact';
import Email from '../screen/QrCodeScreens/Email';
import Sms from '../screen/QrCodeScreens/Sms';
import Geo from '../screen/QrCodeScreens/Geo';
import Calendar from '../screen/QrCodeScreens/Calendar';
import SmartApp from '../screen/QrCodeScreens/SmartApp';
import Wifi from '../screen/QrCodeScreens/Wifi';
import Phone from '../screen/QrCodeScreens/Phone';
import MyQr from '../screen/QrCodeScreens/MyQr';
import MyQRCode from '../screen/QrCodeScreens/MyQRCode';
import MyWallet from '../screen/MyWardrobeScreens/MyWallet';
import MainCategory from '../screen/MyWardrobeScreens/MainCategory';
import SubCategory from '../screen/MyWardrobeScreens/SubCategory';
import MyReminders from '../screen/MyRemindersScreen/MyReminders';
import AddMyReminders from '../screen/MyRemindersScreen/AddMyReminders';
import EditReminders from '../screen/MyRemindersScreen/EditReminders';
import DataSecurity from '../screen/DataSecurity';
import Profile from '../screen/Profile';
import EditProfile from '../screen/EditProfile';
import Settings from '../screen/Settings';
import ChangePassword from '../screen/SettingScreens/ChangePassword';
import AddPaymentMethod from '../screen/SettingScreens/AddPaymentMethod';
import PaymentMethod from '../screen/SettingScreens/PaymentMethod';
import Aboutus from '../screen/SettingScreens/Aboutus';
import ContactandHelp from '../screen/SettingScreens/ContactandHelp';
import ScanHistory from '../screen/ScanHistoryScreen/ScanHistory';
import SaveQrCode from '../screen/ScanHistoryScreen/SaveQrCode';
import SaveProduct from '../screen/ScanHistoryScreen/SaveProduct';
import AddNew from '../screen/AddNew';
import MyStuff from '../screen/MyStuff(MyHome)/MyStuff';
import MyStuff1 from '../screen/MyStuff(MyHome)/MyStuff';
import Notification from '../screen/Notification';
import Chat from '../screen/chat';
import Message from '../screen/Message';
import Mystuff_Detail from '../screen/MyStuff(MyHome)/Mystuff_Detail';
import QrCode_Detail from '../screen/MyStuff(MyHome)/QrCode_Detail';
import ScanDetail from '../screen/ScanHistoryScreen/ScanDetail';
import AddCard from '../screen/SettingScreens/AddCard';
import InAppRegistration from '../screen/InAppRegistration';
import MyWishList from '../screen/MyWishList';
import RelatedProduct from '../screen/RelatedProduct';
import UpgradetoPremium from '../screen/UpgradetoPremium';
import Login from '../screen/Login/login';
import Logout from '../screen/Login/Logout';
import Registration from '../screen/Registration';
import Registration2 from '../screen/Registration2';
import Alldrawerscreen from './Navigation';
import { useSelector } from 'react-redux';
// navigation
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// create a component
const SideDrower = () => {
  const drawerscreens = [
    { name: 'Alldrawerscreen', comp: Alldrawerscreen },
  ];
  return (
    <Drawer.Navigator
      backBehavior="history"
      screenOptions={{
        headerShown: false,
      }}
      drawerContent={props => <DrawerContent {...props} />}
    >
      {drawerscreens.map((screen, index) => {
        return (
          <Drawer.Screen
            key={index}
            name={`${screen.name}`}
            component={screen.comp}
            options={{ headerShown: false }} >
          </Drawer.Screen>
        );
      })}
    </Drawer.Navigator>
  )
}

const StackNavigation = ({ navigation }) => {
  let screens = [
    { name: 'SplashScreen', comp: SplashScreen },
    { name: 'InAppRegistration', comp: InAppRegistration },
    { name: 'Login', comp: Login },
    { name: 'LogOut', comp: Logout },
    { name: 'Registration', comp: Registration },
    { name: 'Registration2', comp: Registration2 },
    { name: 'SideDrower', comp: SideDrower },

  ];

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {screens.map((screen, index) => {
          return (
            <Stack.Screen
              key={index}
              name={`${screen.name}`}
              component={screen.comp}
              options={{ headerShown: false }}
            />
          );
        })}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigation;
