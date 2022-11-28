import React, { useState,useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../Style/Styles';
// components
import { LeftIconButton, TextButton } from '../components/Button';
// Constants
import { Color } from '../constants/Constants';

import { Button } from 'react-native-paper';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Registration = ({ navigation }) => {
  const Registration2 = () => {
    navigation.navigate('Registration2');
  };
  useEffect(() => {
    console.log("ShowSlider ", "Praveen Upadhayay")
    // console.log("user ", user)
    // console.log("accessToken", accessToken)
  
}, [])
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
              title={'Sign In with Google'}
              color={Color.white}
              backgroundColor={Color.orange}
              icon={'google'}
            />
            <LeftIconButton
              showLoader={false}
              title={'Sign In with Apple'}
              color={Color.white}
              backgroundColor={Color.black}
              icon={'apple1'}
            />
            <LeftIconButton
              showLoader={false}
              title={'View other sign in options'}
              color={Color.black}
              onPress={Registration2}
              backgroundColor={Color.white}
            />
          </View>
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

export default Registration;
