//import liraries
import React, {useEffect} from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  View,
  Modal,
  Text,
  Pressable,
  Platform,
} from 'react-native';
import QRCodeScanner from 'react-native-qrcode-scanner';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Color} from '../constants/Constants';
import mainStyle from '../Style/Styles';
// create a component
const CameraModel = prors => {
  const {isError, visible, close, setQrData} = prors;

  const onSuccess = e => {
    setQrData(e.data);
  };
  return (
    <Modal animationType={'slide'} transparent={true} visible={visible}>
      <SafeAreaView style={mainStyle.safeAreaView}>
        <View style={styles.HeaderContainer}>
          <Pressable onPress={close}>
            <AntDesign name={'close'} size={23} color={Color.black} />
          </Pressable>
          <Image
            style={styles.LogoImage}
            source={require('../assets/Images/Sttlogo.png')}
          />
        </View>

        <View style={styles.qrContainer}>
          <QRCodeScanner
            onRead={onSuccess}
            cameraProps={{captureAudio: false}}
            // flashMode={RNCamera.Constants.FlashMode.torch}
            topContent={
              <Text style={styles.centerText}>
                Go to{' '}
                <Text style={styles.textBold}>wikipedia.org/wiki/QR_code</Text>{' '}
                on your computer and scan the QR code.
              </Text>
            }
            reactivate={true}
            reactivateTimeout={2000}
            containerStyle={{
              alignItems: 'center',
              justifyContent: 'center',
            }}
            cameraStyle={{
              width: '100%',
              height: '100%',
            }}
          />
        </View>

        {isError ? (
          <View style={styles.errorContainer}>
            <View style={styles.errorView}>
              <Text style={styles.errorText}>
                The qr code you have scanned does not exists
              </Text>
            </View>
          </View>
        ) : null}
      </SafeAreaView>
    </Modal>
  );
};

// define your styles
const styles = StyleSheet.create({
  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'center',
    paddingHorizontal:10,
    // width: '100%',
    height: 50,
  },
  logoContaner: {
    // paddingHorizontal: 30,
  },
  qrContainer: {
    padding: 5,
    flex: 1,
  },
  buttonText: {
    fontSize: 21,
    color: 'rgb(0,122,255)',
  },
  buttonTouchable: {
    padding: 16,
  },
  LogoImage: {
    resizeMode: 'contain',
    width: '10%',
  },
  errorContainer: {
    position: 'absolute',
    bottom: 20,
    padding: 10,
    width: '100%',
  },
  errorView: {
    padding: 10,
    justifyContent: 'center',
    backgroundColor: 'red',
    borderRadius: 5,
  },
  errorText: {
    fontWeight: Platform.OS == 'ios' ? '700' : 'bold',
    color: Color.white,
  },
});

//make this component available to the app
export default CameraModel;
