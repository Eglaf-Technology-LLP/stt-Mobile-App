import React, {useState} from 'react';
import {StyleSheet, View,StatusBar, Text, Image, SafeAreaView} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
// styles
import MainStyle from '../Style/Styles';
import CameraModel from '../components/CameraModel';
import {Color} from '../constants/Constants';

import {Button} from 'react-native-paper';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const QRCodeScannerScreen = ({navigation}) => {
  const [openCamera, SetopenCamera] = useState(true)
  const [isError, SetError] = useState(false)
  const backButtonClick = () => {
    //navigation.navigate('SideDrower');
    navigation.navigate('MyStuff');
  }

  const setQrData = (Id) => {
    debugger;
  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      {openCamera ? (
        <View
          style={{
            height: '100%',
            width: '100%',
            position: 'absolute',
            zIndex: 1000,
          }}>
          <CameraModel
            isError={isError}
            setQrData={qrdata => setQrData(qrdata)}
            visible={openCamera}
            close={backButtonClick}
          />
        </View>
      ) : (
        <></>
      )}
      {/* <StatusBar backgroundColor={Color.themeColor} /> */}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  signtitle: {
    color: '#01337C',
    fontSize: 23,
    textAlign: 'center',
    fontWeight: '400',
  },
  margin: {
    marginHorizontal: 15,
    marginVertical: 15,
  },

  maincontainer: {
    flex: 1,
    paddingBottom: 61,
    backgroundColor: '#FBFBFB',
  },
});

export default QRCodeScannerScreen;
