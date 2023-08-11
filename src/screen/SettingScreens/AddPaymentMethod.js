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
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Checkbox } from 'react-native-paper';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';

const AddPaymentMethod = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox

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
            <AntDesign name="arrowleft" size={21} color={Color.black} />
          </Ripple>
          <View>
            <Text style={styles.icontext}>Add Payment Method</Text>
          </View>
          <View style={styles.searchicons}>
            <TouchableOpacity></TouchableOpacity>
          </View>
        </View>
        <View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Name on card</Text>
            <TextInput placeholder="Enter Name" style={styles.Textbox} />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Card number</Text>
            <TextInput placeholder="Enter Card number" style={styles.Textbox} />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Expire Date</Text>
            <TextInput placeholder="Enter Expire Date" style={styles.Textbox} />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Cvv</Text>
            <TextInput placeholder="Enter Cvv" style={styles.Textbox} />
          </View>
          <View style={styles.checkboxcontainer}>
            {/* <CheckBox
              tintColors={{ true: Color.themeColor }}
              disabled={false}
              value={toggleCheckBox}
              onValueChange={newValue => setToggleCheckBox(newValue)}
            /> */}
            <Checkbox.Android
              status={toggleCheckBox ? 'checked' : 'unchecked'}
              onPress={() => setToggleCheckBox(!toggleCheckBox)}
              color={Color.pink}
            />
            <Text style={styles.labelInput}>Set as default payment method</Text>
          </View>
          <View style={styles.ColInput1}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Save Change'}
                color={Color.white}
                backgroundColor={Color.themeColor}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <Height height={50} />
      <MainTabScreen active='home' />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  checkboxcontainer: {
    width: '90%',
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 5,
  },
  textArea: {
    backgroundColor: 'white',
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    borderRadius: 4,
    marginHorizontal: 17,
    paddingHorizontal: 10,
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    elevation: 2,
    width: '90%',
  },
  ColInput: {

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
    color: Color.black,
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
    width: '30%',

    marginHorizontal: 7,
  },
  ColInput1: {
    alignItems: 'center',
  },
  bgModal: {
    alignItems: 'center',
    borderRadius: 18,
    padding: 0,
    marginBottom: 10,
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
    marginTop: 5,
    marginBottom: 0,
    marginHorizontal: 10,
    alignContent: 'center',
  },
  Textbox: {
    paddingHorizontal: 10,
    alignContent: 'center',
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,

    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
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

export default AddPaymentMethod;
