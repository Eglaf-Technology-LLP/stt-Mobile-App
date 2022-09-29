import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import { Avatar } from 'react-native-paper';
import { TouchableOpacity } from 'react-native-gesture-handler';
// Navigation
import { createStackNavigator } from '@react-navigation/stack';
// Icon
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// Screens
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
import { useSelector } from 'react-redux';
import { getCoustomerSetting } from '../app/Api/Setting/api';
// Constants
import { Color } from '../constants/Constants';
const MyHomeStack = createStackNavigator();
const MyWalletStack = createStackNavigator();
const CameraStack = createStackNavigator();
const ProductDetailStack = createStackNavigator();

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
export const MyHomeStackScreen = ({ navigation }) => {
  const { user, auth0Tokeninfo, openFirstPage } = useSelector(state => state.userReducer);
  console.log("openFirstPage", openFirstPage)
  React.useEffect(
     () => {
       navigation.addListener('beforeRemove', (e) => {
         e.preventDefault();
       })
     })
  return (
    <MyHomeStack.Navigator
      initialRouteName={
        openFirstPage === "touch" ?
          "ScanScreen"
          : openFirstPage === "camera" ?
            "QRCodeScannerScreen"
            : openFirstPage === "myhome" ?
              "MyStuff"
              : <></>
      }
      screenOptions={{
        headerStyle: {
          backgroundColor: Color.white,
          shadowColor: Color.black, // iOS
          elevation: 2, // Android

        },
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}>
      <MyHomeStack.Screen
        name="ScanScreen"
        component={ScanScreen}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="QRCodeScannerScreen"
        component={QRCodeScannerScreen}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="MyStuff"
        component={MyStuff}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Product_Detail"
        component={Product_Detail}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="ComplainProduct"
        component={ComplainProduct}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="MyCategory"
        component={MyCategory}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="MyStuffcategory"
        component={MyStuffcategory}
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
                  navigation.navigate('AddNew');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="EditCategory"
        component={EditCategory}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="AddNewCategory"
        component={AddNewCategory}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="CreateQrCode"
        component={CreateQrCode}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Url"
        component={Url}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="TextPage"
        component={TextPage}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Contact"
        component={Contact}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Email"
        component={Email}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Sms"
        component={Sms}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Geo"
        component={Geo}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Calendar"
        component={Calendar}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="SmartApp"
        component={SmartApp}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Wifi"
        component={Wifi}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Phone"
        component={Phone}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="MyQr"
        component={MyQr}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="MyQRCode"
        component={MyQRCode}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />

      <MyHomeStack.Screen
        name="MyReminders"
        component={MyReminders}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="AddMyReminders"
        component={AddMyReminders}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="EditReminders"
        component={EditReminders}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="DataSecurity"
        component={DataSecurity}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Profile"
        component={Profile}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="EditProfile"
        component={EditProfile}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Settings"
        component={Settings}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="ChangePassword"
        component={ChangePassword}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="AddPaymentMethod"
        component={AddPaymentMethod}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="PaymentMethod"
        component={PaymentMethod}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Aboutus"
        component={Aboutus}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="ContactandHelp"
        component={ContactandHelp}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="ScanHistory"
        component={ScanHistory}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="SaveQrCode"
        component={SaveQrCode}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="SaveProduct"
        component={SaveProduct}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="AddNew"
        component={AddNew}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />

      <MyHomeStack.Screen
        name="Notification"
        component={Notification}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="chat"
        component={Chat}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Message"
        component={Message}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="Mystuff_Detail"
        component={Mystuff_Detail}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="QrCode_Detail"
        component={QrCode_Detail}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="ScanDetail"
        component={ScanDetail}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="AddCard"
        component={AddCard}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="InAppRegistration"
        component={InAppRegistration}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <MyHomeStack.Screen
        name="MyWishList"
        component={MyWishList}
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
                  navigation.navigate('MyHome');
                }}>
                <Image
                  source={require('../assets/Images/Sttlogo.png')}
                  style={styles.logoimg}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
    </MyHomeStack.Navigator>
  );
};
export const MyWalletStackScreen = ({ navigation }) => (
  <MyWalletStack.Navigator
    screenOptions={{
      headerStyle: {
        shadowColor: Color.black, // iOS
        elevation: 2, // Android
      },
      headerTitleStyle: {
        fontWeight: '600',
      },
    }}>
    <MyWalletStack.Screen
      name="MyWallet"
      component={MyWallet}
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
                navigation.navigate('MyHome');
              }}>
              <Image
                source={require('../assets/Images/Sttlogo.png')}
                style={styles.logoimg}
              />
            </TouchableOpacity>
          </View>
        ),
      }}
    />
    <MyWalletStack.Screen
      name="MainCategory"
      component={MainCategory}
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
                navigation.navigate('MyHome');
              }}>
              <Image
                source={require('../assets/Images/Sttlogo.png')}
                style={styles.logoimg}
              />
            </TouchableOpacity>
          </View>
        ),
      }}
    />
    <MyWalletStack.Screen
      name="SubCategory"
      component={SubCategory}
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
                navigation.navigate('MyHome');
              }}>
              <Image
                source={require('../assets/Images/Sttlogo.png')}
                style={styles.logoimg}
              />
            </TouchableOpacity>
          </View>
        ),
      }}
    />
  </MyWalletStack.Navigator>
);

export const CameraStackScreen = ({ navigation }) => (
  <CameraStack.Navigator
    screenOptions={{
      headerStyle: {
        shadowColor: Color.black, // iOS
        elevation: 3, // Android
      },
      headerTitleStyle: {
        fontWeight: '600',
      },
    }}>
    <CameraStack.Screen
      name="QRCodeScannerScreen"
      component={QRCodeScannerScreen}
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
                navigation.navigate('MyHome');
              }}>
              <Image
                source={require('../assets/Images/Sttlogo.png')}
                style={styles.logoimg}
              />
            </TouchableOpacity>
          </View>
        ),
      }}
    />
  </CameraStack.Navigator>
);
