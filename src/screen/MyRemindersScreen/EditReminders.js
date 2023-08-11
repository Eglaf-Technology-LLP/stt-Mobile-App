import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  SearchBar,
  Dimensions,
  TextInput,
  Button,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { MyReminderItem } from '../../components/SavedProductItem';
import Fabbutton from '../../components/Fabbutton';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import moment from 'moment';
import { Badge } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
import CheckBox from '@react-native-community/checkbox';
// import DatePicker from 'react-native-neat-date-picker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
// Constants
import { Color, SIZES } from '../../constants/Constants';

const EditReminders = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }

  // DatePicker
  const [DateObj, setDate] = React.useState(
    moment(new Date()).format('DD-MM-YYYY'),
  );
  const [TimeObj, setTime] = React.useState(moment(new Date()).format('h:m'));

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isTimePickerVisible, setTimePickerVisibility] = useState(false);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const showTimePicker = () => {
    setTimePickerVisibility(true);
  };

  const hideTimePicker = () => {
    setTimePickerVisibility(false);
  };

  const handleConfirm = date => {
    console.log(date.getDate());
    // console.warn('A date has been picked: ', date);
    setDate(moment(date).format('YYYY-MM-DD'));
    hideDatePicker();
  };

  const handleTimeConfirm = Time => {
    setTime(moment(Time).format('H:m AM'));
    hideTimePicker();
  };

  // End DatePicker

  const [sbtn, setsbtn] = useState(true);
  const [mbtn, setmbtn] = useState(false);
  const [lbtn, setlbtn] = useState(false);
  const [xlbtn, setxlbtn] = useState(false);
  const [xxlbtn, setxxlbtn] = useState(false);
  const [xxlbtn2, setxxlbtn2] = useState(false);
  const sClick = () => {
    setsbtn(true);
    setmbtn(false);
    setlbtn(false);
    setxlbtn(false);
    setxxlbtn(false);
    setxxlbtn2(false);
  };
  const mClick = () => {
    setsbtn(false);
    setmbtn(true);
    setlbtn(false);
    setxlbtn(false);
    setxxlbtn(false);
    setxxlbtn2(false);
  };
  const lClick = () => {
    setsbtn(false);
    setmbtn(false);
    setlbtn(true);
    setxlbtn(false);
    setxxlbtn(false);
    setxxlbtn2(false);
  };
  const xlClick = () => {
    setsbtn(false);
    setmbtn(false);
    setlbtn(false);
    setxlbtn(true);
    setxxlbtn(false);
    setxxlbtn2(false);
  };
  const xxlClick = () => {
    setsbtn(false);
    setmbtn(false);
    setlbtn(false);
    setxlbtn(false);
    setxxlbtn(true);
    setxxlbtn2(false);
  };
  const xxlClick2 = () => {
    setsbtn(false);
    setmbtn(false);
    setlbtn(false);
    setxlbtn(false);
    setxxlbtn(false);
    setxxlbtn2(true);
  };

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView>
        <View>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color="black" />
            </Ripple>
            <View>
              <Text style={styles.icontext}>Edit Reminder</Text>
            </View>
            <View style={styles.searchicons}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View style={styles.container}>
            <View style={styles.flex}>
              <View style={styles.flex2}>
                <View style={styles.dealImagecontainer}>
                  <Image
                    source={require('../../assets/Images/Product/prod-3.png')}
                    style={styles.dealImage}
                  />
                </View>
                <Text style={styles.prodname}>T-shirt</Text>
              </View>

            </View>
            <View styles={styles.ColInput}>
              <Text style={styles.labelInput}>Reminder</Text>
              <TextInput editable={false} placeholder="Fabricon" placeholderTextColor={Color.black} style={styles.Textbox} />
            </View>
            <View styles={styles.ColInput}>
              <Text style={styles.labelInput}>Category</Text>

              <TextInput editable={false} placeholder="Wife/T-Shirt" placeholderTextColor={Color.black} style={styles.Textbox} />
            </View>
            {/* <View>
              <Text style={styles.labelInput}>Select Date</Text>
              <View style={styles.Textbox1}>
                <TextInput editable={false} value={DateObj} />
                <Ripple
                  rippleColor={Color.gray}
                  rippleSize={200}
                  style={styles.ripple}
                  onPress={openDatePicker}>
                  <AntDesign name="calendar" size={21} color={Color.black} />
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
            </View> */}
            <View>
              <Text style={styles.labelInput}>Select Date</Text>
              <View style={styles.Textbox1}>
                <TextInput editable={false} value={DateObj} />
                <Ripple
                  rippleColor={Color.gray}
                  rippleSize={200}
                  style={styles.ripple}
                  onPress={showDatePicker}>
                  <AntDesign name="calendar" size={18} color={Color.white} />
                </Ripple>
              </View>
              <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="date"
                locale="en_GB"
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
              />
            </View>
            <View>
              <Text style={styles.labelInput}>Select Time</Text>
              <View style={styles.Textbox1}>
                <TextInput editable={false} value={TimeObj} />
                <Ripple
                  rippleColor={Color.gray}
                  rippleSize={200}
                  style={styles.clockripple}
                  onPress={showTimePicker}>
                  <AntDesign name="clockcircleo" size={18} color={Color.white} />
                </Ripple>
              </View>
              <DateTimePickerModal
                isVisible={isTimePickerVisible}
                mode="time"
                onConfirm={handleTimeConfirm}
                onCancel={hideTimePicker}
              />
            </View>
            <View style={{ marginTop: 20, }}>
              <View style={styles.sizeboxes}>
                <View style={sbtn === true ? styles.ActiveBackground : ''}>
                  <TouchableOpacity
                    style={sbtn === false ? styles.roundBox : ''}
                    onPress={sClick}>
                    <Text style={[styles.sizeLabelText_active, sbtn === true ? styles.activetext : '']}>Daily</Text>
                  </TouchableOpacity>
                </View>
                <View style={mbtn === true ? styles.ActiveBackground : ''}>
                  <TouchableOpacity
                    style={mbtn === false ? styles.roundBox : ''}
                    onPress={mClick}>
                    <Text style={[styles.sizeLabelText_active, mbtn === true ? styles.activetext : '']}>Weekly</Text>
                  </TouchableOpacity>
                </View>
                <View style={lbtn === true ? styles.ActiveBackground : ''}>
                  <TouchableOpacity
                    style={lbtn === false ? styles.roundBox : ''}
                    onPress={lClick}>
                    <Text style={[styles.sizeLabelText_active, lbtn === true ? styles.activetext : '']}>Monthly</Text>
                  </TouchableOpacity>
                </View>
                <View style={xlbtn === true ? styles.ActiveBackground : ''}>
                  <TouchableOpacity
                    style={xlbtn === false ? styles.roundBox : ''}
                    onPress={xlClick}>
                    <Text style={[styles.sizeLabelText_active, xlbtn === true ? styles.activetext : '']}>Quarterly</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.sizeboxes}>
                <View style={xxlbtn === true ? styles.ActiveBackground : ''}>
                  <TouchableOpacity
                    style={xxlbtn === false ? styles.roundBox : ''}
                    onPress={xxlClick}>
                    <Text style={[styles.sizeLabelText_active, xxlbtn === true ? styles.activetext : '']}>Half Yearly</Text>
                  </TouchableOpacity>
                </View>
                <View style={xxlbtn2 === true ? styles.ActiveBackground : ''}>
                  <TouchableOpacity
                    style={xxlbtn2 === false ? styles.roundBox : ''}
                    onPress={xxlClick2}>
                    <Text style={[styles.sizeLabelText_active, xxlbtn2 === true ? styles.activetext : '']}>Yearly</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <View style={styles.btnrow}>
              <View style={styles.buttonContainer}>
                <LeftIconButton
                  showLoader={false}
                  title={'Save'}
                  color={Color.white}
                  backgroundColor={Color.themeColor}
                />
              </View>
              <View style={styles.buttonContainer}>
                <LeftIconButton
                  showLoader={false}
                  title={'Discard'}
                  color={Color.themeColor}
                  backgroundColor={Color.white}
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
  sizeLabelText_active: {
    color: Color.black,
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    lineHeight: 20,
  },
  activetext: {
    fontSize: 13,
    lineHeight: 20,
    color: Color.white,
    fontFamily: 'Poppins-Medium',
  },

  btnrow: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 5,
    justifyContent: 'center',
  },
  buttonContainer: {
    width: '25%',
    marginHorizontal: 7,
  },
  sizeboxes: {
    marginHorizontal: 8,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  roundBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: Color.white,
    marginRight: 10,
  },
  ActiveBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.themepink,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 50,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 2 : 2,
    elevation: Platform.OS === 'android' ? 3 : 3,
    marginRight: 10,
  },
  ripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    backgroundColor: Color.themeColor,
    flexDirection: 'row',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    backgroundColor: Color.themepink,
    flexDirection: 'row',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Textbox1: {
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 10,
    fontSize: 14,
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    fontFamily: 'Poppins-Medium',
    alignSelf: 'center',
    width: '95%',
    color: Color.black,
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
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 10,
    fontSize: 14,
    alignItems: "center",
    alignSelf: 'center',
    justifyContent: "space-between",
    flexDirection: "row",
    fontFamily: 'Poppins-Medium',

    width: '95%',
    color: Color.black,
  },
  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
  },
  prodname: {
    fontSize: 20,
    color: Color.black,
    fontFamily: 'Poppins-Medium',
    lineHeight: 28,
  },
  dealImagecontainer: {
    height: 130,
    width: 130,
    backgroundColor: 'white',
    borderRadius: 10,
    marginRight: 30,
    shadowColor: 'black',
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.13,
    shadowRadius: 1.62,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  flex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  flex2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dealImage: {
    height: 120,
    width: 120,
  },
  margin4: {
    margin: 10,
  },
  container: {
    marginHorizontal: 15,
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
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },
  searchicons: {
    marginHorizontal: 7,
  },
});

export default EditReminders;
