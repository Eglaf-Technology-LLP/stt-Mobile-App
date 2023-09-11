import React, { Component, useEffect, useState } from 'react';
import { Image, SafeAreaView, StyleSheet, View, Dimensions, ActivityIndicator } from 'react-native';
import { Color } from '../constants/Constants';
import MainStyle from '../Style/Styles';
import * as Animatable from 'react-native-animatable';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { getCoustomerSetting } from '../app/Api/Setting/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useDispatch, useSelector } from 'react-redux';
const SplashScreen = () => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const navigation = useNavigation();
  const dispatch = useDispatch()
  const [showSlider, setShowSlider] = useState(false)
  // const mapDispatchToProps = (value) => {
  //   dispatch({ type: 'update_redux', payload: value });

  // };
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
  // useEffect(() => {
  //   // const unsubscribe = navigation.addListener('focus', () => {
  //   //   setTimeout(() => {
  //   //     console.log("user=", user)
  //   //     if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
  //   //       navigation.push("SideDrower")
  //   //     } else {
  //   //       navigation.push('Login')
  //   //     }
  //   //   }, 300);
  //   // });
  //   if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
  //     navigation.push("SideDrower")
  //   } else {
  //     navigation.push('Login')
  //   }
  // }, []);
  useEffect(() => {
    getdata();
   }, [])
  const getdata = async () => {
    let Splash = await AsyncStorage.getItem("SplashScreenShow");
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      navigation.push("SideDrower")
    }
    else if (Splash === "SplashFalse") {
      navigation.push('Login')
    }
    else {
      setTimeout(() => {
        console.log("user=", user)
        navigation.push('Welcome')
      }, 5000);
    }
  }
  // useEffect(() => {
  //   GetCoustomerSetting();
  //   const unsubscribe = navigation.addListener('focus', () => {
  //     GetCoustomerSetting();
  //   });
  //   return unsubscribe;
  // }, []);
  // const [RouteValue, setRouteValue] = useState("MyStuff");
  // console.log("UpdateResponseUrlGetMethod", RouteValue)
  // const GetCoustomerSetting = () => {
  //   if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
  //     console.log('user?.id=>', user?.id)
  //     getCoustomerSetting(user?.id, auth0Tokeninfo?.accessToken)
  //       .then((res) => {
  //         setRouteValue(res?.data?.openingAPPNextPage)
  //         // if (res?.data !== null && res?.data !== undefined && res?.data !== "") {
  //         //   if(res?.data?.openingAPPNextPage==="touch"){
  //         //     setRouteValue('ScanScreen')
  //         //   }
  //         //   else if(res?.data?.openingAPPNextPage==="camera"){
  //         //     setRouteValue("ScanScreen")
  //         //   }
  //         //   else if(res?.data?.openingAPPNextPage==="myhome"){
  //         //     setRouteValue("MyStuff")
  //         //   }
  //         //   }
  //       })
  //       .catch((error) => {
  //         console.log("UpdateResponseUrlGetMethodError=>", error?.data)
  //       })
  //   }
  // }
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
