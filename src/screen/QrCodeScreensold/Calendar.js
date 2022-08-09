import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Button,
} from 'react-native';
import moment from 'moment';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
import DatePicker from 'react-native-neat-date-picker';
import CheckBox from '@react-native-community/checkbox';
// import DatePicker from 'react-native-datepicker';

// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import {set} from 'react-native-reanimated';

const Calendar = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox

  // DatePicker
  const [DateObj, setDate] = React.useState(
    moment(new Date()).format('YYYY-MM-DD'),
  );
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const [showDatePicker, setShowDatePicker] = useState(false);

  const openDatePicker = () => {
    setShowDatePicker(true);
  };

  const onCancel = () => {
    setShowDatePicker(false);
  };

  const onConfirm = date => {
    setDate(moment(date).format('YYYY-MM-DD'));
    setShowDatePicker(false);
    console.log(date.getDate());
  };
  // End DatePicker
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
            <View style={styles.icontext}>
              <AntDesign name="calendar" size={21} color={Color.black} />
              <Text style={styles.text}> Calendar</Text>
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
            <Text style={styles.labelInput}>
              Enter below the Calendar contents
            </Text>
            <TextInput placeholder="Event Name" style={styles.Textbox} />

            <View>
              <View style={styles.Textbox1}>
                <Text style={styles.labelInput}>Start</Text>
                <TextInput editable={false} value={DateObj} />
                <Ripple
                  rippleColor={Color.gray}
                  rippleSize={200}
                  style={styles.ripple}
                  onPress={openDatePicker}>
                  <AntDesign name="calendar" size={18} color={Color.white} />
                </Ripple>
              </View>
              <DatePicker
                isVisible={showDatePicker}
                mode={'single'}
                onCancel={onCancel}
                format="YYYY-MM-DD"
                maximumDate={new Date()}
                minimumDate={new Date()}
                onConfirm={onConfirm}
              />
            </View>
            <View>
              <View style={styles.Textbox1}>
                <Text style={styles.labelInput}>End</Text>
                <TextInput editable={false} value={DateObj} />
                <Ripple
                  rippleColor={Color.gray}
                  rippleSize={200}
                  style={styles.ripple}
                  onPress={openDatePicker}>
                  <AntDesign name="calendar" size={18} color={Color.white} />
                </Ripple>
              </View>
              <DatePicker
                isVisible={showDatePicker}
                mode={'single'}
                onCancel={onCancel}
                format="YYYY-MM-DD"
                maximumDate={new Date()}
                minimumDate={new Date()}
                onConfirm={onConfirm}
              />
            </View>
            <TextInput placeholder="Location" style={styles.Textbox} />
            <View style={styles.checkboxcontainer}>
              <CheckBox
                disabled={false}
                value={toggleCheckBox}
                onValueChange={newValue => setToggleCheckBox(newValue)}
              />
              <Text style={styles.labelInput2}>All Day Event</Text>
            </View>
            <View style={styles.textAreaContainer}>
              <TextInput
                multiline={true}
                numberOfLines={4}
                style={styles.textArea}
                underlineColorAndroid="transparent"
                placeholder="Event Description"
              />
            </View>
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
  checkboxcontainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 17,
    marginVertical: 5,
  },
  ripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    backgroundColor: Color.themeColor,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textArea: {
    backgroundColor: 'white',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    borderRadius: 10,
    alignSelf: 'center',
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    color: Color.black,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    width: '95%',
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
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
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
    lineHeight: 18,
    marginLeft: 15,
    marginVertical: 4,
    alignContent: 'center',
  },
  labelInput2: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 26,
    marginLeft: 10,
  },
  Textbox: {
    alignSelf: 'center',
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
    width: '95%',
    color: Color.black,
  },
  Textbox1: {
    alignSelf: 'center',
    marginVertical: 5,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 0,
    paddingBottom: 0,
    width: '95%',
    color: Color.black,
  },
  ModalBody: {
    paddingVertical: 16,
  },
  QRCodeImage: {
    height: 160,
    width: 160,
  },
});

export default Calendar;
