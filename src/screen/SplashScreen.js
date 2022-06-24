import React, { Component, useEffect } from 'react';
import { Image, SafeAreaView, StyleSheet, View, Dimensions } from 'react-native';
import { Color } from '../constants/Constants';
import MainStyle from '../Style/Styles';
import * as Animatable from 'react-native-animatable';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
  // componentDidMount() {
  //   setTimeout(() => {
  //     this.props.navigation.navigate('SideDrower');
  //   }, 1500);
  // }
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
        navigation.navigate('SideDrower')
      }, 3000);
    });
  });
  const navigation = useNavigation();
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
  );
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
