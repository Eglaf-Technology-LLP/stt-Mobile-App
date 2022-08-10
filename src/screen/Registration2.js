import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  SafeAreaView,
  Dimensions,
} from 'react-native';


// styles
import MainStyle from '../Style/Styles';
// components
import { LeftIconButton, TextButton } from '../components/Button';
// Constants
import { Color } from '../constants/Constants';

import { useNavigation } from '@react-navigation/native';

const Registration2 = ({ route }) => {
  let navigation = useNavigation();
  const InAppRegistration = () => {
    navigation.navigate('InAppRegistration');
  };
  const Gotologin = () => {
    navigation.navigate('Login');
  }

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <View style={styles.container}>
        <View style={styles.mainContainer}>
          <View style={styles.alignCenter}>
            <Image
              source={require('../assets/Images/plane-img.png')}
              style={styles.mainimg}
            />
          </View>
          <Image
            source={require('../assets/Images/fullcircle.png')}
            style={styles.fullcircle}
          />

          <Image
            source={require('../assets/Images/half.png')}
            style={styles.half}
          />

          <Image
            source={require('../assets/Images/bigcircle.png')}
            style={styles.bigcircle}
          />
          <View style={styles.buttonContainer}>
            <LeftIconButton
              showLoader={false}
              title={'Sign In with Facebook'}
              color={Color.white}
              backgroundColor={'#3766C9'}
              icon={'facebook-square'}
            />
            <LeftIconButton
              showLoader={false}
              title={' Register with Instagram'}
              color={Color.black}
              backgroundColor={Color.white}
              icon={'instagram'}
            />
            <LeftIconButton
              showLoader={false}
              title={'In App Registration'}
              color={Color.white}
              backgroundColor={Color.themeColor}
              icon={'mobile1'}
              onPress={InAppRegistration}
            />
          </View>
          <Text
            style={styles.registerTextStyle}
            onPress={Gotologin}
          >
            Already Registered? Click here to login
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  half: {
    width: 10,
    resizeMode: 'contain',
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  bigcircle: {
    width: 50,
    resizeMode: 'contain',
    position: 'absolute',
    top: 50,
    left: 0,
  },
  fullcircle: {
    width: 100,
    resizeMode: 'contain',
    position: 'absolute',
    top: -50,
    left: 30,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '80%',
  },
  mainimg1: {
    height: 10,
    width: 10,
  },
  alignCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
  },
  mainimg: {
    resizeMode: 'contain',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    height: '100%',
  },
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: Dimensions.get('screen').height * 0.6,
  },
});

export default Registration2;
