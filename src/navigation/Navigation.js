import React from 'react';
// navigation
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import DrawerContent from '../navigation/DrawerContent';
import MainTabScreen from '../navigation/MainTabScreen';
// screen
import SplashScreen from '../screen/SplashScreen';
import Product_Detail from '../screen/Product_Detail';
import Registration from '../screen/Registration';
import Registration2 from '../screen/Registration2';
import InAppRegistration from '../screen/InAppRegistration';
import ScanScreen from '../screen/ScanScreen';
import QRCodeScannerScreen from '../screen/QRCodeScannerScreen';
import Message from '../screen/Message';
import Login from '../screen/Login/login'
import Logout from '../screen/Login/Logout'
import MyCategory from '../screen/CategoryScreens/MyCategory';
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// Sidebar
export const SideDrower = ({ navigation }) => (
  <Drawer.Navigator
    screenOptions={{
      headerShown: false,
    }}
    drawerContent={props => <DrawerContent {...props} />}>
    <Drawer.Screen name="MainTabScreen" component={MainTabScreen} />
    {/* <Drawer.Screen name="MyCategory" component={MyCategory} /> */}
  </Drawer.Navigator>
);

// create a component
const Navigation = () => {
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="SplashScreen" component={SplashScreen} />
          <Stack.Screen name="Registration" component={Registration} />
          <Stack.Screen name="Registration2" component={Registration2} />
          <Stack.Screen name="InAppRegistration" component={InAppRegistration} />
          {/* <Stack.Screen name="MyCategory" component={MyCategory} /> */}
          {/* <Stack.Screen name="Message" component={Message} /> */}
          {/* <Stack.Screen
            name="QRCodeScannerScreen"
            component={QRCodeScannerScreen}
          /> */}
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="LogOut" component={Logout} />
          <Stack.Screen name="SideDrower" component={SideDrower} />
        </Stack.Navigator>

      </NavigationContainer>
    </>
  );
};

export default Navigation;
