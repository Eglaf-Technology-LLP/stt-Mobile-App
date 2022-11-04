import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Url = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView>
        <View style={styles.header}>
          <Ripple
            style={styles.backarrow}
            onPress={backButtonClick}>
            <AntDesign name="arrowleft" size={21} color="black" />
          </Ripple>

          <View>
            <View style={styles.icontextcontainer}>
              <Entypo name="link" size={21} color={Color.black} />
              <Text style={styles.text}>  Phone</Text>
            </View>
          </View>
          <View style={styles.searchicons}>
            <TouchableOpacity></TouchableOpacity>
          </View>
        </View>
        <View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>QR Code Name</Text>
            <TextInput
              placeholder="Enter QR Code Name"
              style={styles.Textbox}
            />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Enter web site address below</Text>
            <TextInput
              placeholder="Enter web site address below"
              style={styles.Textbox}
            />
          </View>
          <View style={styles.ColInput1}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Create QR Code'}
                color={Color.white}
                backgroundColor={Color.themeColor}
              />
            </View>
          </View>

          <View style={styles.bgModal}>
            <View style={styles.ModalBody}>
              <View style={styles.qrbackground}>
                <Image
                  source={require('../../assets/Images/QRcode.png')}
                  style={styles.QRCodeImage}
                />
              </View>
            </View>
            <View style={styles.btnrow}>
              <View style={styles.buttonContainer3}>
                <LeftIconButton
                  showLoader={false}
                  title={'Download'}
                  icon={'download'}
                  color={Color.white}
                  backgroundColor={Color.themepink}
                />
              </View>
              <View style={styles.buttonContainer3}>
                <LeftIconButton
                  showLoader={false}
                  title={'Share'}
                  icon={'sharealt'}
                  color={Color.white}
                  backgroundColor={Color.greybtn}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  icontextcontainer: {
    justifyContent: 'center',
    flexDirection: 'row',
  },
  text: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },
  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingVertical: 10,
    paddingRight: 15,
  },
  backarrow: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    paddingLeft: 10,
    paddingRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  icontext: {
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
  },
  qrbackground: {
    backgroundColor: Color.white,
    height: 170,
    width: 170,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    elevation: 1,
  },
  btnrow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  buttonContainer3: {

    marginHorizontal: 7,
  },
  ColInput1: {
    alignItems: 'center',
  },
  bgModal: {
    alignItems: 'center',
    borderRadius: 18,
    marginBottom: 10,
    padding: 0,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '80%',
  },
  textallow: {
    color: Color.black,
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
    marginLeft: 0,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
    marginLeft: 15,
    marginVertical: 4,
    alignContent: 'center',
  },
  Textbox: {
    // marginTop: 0,
    // marginBottom: 6,
    // marginHorizontal: 10,
    // alignContent: 'center',
    // backgroundColor: 'white',
    // alignSelf: 'center',
    // borderRadius: 10,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    // paddingHorizontal: 20,
    // fontSize: 16,
    // fontWeight: '600',
    // paddingTop: 10,
    // paddingBottom: 10,
    marginVertical: 5,
    backgroundColor:Color.white,
    borderRadius: 10,
  ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight:20,
    paddingVertical:Platform.OS === 'android' ? 10 : 15,
    fontFamily: 'Poppins-Medium',
    width: '95%',
  },

  ModalBody: {
    paddingVertical: 16,
  },
  QRCodeImage: {
    height: 160,
    width: 160,
  },
});

export default Url;
