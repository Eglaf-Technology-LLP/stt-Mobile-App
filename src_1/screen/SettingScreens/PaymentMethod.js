import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  FlatList,
  SafeAreaView,
} from 'react-native';
// styles
import Fabbutton from '../../components/Fabbutton';
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import { Card } from '../../components/Card';
// iconsList
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import CheckBox from '@react-native-community/checkbox';
import { Colors } from 'react-native/Libraries/NewAppScreen';
const PaymentMethod = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [ProductData, setProductData] = useState([
    {
      id: '1',
      last4number: '1234',
      holderName: 'CIROMA  ADEKUNLE',
      expirydate: '12/24',
      bankicon: require('../../assets/Images/mastercard.png'),
      backgroundColor: Color.black,

    },
    {
      id: '2',
      last4number: '1234',
      holderName: 'CIROMA  ADEKUNLE',
      expirydate: '12/24',
      bankicon: require('../../assets/Images/mastercard.png'),
      backgroundColor: '#69645A',
    },

  ]);

  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView>
        <View style={styles.header}>
          <Ripple
            style={styles.backarrow}
            onPress={() => {
              navigation.navigate('CreateQrCode', {});
            }}>
            <AntDesign name="arrowleft" size={21} color={Color.black} />
          </Ripple>
          <View>
            <Text style={styles.icontext}>Payment Method</Text>
          </View>
          <View>
            <RoundIconButton
              onPress={() => {
                navigation.navigate('AddCard');
              }}
              icon={'credit-card-plus'}
              color={Color.themeblue}
            />
          </View>
        </View>

        <View style={styles.SimilarData}>
          <FlatList
            keyboardDismissMode={'on-drag'}

            data={ProductData}
            // set number of columns
            columnWrapperStyle={styles.row} // space them out evenly
            renderItem={({ item }) => (
              <Card
                item={item}

                value={toggleCheckBox}
                onValueChange={newValue => setToggleCheckBox(newValue)}
              />
            )}
            keyExtractor={({ item }, index) => index.toString()}
          />
        </View>

      </ScrollView>
      <Fabbutton />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({

  card: {
    backgroundColor: '#69645A',
    color: Color.white,
    padding: 30,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  whitebg: {
    backgroundColor: Color.white,
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 10,
  },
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
    marginHorizontal: 17,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    elevation: 2,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
    width: '90%',
  },

  ModalBody: {
    paddingVertical: 16,
  },
  QRCodeImage: {
    height: 160,
    width: 160,
  },
});

export default PaymentMethod;
