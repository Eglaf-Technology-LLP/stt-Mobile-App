
import React from 'react';
import { CommonActions } from "@react-navigation/native";;
// navigation
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import {
  MyHomeStackScreen,
  MyWalletStackScreen,
  CameraStackScreen,
} from '../navigation/StackNavigator';
// Icon
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// Constants
import { Color } from '../constants/Constants';
import Pressable from 'react-native/Libraries/Components/Pressable/Pressable';
import { useSelector } from 'react-redux';

const Tab = createMaterialBottomTabNavigator();

// create a component
export const MainTabScreen = ({ navigation }) => {
  const { user, auth0Tokeninfo, openFirstPage } = useSelector(state => state.userReducer);
  // console.log("openFirstPage=>", openFirstPage)
  return (
    <Tab.Navigator
      initialRouteName={
        openFirstPage === "touchtoscan" ?
          "MyHomes"
          :openFirstPage === "myhome" ?
          "MyHomes"
          : openFirstPage === "camera" ?
          "Cameras"
          : <></>
    }
      activeColor={Color.pink}
      inactiveColor={Color.gray}
      barStyle={{ backgroundColor: Color.white }}>
      <Tab.Screen
        name="MyHomes"
        component={MyHomeStackScreen}
        options={{
          tabBarLabel: '',
          tabBarIcon: ({ color }) => (
            <Icon name="ios-home" color={color} size={26} />
          ),
        }}
        listeners={({ navigation, route }) => ({
          blur: () => {
            navigation.dispatch(
              CommonActions.reset({
                index: 1,
                routes: [{
                  name:
                    openFirstPage === "touchtoscan" ?
                      "ScanScreen"
                      // : openFirstPage === "camera" ?
                      //   "QRCodeScannerScreen"
                        : openFirstPage === "myhome" ?
                          "MyStuff"
                          : <></>
                }],
              })
            );
          },
        })}
      />
      <Tab.Screen
        name="MyWalletallScreens"
        component={MyWalletStackScreen}
        options={{
          tabBarLabel: '',
          tabBarColor: 'red',
          tabBarIcon: ({ color }) => (
            <Icon name="ios-wallet" color={color} size={26} />
          ),
        }}
        listeners={({ navigation, route }) => ({
          blur: () => {
            navigation.dispatch(
              CommonActions.reset({
                index: 1,
                routes: [{ name: "MyWallet" }],
              })
            );
          },
        })}
      />
      <Tab.Screen
        name="Cameras"
        component={CameraStackScreen}
        options={{
          tabBarLabel: '',
          tabBarColor: 'red',
          tabBarIcon: ({ color }) => (
            <Icon name="camera" color={color} size={26} />
          ),
        }}
        listeners={({ navigation, route }) => ({
          blur: () => {
            navigation.dispatch(
              CommonActions.reset({
                index: 1,
                routes: [{ name: "QRCodeScannerScreen" }],
              })
            );
          },
        })}
      />
    </Tab.Navigator>
  );
};
export default MainTabScreen