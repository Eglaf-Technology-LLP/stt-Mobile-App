import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  KeyboardAvoidingView,
  TouchableHighlight,
  TouchableOpacity,
  ImageBackground,
  FlatList,
  ActivityIndicator,
  StatusBar,
  SafeAreaView,
  Platform,
  ToastAndroid,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { useSelector } from 'react-redux';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color } from '../constants/Constants';
// components
import { RightIconButton } from '../components/Button';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { TextInput } from 'react-native-paper';
import { TextInputMask } from 'react-native-masked-text';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MainStyle from '../Style/Styles';
import { addPackages } from '../app/Api/PackagesApi/api';
import Toast from 'react-native-root-toast';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { STRIPE_PUBLISHABLE_KEY, Secret_key } from '../../config'

// create a component
// const CURRENCY = 'GBP';
let CARD_TOKEN = null;
// const Secret_key =
//   'sk_test_51IShBwLf1y5vb1vR16wb8G9yN66a2D3RDYqBPetMO8kDXJccEydCJCelthoNfbJjL71Nj4aanfCji0aepdHjaAcG00KHQTBOPo';
// const STRIPE_PUBLISHABLE_KEY =
//   'pk_test_51IShBwLf1y5vb1vRLvlv8BUSoZxwRVHoKAuqwniF84FjjMrYfqSYS8UB5x3rta3EzhDLikLK7swfa1xkITBT4HyH000cfKHoWP';

