import React, { useEffect } from 'react';
//import liraries
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import DrawerContent from './DrawerContent';

// Screens
import Welcome from '../screen/welcome/Welcome';
import SplashScreen from '../screen/SplashScreen';
import InAppRegistration from '../screen/InAppRegistration';
import Login from '../screen/Login/login';
import Logout from '../screen/Login/Logout';
import DeleteAccount from '../screen/Login/DeleteAccount';
import Registration from '../screen/Registration';
import Registration2 from '../screen/Registration2';
import Alldrawerscreen from './Navigation';
import notification from '../screen/Notification';
import { Dimensions } from 'react-native';
// navigation
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// create a component
const SideDrower = ({ route }) => {
  const ProductID = route.params?.ProductID
  const NotificationFire = route.params?.NotificationFire
  const drawerscreens = [
    { name: 'Alldrawerscreen', comp: Alldrawerscreen, params: { ProductID, NotificationFire } },
  ];
  return (
    <Drawer.Navigator
  backBehavior="history"
  drawerType="front"
  screenOptions={{
    headerShown: false,
    drawerStyle: {
      width: Dimensions.get('window').width / 1.55,
      // Remove zIndex or set to default, e.g., 0
    },
  }}
  drawerContent={props => <DrawerContent {...props} />}
>
  {drawerscreens.map((screen, index) => (
    <Drawer.Screen
      key={index}
      name={`${screen.name}`}
      component={screen.comp}
      options={{ headerShown: false }}
      initialParams={screen?.params}
    />
  ))}
</Drawer.Navigator>

  )
}

const StackNavigation = () => {
  let screens = [
    { name: 'notification', comp: notification },
    { name: 'SplashScreen', comp: SplashScreen },
    { name: 'Welcome', comp: Welcome },
    { name: 'InAppRegistration', comp: InAppRegistration },
    { name: 'Login', comp: Login },
    { name: 'LogOut', comp: Logout },
    { name: 'DeleteAccount', comp: DeleteAccount },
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
