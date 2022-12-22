import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';

// styles
import MainStyle from '../Style/Styles';
import { LeftIconButton, TextButton } from '../components/Button';
// Constants
import { Color } from '../constants/Constants';

import { Button } from 'react-native-paper';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const ScanScreen = ({ navigation }) => {
  // useEffect(() => {
  //   navigation.addListener('beforeRemove', (e) => {
  //     e.preventDefault();
  //   });
  // }, [navigation]);
  const Scan = () => {
    navigation.navigate('QRCodeScannerScreen');
  };
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      {/* <View style={styles.registerbtn}>
        <View>
          <LeftIconButton
            title={'Register'}
            color={Color.white}
            backgroundColor={Color.themeColor}
            icon={'login'}
            onPress={Registration}
          />
        </View>
      </View> */}
      <View style={styles.container}>
        <View style={styles.mainContainer}>
          <View style={styles.alignCenter}>
            <Image
              source={require('../assets/Images/login1.png')}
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
              title={'Touch To Scan'}
              color={Color.white}
              backgroundColor={Color.themeColor}
              onPress={Scan}
              showLoader={false}
            />
          </View>
        </View>
      </View>
      <Height height={50} />
      <MainTabScreen active='home' />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  registerbtn: {
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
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
    resizeMode: 'cover',
    height: 300,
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

export default ScanScreen;