function getCreditCardToken(creditCardData) {
  // alert()
  const card = {
    'card[number]': creditCardData.number.replace(/ /g, ''),
    'card[exp_month]': creditCardData.expiry.split('/')[0],
    'card[exp_year]': creditCardData.expiry.split('/')[1],
    'card[cvc]': creditCardData.cvc,
  };
  return fetch('https://api.stripe.com/v1/tokens', {
    headers: {
      // Use the correct MIME type for your server
      Accept: 'application/json',
      // Use the correct Content Type to send data to Stripe
      'Content-Type': 'application/x-www-form-urlencoded',
      // Use the Stripe publishable key as Bearer
      Authorization: `Bearer ${STRIPE_PUBLISHABLE_KEY}`,
    },
    // Use a proper HTTP method
    method: 'post',
    // Format the credit card data to a string of key-value pairs
    // divided by &
    body: Object.keys(card)
      .map(key => key + '=' + card[key])
      .join('&'),
  })
    .then(response => response.json())
    .catch(error => {
      isLoading(false);
      console.log(error);
    });
}
function subscribeUser(creditCardToken) {
  return new Promise((resolve) => {
    console.log('Credit card token\n', creditCardToken)
    CARD_TOKEN = creditCardToken.id
    setTimeout(() => {
      resolve({ status: true })
    }, 1000)
  })
};
const Card = ({ route }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [token, setToken] = useState('');
  const [number, setNumber] = React.useState('');
  const [holder, setHolder] = React.useState('');
  const [expiry, setExpiry] = React.useState('');
  const [cvv, setCvv] = React.useState('');
  console.log('item=====->', route.params);
  const { packageID, Ismonthly, selectedcurrencyitem, autorenewal } = route.params;


  console.log('packageID->', packageID);
  console.log('Ismonthly->', Ismonthly);
  console.log('Ismonthly->', selectedcurrencyitem);
  const [loading, isLoading] = React.useState(false);
  const navigation = useNavigation();

  const [permissions, setPermissions] = useState({});
  const [OrderID, setOrderID] = useState('');

  const [visibleSnackbar, setvisibleSnackbar] = React.useState(false);

  const onToggleSnackBar = () => setvisibleSnackbar(!visible);

  const onDismissSnackBar = () => {
    setvisibleSnackbar(false);
    // navigation.navigate('FaildOrder')
    navigation.navigate('SuccessOrder', {
      ID: OrderID,
    });
    // navigation.navigate('OrderDetail', {
    //   ID: OrderID
    // })
  };

  const onSubmit = async () => {
    if (!number || !expiry || !cvv) {
      alert('Invalid Credit Card');
      return false;
    }
    isLoading(true);
    let creditCardToken;
    try {
      const CardInput = {
        number: number,
        expiry: expiry,
        cvc: cvv,
      };
      creditCardToken = await getCreditCardToken(CardInput);

      if (creditCardToken.error) {
        alert('invalid information')
        isLoading(false)
        return
      }
      AddPackage();
      // const { error } = await subscribeUser(creditCardToken)
      // console.log('error 141====?', error);
      // if (error) {
      //   isLoading(false)
      //   alert(error)
      // }
      // else {
      //   AddPackage();
      // }
    } catch (e) {
      isLoading(false);
      console.log('e', e);
      return;
    }
  };

  // const charges = async () => {

  //   try {

  //     console.log('RG Card:', CARD_TOKEN);

  //     const card = {
  //       // amount: parseInt(totalPrice) * 100,
  //       amount: 10000,
  //       currency: 'GBP',
  //       source: CARD_TOKEN,
  //       description: 'Test Data'
  //     }
  //     console.log("card Model-> ", card)

  //     return fetch('https://api.stripe.com/v1/charges', {
  //       headers: {
  //         // Use the correct MIME type for your server
  //         Accept: 'application/json',
  //         // Use the correct Content Type to send data to Stripe
  //         'Content-Type': 'application/x-www-form-urlencoded',
  //         // Use the Stripe publishable key as Bearer
  //         Authorization: `Bearer ${Secret_key}`
  //       },
  //       // Use a proper HTTP method
  //       method: 'post',
  //       // Format the credit card data to a string of key-value pairs
  //       // divided by &
  //       body: Object.keys(card)
  //         .map(key => key + '=' + card[key])
  //         .join('&')
  //     }).then(response => response.json())

  //   } catch (error) {

  //   }
  // }

  const AddPackage = () => {
    console.log('call AddPackage');
    if (packageID !== null && packageID !== undefined && packageID !== '' && selectedcurrencyitem !== undefined && selectedcurrencyitem !== "" && selectedcurrencyitem !== null) {
      let PackageData = {
        systemPackageId: packageID,
        userCompanyID: user?.id,
        startDate: new Date(),
        endDate: new Date(),
        stripeSubscriptionId: 'sttapp',
        //price: "0",
        // monthCount: MonthCount,
        paymentStatus: 'paid',
        IsMonthly: Ismonthly,
        type: 'card',
        cardnumber: number.replace(/ /g, ''),
        cardexp_month: expiry.replace(/ /g, '')?.split('/')[0],
        cardexp_year: expiry.replace(/ /g, '')?.split('/')[1],
        cardcvc: cvv,
        SystemPackagePriceId: selectedcurrencyitem.value,
        Isautorenewal: autorenewal,
        IsWeb: false
      };
      // console.log('AddPackageModal==>,', PackageData);
      // console.log('auth0Tokeninfo?.accessToken==>,', auth0Tokeninfo?.accessToken);
      addPackages(PackageData, user?.id, auth0Tokeninfo?.accessToken)
        .then(responce => {
          console.log('PackageAddd====>', responce?.data);
          if (responce?.data?.responseType == 'Success') {
            isLoading(false);
            'ios' === Platform.OS
              ? Toast.show('Package upgrate successfull', Toast.LONG)
              : ToastAndroid.show(
                'Package upgrate successfull',
                ToastAndroid.LONG,
              );

            navigation.goBack();
          } else {
            isLoading(false);
            'ios' === Platform.OS
              ? Toast.show('Package upgrate not successfull', Toast.LONG)
              : ToastAndroid.show(
                'Package upgrate not successfull',
                ToastAndroid.LONG,
              );
          }
        })
        .catch(err => {
          'ios' === Platform.OS
            ? Toast.show(err, Toast.LONG)
            : ToastAndroid.show(err, ToastAndroid.LONG);
          isLoading(false);
          console.log('PackageListError', err);
        });
    } else {
      isLoading(false);
    }
  };

  const backNaviagte = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{ paddingBottom: getBottomSpace() }}>
        <ScrollView
          contentContainerStyle={{
            justifyContent: 'space-between',
          }}>
          <View style={styles.container}>
            <View style={styles.header}>
              <Ripple
                onPress={() => {
                  backNaviagte();
                }}
                style={styles.backarrow}>
                <AntDesign name="arrowleft" size={21} color={Color.black} />
              </Ripple>

              <View style={styles.searchicons}>
                <TouchableOpacity></TouchableOpacity>
              </View>
            </View>
            <View style={styles.maincontainer}>
              <View style={styles.addmaincontainer}>
                <Text style={styles.headertext}>Card Details</Text>
                {/* <Image
                // source={require('../assets/Images/icon-256x256.png')}
                source={require('../assets/Images/stripe-logo-blue.webp')}
                style={styles.ImgStyle}
              /> */}
                <View style={styles.textinputcontainer}>
                  <TextInput
                    mode="flat"
                    label="CREDIT CARD NUMBER"
                    value={number}
                    onChangeText={number => setNumber(number)}
                    style={styles.textbox}
                    underlineColor={Color.black}
                    render={props => (
                      <TextInputMask {...props} type={'credit-card'} />
                    )}
                    maxLength={19}
                    activeUnderlineColor={Color.themeColor}
                  />
                </View>
                <View style={styles.textinputcontainer}>
                  <TextInput
                    mode="flat"
                    label="CARD HOLDER NAME"
                    value={holder}
                    onChangeText={holder => setHolder(holder)}
                    style={styles.textbox}
                    underlineColor={Color.black}
                    activeUnderlineColor={Color.themeColor}
                  />
                </View>
                <View style={styles.suncontainer}>
                  <View style={styles.textinputcontainer2}>
                    <TextInput
                      mode="flat"
                      label="EXPIRY"
                      value={expiry}
                      mask="00/00"
                      placeholder="MM/YY"
                      render={props => (
                        <TextInputMask
                          {...props}
                          type={'datetime'}
                          options={{
                            format: 'MM/YY',
                          }}
                        />
                      )}
                      maxLength={5}
                      onChangeText={expiry => setExpiry(expiry)}
                      style={styles.textbox}
                      underlineColor={Color.black}
                      activeUnderlineColor={Color.themeColor}
                    />
                  </View>
                  <View style={styles.textinputcontainer2}>
                    <TextInput
                      mode="flat"
                      label="CVV"
                      value={cvv}
                      mask="000"
                      placeholder="000"
                      maxLength={3}
                      keyboardType="number-pad"
                      onChangeText={cvv => setCvv(cvv)}
                      style={styles.textbox}
                      underlineColor={Color.black}
                      activeUnderlineColor={Color.themeColor}
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.buttonContainer}>
            {loading ? (
              <ActivityIndicator />
            ) : (
              <RightIconButton
                title={'Pay' + " ( " + selectedcurrencyitem?.label + " " + selectedcurrencyitem?.otherName + " " + selectedcurrencyitem?.priceValue + " " + ")"}
                color={'white'}
                backgroundColor={Color.themeColor}
                onPress={onSubmit}
              />
            )}
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ImgStyle: {
    width: '100%',
    height: 50,
    resizeMode: 'contain',
    borderRadius: 8,
  },
  textbox: {
    backgroundColor: 'transparent',
    fontFamily: 'Poppins-Regular',
  },
  suncontainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginVertical: 10,
    alignItems: 'center',
  },
  textinputcontainer: {
    marginVertical: 10,
  },
  textinputcontainer2: {
    width: '47%',
  },

  buttonContainer: {
    width: '100%',
    justifyContent: 'center',
    marginVertical: 20,
    alignItems: 'center',
    padding: 20,
  },
  radiobtn: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  maincontainer: {
    paddingHorizontal: 15,
  },
  addmaincontainer: {
    backgroundColor: ' rgba(0, 140, 140, 0.14)',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 20,
    paddingBottom: 40,
    paddingTop: 10,
    marginVertical: 20,
  },
  // header
  headertext: {
    fontSize: 18,
    color: Color.black,
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 10,
    lineHeight: 24,
    marginTop: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    paddingVertical: 10,
    paddingRight: 15,
  },

  // header
});

export default Card;
