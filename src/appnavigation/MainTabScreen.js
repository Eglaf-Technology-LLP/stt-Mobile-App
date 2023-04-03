
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
// Icon
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// Constants
import { Color } from '../constants/Constants';
import Pressable from 'react-native/Libraries/Components/Pressable/Pressable';
import { useSelector } from 'react-redux';
import { View, StyleSheet, Text, Platform } from 'react-native';
import { TouchableHighlight, Keyboard } from 'react-native';
import { Alert } from 'react-native';


// create a component
const MainTabScreen = props => {
  const navigation = useNavigation();
  const { active } = props;
  // const [tabselection, setTabselection] = useState(1);
  const { user, auth0Tokeninfo, openFirstPage } = useSelector(state => state.userReducer);
  // console.log("openFirstPage=>", openFirstPage)
  const [keyboardStatus, setKeyboardStatus] = useState(false);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardStatus(true);
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardStatus(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const activecolor = Color.pink;
  const inactiveColor = Color.gray;
  const underlayColor = 'rgba(243, 46, 99,0.2)';

  const firsttab = () => {
    navigation.push('MyStuff');
  }
  const secondtab = () => {
    navigation.push('MyWallet');
  }
  const thirdtab = () => {
    navigation.push('QRCodeScannerScreen');
  }

  return (
    <>
      {
        keyboardStatus === false ?
          <View
            style={styles.tabbarcontainer}
          >
            <TouchableHighlight
              activeOpacity={0.4}
              underlayColor={underlayColor}
              style={styles.tabbtn}
              onPress={() => firsttab()}>
              <Icon name="ios-home" color={active === 'home' ? activecolor : inactiveColor} size={26} />
            </TouchableHighlight>
            <TouchableHighlight
              underlayColor={underlayColor}
              onPress={() => { secondtab() }}
              style={styles.tabbtn}>
              <Icon name="ios-wallet" color={active === 'wallet' ? activecolor : inactiveColor} size={26} />
            </TouchableHighlight>
            <TouchableHighlight
              underlayColor={underlayColor}
              onPress={() => { thirdtab() }}
              style={styles.tabbtn}>
              <Icon name="camera" color={active === 'camera' ? activecolor : inactiveColor} size={26} />
            </TouchableHighlight>
          </View> : null
  }



    </>

  );
};
export default MainTabScreen;

const styles = StyleSheet.create({
  tabbtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  tabbarcontainer: {
    flexDirection: 'row',
    backgroundColor: Color.white,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: Platform.OS === 'ios' ? 60 : 50,
  }
})