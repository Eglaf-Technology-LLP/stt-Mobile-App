import React, { useState } from 'react';
import { StyleSheet, View, StatusBar, Text, Image, SafeAreaView } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
// styles
import MainStyle from '../Style/Styles';
import CameraModel from '../components/CameraModel';
import { Color } from '../constants/Constants';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Button } from 'react-native-paper';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import QRCodeScanner from 'react-native-qrcode-scanner';
const QRCodeScannerScreen = ({ navigation }) => {
  const [openCamera, SetopenCamera] = useState(true)
  const [isError, SetError] = useState(false)
  const backButtonClick = () => {
    //navigation.navigate('SideDrower');
    navigation.navigate('MyStuff');
  }

  const onSuccess = ({ data }) => {
    // "https://stt-temp.eagletechsolutions.uk/productdetails?mapId=62ea0c668162c79d6bc3e55c&render=details&maptarget=article"
    var regex = /[?&]([^=#]+)=([^&#]*)/g,
      params = {},
      match;
    while ((match = regex.exec(data))) {
      params[match[1]] = match[2]
      console.log(match[1], match[2])
    }
    const { mapId } = params
    console.log("mapId", mapId)
    let ProductID = mapId
    if (mapId !== null && mapId !== "" && mapId !== "") {
      navigation.navigate('Product_Detail', { ProductID })
    }
    else {
      navigation.navigate('SideDrower')
    }

    // console.log("call")
    // console.log("Data=" ,data)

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
          <QRCodeScanner
            onRead={onSuccess}
            // ref={(node) => { scanner = node }}
            // ref={(node) => { this.scanner = node }}
            cameraStyle={{ height: '100%', marginTop: 60 }}

            topContent={
              <View style={styles.HeaderContainer}>
                <Text style={styles.textBold}>Meal Ordering System </Text>
                <MaterialIcons name='qr-code-scanner' size={35} color='black' />
              </View>
            }
            showMarker
          />
          {/* <CameraModel
            isError={isError}
            setQrData={qrdata => setQrData(qrdata)}
            visible={openCamera}
            close={backButtonClick}
          /> */}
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
