//import liraries
import React, {Component, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {Divider, Badge} from 'react-native-paper';
import {Color, SIZES} from '../constants/Constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Popover, usePopover} from 'react-native-modal-popover';
import Ripple from 'react-native-material-ripple';
import {useNavigation} from '@react-navigation/native';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../components/Button';
import {Item} from 'react-native-paper/lib/typescript/components/List/List';
import CheckBox from '@react-native-community/checkbox';
import {Colors} from 'react-native/Libraries/NewAppScreen';

// create a component

export const Card = props => {
  const {item, value, onValueChange,backgroundColor} = props;
  return (
    <View style={styles.whitebg}>
      <View style={[styles.card, {backgroundColor: item.backgroundColor}]} >
        <View>
          <Text style={styles.cardnumber}>
            **** **** **** {item.last4number}
          </Text>
        </View>
        <View style={styles.cardrow}>
          <View>
            <Text style={styles.cardtitletext}>Card Holder Name</Text>
            <Text style={styles.cardtext}>{item.holderName}</Text>
          </View>
          <View>
            <Text style={styles.cardtitletext}>Expiry Date</Text>
            <Text style={styles.cardtext}>{item.expirydate}</Text>
          </View>
          <View>
            <Image source={item.bankicon} style={styles.bankicon} />
          </View>
        </View>
      </View>

      <View style={styles.checkboxcontainer}>
        <CheckBox
          tintColors={{true: Color.themeColor}}
          disabled={false}
          value={value}
          onValueChange={onValueChange}
        />
        <Text style={styles.labelInput}>Set as default payment method</Text>
      </View>
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  cardnumber: {
    fontSize: 22,
    marginHorizontal: 15,
    marginBottom: 30,
    color: Color.white,
  },
  cardtitletext: {
    fontSize: 13,
    marginHorizontal: 6,
    color: Color.white,
  },
  cardtext: {
    fontSize: 16,
    marginVertical: 7,
    marginHorizontal: 6,
    color: Color.white,
    fontFamily: 'Poppins-Medium',
  },
  bankicon: {
    height: 30,
    width: 40,
  },
  cardrow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#69645A',
    color: Color.white,
    paddingHorizontal: 10,
    borderRadius: 10,
    height: 200,
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  whitebg: {
    backgroundColor: Color.white,
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 10,
    marginVertical: 4,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  checkboxcontainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 5,
  },
});
