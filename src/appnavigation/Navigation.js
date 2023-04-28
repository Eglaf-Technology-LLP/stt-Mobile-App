import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
//import liraries
import { createStackNavigator } from '@react-navigation/stack';
// icon
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import { useSelector } from 'react-redux';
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
import OfflineScanHistory from '../screen/ScanHistoryScreen/OfflineScanHistory';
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
import Login from '../screen/Login/login';
import Logout from '../screen/Login/Logout';
import Registration from '../screen/Registration';
import UpgradetoPremium from '../screen/UpgradetoPremium';
import { Color, Shadow } from '../constants/Constants';
import PersonalScan_Details from '../screen/PersonalScan_Details';
import Scanner1 from '../screen/Scanner1';
import Scanner2 from '../screen/Scanner2';
// navigation
const Stack = createStackNavigator();

export const NavigationDrawerStructure = props => {
    const toggleDrawer = () => {
        props.navigationProps.toggleDrawer();
    };

    return (
        <View
            style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
            <TouchableOpacity
                onPress={() => toggleDrawer()}
                style={styles.sidebarbtn}>
                <MaterialIcons name="notes" color={Color.black} size={30} />
            </TouchableOpacity>
        </View>
    );
};
// StyleSheet
const styles = StyleSheet.create({
    sidebarbtn: {
        paddingLeft: 15,
        borderRadius: 5,
    },
    logoimg: {
        height: 35,
        width: 30,
    },
});

// create a component
const Alldrawerscreen = ({ navigation }) => {
    const { user, auth0User, openFirstPage } = useSelector(state => state.userReducer);
    // console.log("openFirstPage=>hellloooooo", openFirstPage)
    React.useEffect(
        () => {
            CheckToken()
            navigation.addListener('beforeRemove', (e) => {
                e.preventDefault();
                CheckToken()
            })
        })
    const CheckToken = () => {
        let DateValue = Math.round(new Date().valueOf() / 1000)
        console.log("new Date().valueOf()=>", DateValue)
        console.log("auth0User?.exp new Date().valueOf()=>", auth0User?.exp)
        if (auth0User?.exp <= DateValue) {
            navigation.push('LogOut');
        }
    }
    const screens = [
        { name: 'MyStuff', comp: MyStuff },
        { name: 'ScanScreen', comp: ScanScreen },
        { name: 'Product_Detail', comp: Product_Detail },
        { name: 'Camera', comp: Camera },
        { name: 'QRCodeScannerScreen', comp: QRCodeScannerScreen },
        { name: 'QRCodeScannerScreen1', comp: QRCodeScannerScreen1 },
        { name: 'ComplainProduct', comp: ComplainProduct },
        { name: 'MyCategory', comp: MyCategory },
        { name: 'MyStuffcategory', comp: MyStuffcategory },
        { name: 'EditCategory', comp: EditCategory },
        { name: 'AddNewCategory', comp: AddNewCategory },
        { name: 'CreateQrCode', comp: CreateQrCode },
        { name: 'Url', comp: Url },
        { name: 'TextPage', comp: TextPage },
        { name: 'Contact', comp: Contact },
        { name: 'Email', comp: Email },
        { name: 'Sms', comp: Sms },
        { name: 'Geo', comp: Geo },
        { name: 'Calendar', comp: Calendar },
        { name: 'SmartApp', comp: SmartApp },
        { name: 'Wifi', comp: Wifi },
        { name: 'Phone', comp: Phone },
        { name: 'MyQr', comp: MyQr },
        { name: 'MyQRCode', comp: MyQRCode },
        { name: 'MyWallet', comp: MyWallet },
        { name: 'MainCategory', comp: MainCategory },
        { name: 'SubCategory', comp: SubCategory },
        { name: 'MyReminders', comp: MyReminders },
        { name: 'AddMyReminders', comp: AddMyReminders },
        { name: 'EditReminders', comp: EditReminders },
        { name: 'DataSecurity', comp: DataSecurity },
        { name: 'Profile', comp: Profile },
        { name: 'EditProfile', comp: EditProfile },
        { name: 'Settings', comp: Settings },
        { name: 'ChangePassword', comp: ChangePassword },
        { name: 'AddPaymentMethod', comp: AddPaymentMethod },
        { name: 'PaymentMethod', comp: PaymentMethod },
        { name: 'Aboutus', comp: Aboutus },
        { name: 'ContactandHelp', comp: ContactandHelp },
        { name: 'ScanHistory', comp: ScanHistory },
        { name: 'OfflineScanHistory', comp: OfflineScanHistory },
        { name: 'SaveQrCode', comp: SaveQrCode },
        { name: 'SaveProduct', comp: SaveProduct },
        { name: 'AddNew', comp: AddNew },
        { name: 'MyStuff1', comp: MyStuff1 },
        { name: 'Notification', comp: Notification },
        { name: 'Chat', comp: Chat },
        { name: 'Message', comp: Message },
        { name: 'Mystuff_Detail', comp: Mystuff_Detail },
        { name: 'QrCode_Detail', comp: QrCode_Detail },
        { name: 'ScanDetail', comp: ScanDetail },
        { name: 'AddCard', comp: AddCard },
        { name: 'MyWishList', comp: MyWishList },
        { name: 'RelatedProduct', comp: RelatedProduct },
        { name: 'PersonalScan_Details', comp: PersonalScan_Details },
        { name: 'UpgradetoPremium', comp: UpgradetoPremium },
        { name: 'Scanner1', comp: Scanner1 },
        { name: 'Scanner2', comp: Scanner2 },

    ];
    return (

        <Stack.Navigator
            initialRouteName={
                openFirstPage === "touchtoscan" ?
                    "ScanScreen"
                    : openFirstPage === "myhome" ?
                        "MyStuff"
                        : openFirstPage === "camera" ?
                            "QRCodeScannerScreen"
                            : <></>
            }
            screenOptions={{
                headerStyle: {
                    backgroundColor: Color.white,
                    ...Shadow,

                },
                headerTitleStyle: {
                    fontWeight: '600',
                },
            }}
        >
            {screens.map((screen, index) => {
                return (
                    <Stack.Screen
                        key={index}
                        name={`${screen.name}`}
                        component={screen.comp}
                        options={{
                            title: '',
                            headerLeft: () => (
                                <NavigationDrawerStructure navigationProps={navigation} />
                            ),
                            headerRight: () => (
                                <View style={{ flexDirection: 'row', marginRight: 10 }}>
                                    <TouchableOpacity
                                        style={{ paddingHorizontal: 13, marginTop: 5 }}
                                        onPress={() => {
                                            navigation.push('MyStuff');
                                        }}>
                                        <Image
                                            source={require('../assets/Images/Sttlogo.png')}
                                            style={styles.logoimg}
                                        />
                                    </TouchableOpacity>
                                </View>
                            ),
                        }}
                    >
                    </Stack.Screen>
                );
            })}
        </Stack.Navigator>
    )
}

export default Alldrawerscreen;
