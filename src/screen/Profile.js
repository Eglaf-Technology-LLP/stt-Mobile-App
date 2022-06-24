/* eslint-disable react-native/no-inline-styles */
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import moment from 'moment';

import {ScrollView} from 'react-native-gesture-handler';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import {SIZES, Color} from '../constants/Constants';
// icon
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ripple from 'react-native-material-ripple';
import {Dropdown} from 'react-native-element-dropdown';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
// components
import {
  LeftIconButton,
  RoundButton,
  RoundIconButton,
} from '../components/Button';

import {Provider} from 'react-native-paper';

const Profile = ({route, navigation}) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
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
            <Text style={styles.icontext}>Profile </Text>
          </View>
          <View>
            <RoundIconButton 
            icon={'account-edit'} 
            color={Color.themeColor} 
            onPress={() => {
                navigation.navigate('EditProfile', {});
              }}
            />
          </View>
        </View>
        <View>
          <View style={styles.ColInput1}>
            <View style={styles.Textbox1}>
              <Image
                source={require('../assets/Images/profile-2.jpg')}
                style={styles.mainimg}
              />
            </View>
            <Text style={styles.labelInput1}>Martha Ebni</Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Email</Text>

            <View style={styles.Textbox}>
              <Text>martha@gmail.com</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Password</Text>

            <View style={styles.Textbox}>
              <Text>ZhfpoH OIHJP</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Phone number</Text>

            <View style={styles.Textbox}>
              <Text>+49 151 8619 954</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Gender</Text>

            <View style={styles.Textbox}>
              <Text>Female</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Birthday</Text>

            <View style={styles.Textbox}>
              <Text>15.25.1985</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  labelInput1: {
    color: Color.black,
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    marginLeft:20,
  },
  ColInput1: {
    alignItems: 'center',
    marginBottom:8,
    flexDirection:'row',
    justifyContent:'center'
  },
  Textbox1: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    marginBottom: 10,
    height: 140,
    width: 140,
    borderRadius: 100,
  },
  mainimg: {
    height: 130,
    width: 130,
    borderRadius: 100,
  },
  btnrow: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'center',
  },
  buttonContainer: {
    width: '25%',
    marginHorizontal: 7,
  },
  ripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    backgroundColor: Color.themeColor,
    elevation: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    marginTop: 5,
    marginBottom: 0,
    marginHorizontal: 15,
    alignContent: 'center',
    width: '25%',
  },
  Textbox: {
    marginHorizontal: 17,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    elevation: 2,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 15,
    paddingBottom: 15,
    width: '55%',
    color: Color.black,
  },
  ColInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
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
});
export default Profile;
