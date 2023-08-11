//import liraries
import React, { Component, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Divider, Badge } from 'react-native-paper';
import { Color, SIZES } from '../constants/Constants';
import { Checkbox } from 'react-native-paper';

// create a component

export const Card = props => {
  const { item, value, onValueChange, backgroundColor } = props;
  return (
    <View style={styles.whitebg}>
      <View style={[styles.card, { backgroundColor: item.backgroundColor }]} >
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
        {/* <CheckBox
          tintColors={{true: Color.themeColor}}
          disabled={false}
          value={value}
          onValueChange={onValueChange}
        /> */}
        <Checkbox.Android
          status={value ? 'checked' : 'unchecked'}
          onPress={onValueChange}
          color={Color.pink}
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
