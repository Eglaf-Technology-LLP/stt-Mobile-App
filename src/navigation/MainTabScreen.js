
import React from 'react';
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

const Tab = createMaterialBottomTabNavigator();

// create a component
export const MainTabScreen = ({ navigation }) => (
  <Tab.Navigator
    initialRouteName="MyHomes"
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
        // navigation:navigation.navigate("MyHomes")
        // navigation: ({ navigation }) => ({
        //   tabBarOnPress: (scene, jumpToIndex) => {
        //     console.log('onPress:', scene.route);
        //     jumpToIndex(scene.index);
        //   },
        // }),
      }}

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
    />
  </Tab.Navigator>
);
export default MainTabScreen