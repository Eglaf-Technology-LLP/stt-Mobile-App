import React, { Component, useEffect, useState } from 'react';
import { Image, SafeAreaView, StyleSheet, View, Dimensions, ActivityIndicator } from 'react-native';
import { Color } from '../constants/Constants';
import MainStyle from '../Style/Styles';
import * as Animatable from 'react-native-animatable';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

import { useDispatch, useSelector } from 'react-redux';
const SplashScreen = () => {
  const { isSurvey, user } = useSelector(state => state.userReducer)
  const navigation = useNavigation();
  const dispatch = useDispatch()
  const [showSlider, setShowSlider] = useState(false)
  const mapDispatchToProps = (value) => {
    dispatch({ type: 'update_redux', payload: value });
  };
  const zoomOut = {
    0: {
      opacity: 0.5,
      scale: 0,
    },

    1: {
      opacity: 1,
      scale: 1,
    },
  };
  useEffect(() => {

    const unsubscribe = navigation.addListener('focus', () => {
      setTimeout(() => {
        console.log("user=", user)
        if (user) {
          navigation.navigate('SideDrower')
        } else {
          navigation.navigate('Login')
        }


      }, 2000);
    });
  }, []);

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <View style={styles.container}>
        <View style={styles.mainContainer}>
          <Animatable.View animation={zoomOut} duration={3000}>
            <Image
              source={require('../assets/Images/Sttlogo.png')}
              style={styles.logoimg}
            />
          </Animatable.View>

        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: Dimensions.get('screen').height * 0.6,
  },
  logoimg: {
    height: 130,
    width: 170,
    resizeMode: 'contain',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    height: '100%',
  },
});
export default SplashScreen;
