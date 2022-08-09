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
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import CheckBox from '@react-native-community/checkbox';
import { Colors } from 'react-native/Libraries/NewAppScreen';

const ContactandHelp = ({ navigation }) => {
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
            <AntDesign name="arrowleft" size={21} color={Color.black} />
          </Ripple>
          <View>
            <Text style={styles.icontext}>Contact and Help</Text>
          </View>
          <View style={styles.searchicons}>
            <TouchableOpacity></TouchableOpacity>
          </View>
        </View>
        <View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              STT GmbH
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Stenten Berg STr 31
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              51702 Bergneustadt
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Germany
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Tel : +49 26311991984
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Fax : +49 2631199198
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Email : contact@QRcode-stt.com
            </Text>
          </View>
          <Text style={styles.titletext}>Send us instant message</Text>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Name</Text>
            <TextInput
              placeholder="Enter Name"
              style={styles.Textbox}
            />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Email</Text>
            <TextInput placeholder="Enter Email" style={styles.Textbox} />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Subject</Text>
            <TextInput placeholder="Enter Subject" style={styles.Textbox} />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Comment</Text>
            <View style={styles.textAreaContainer}>
              <TextInput
                multiline={true}
                numberOfLines={6}
                style={styles.textArea}
                underlineColorAndroid="transparent"
                placeholder="Enter Text Here..."
                placeholderTextColor="grey"
              />
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Attach Files</Text>
            <View style={styles.center}>
              <View style={styles.Textbox3}>

                <Text style={styles.labelInput}>Upload File</Text>
                <Ripple
                  rippleColor={Color.gray}
                  rippleSize={200}
                  rippleContainerBorderRadius={50}
                  style={styles.ripple}>
                  <AntDesign name="filetext1" size={19} color={Color.white} />
                </Ripple>
              </View>
            </View>
          </View>
          <View style={styles.ColInput1}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Send'}
                color={Color.white}
                backgroundColor={Color.themeColor}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <Text style={{ textAlign: 'center', marginVertical: 10, color: 'gray' }}>
        Copyright © 2021, STT.com, Inc.
      </Text>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  titletext: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    marginLeft: 15,
  },
  Textbox3: {

    paddingHorizontal: 10,
    alignSelf: 'center',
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
    paddingTop: 7,
    paddingBottom: 7,
    width: '95%',
    color: Color.black,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '30%',
  },
  ColInput1: {
    alignItems: 'flex-end',
  },
  textArea: {
    backgroundColor: 'white',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    borderRadius: 10,
    alignSelf: 'center',
    paddingHorizontal: 10,
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    width: '95%',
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
    paddingHorizontal: 10,
    alignSelf: 'center',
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
    paddingTop: 7,
    paddingBottom: 7,
    width: '95%',
    color: Color.black,
  },

  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
  },
  text: {
    fontSize: 15,
    color: Color.black,
    lineHeight: 22,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: Color.black,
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
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },
});

export default ContactandHelp;
