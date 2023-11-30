import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  ScrollView,
  ToastAndroid,
  Pressable,
  Linking,
  Alert,
  Platform,
} from 'react-native';
import { Checkbox } from 'react-native-paper';
import Toast from 'react-native-root-toast';
// styles
// Constants
import { Color, mobileView, Shadow, SIZES } from '../constants/Constants';
// iconsList
import Loader from '../components/Loader';
import { useSelector } from 'react-redux';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import BottomSheet from 'reanimated-bottom-sheet';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { LeftIconButton, TextButton } from '../components/Button';
import Ripple from 'react-native-material-ripple';
import { Modal } from 'react-native-paper';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  getAllPackages,
  addPackages,
  getUserPackages,
  userPackagescancel,
  getAllPackageListWithActivePackage,
  GetWebViewurl
} from '../app/Api/PackagesApi/api';
import { Switch } from 'react-native-paper';
import UserWebView from '../components/webview';
import {
  PlatformPayButton,
  isPlatformPaySupported,
  PlatformPay,
  confirmPlatformPayPayment,
  createPlatformPayPaymentMethod,
  usePlatformPay
} from '@stripe/stripe-react-native';


const Membership = () => {
  const navigation = useNavigation();
  const window = Dimensions.get('window');
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // console.log("kjxkjgxlcvb=>", auth0Tokeninfo);
  const sheetRef = React.useRef(null);
  const [viewLoading, setViewLoading] = useState(false);
  const [packageListData, setpackageListData] = useState([]);
  const [packageData, setpackageData] = useState(null);
  const [renderItemdata, setrenderItemdata] = useState({});

  const [selection, setselection] = useState(1);
  const [Price, setPrice] = useState(0);
  const [endDate, setendDate] = useState(
    new Date().setMonth(new Date().getMonth() + 1),
  );
  const [MonthCount, setMonthCount] = useState(1);
  //box Color
  const firstboxColor = '#0573be';
  const secondboxColor = '#15ae57';
  const thirdboxColor = '#000000';
  const [selectionismonthly, setSelectionismonthly] = useState(true);
  const [selectionisYearly, setSelectionisYearly] = useState(false);

  const [Cancelvisible, setCancelvisible] = useState(false);
  const [PackageDetailViewLoading, setPackageDetailViewLoading] =
    useState(false);
  const [CencelViewLoading, setCencelViewLoading] = useState(false);

  const useRefSelectpackage = useRef(null);
  const [SelectpackageCurrency, setSelectpcakageCurrency] = useState([]);
  const [autorenewal, setautorenewal] = useState(true);
  const [supportedURL, setsupportedURL] = React.useState('');
  const [CoustoPacasge, setCoustoPacasge] = useState([
    {
      packageName: 'Customised Mobile',
      isAdsAllow: false,
      articalSavingCount: 'Tier based',
      dataStorageCount: 'Tier based',
      dynamicQrCodeCount: -1,
      isDisabled: true,
      updatedDate: new Date(),
      Speaktous: 'Speak to us'
    },
    {
      packageName: 'Free Mobile',
      isAdsAllow: true,
      articalSavingCount: '100',
      dataStorageCount: 250000000,
      dynamicQrCodeCount: -1,
      isDisabled: true,
      updatedDate: "1900-07-03T09:45:27.649Z"
    }
  ])
  const [isApplePaySupported, setIsApplePaySupported] = useState(false);

  useEffect(() => {
    (async function () {
      setIsApplePaySupported(await isPlatformPaySupported());
      console.log("isPlatformPaySupported==>", isApplePaySupported)
    })();
  }, [isPlatformPaySupported]);

  const pay = async (clientSecret) => {
    // const clientSecret = await fetchPaymentIntentClientSecret()
    console.log('clientSecret===>', clientSecret)
    if (clientSecret) {
      const { error } = await confirmPlatformPayPayment(
        clientSecret,
        Platform.OS === 'ios' ?
          {
            applePay: {
              cartItems: [
                {
                  label: 'Total',
                  amount: '1000',
                  paymentType: PlatformPay.PaymentType.Immediate,
                },
              ],
              merchantCountryCode: 'UK',
              currencyCode: 'GBP',
              requiredShippingAddressFields: [
                PlatformPay.ContactField.PostalAddress,
              ],
              requiredBillingContactFields: [PlatformPay.ContactField.PhoneNumber],
              // request: {
              //   type: PlatformPay.PaymentRequestType.Recurring,
              //   description: 'String describing my payment',
              //   managementUrl:
              //     'https://3858-2402-a00-404-2f26-5c7b-e00e-55bc-9f80.ngrok-free.app/api/create-checkout-session/success',
              //   billing: {
              //     paymentType: PlatformPay.PaymentType.Recurring,
              //     intervalUnit: PlatformPay.IntervalUnit.Month,
              //     intervalCount: 3,
              //     label: 'My label',
              //     amount: '39.00',
              //   },
              // },
            },
          }
          :
          {
            googlePay: {
              testEnv: true,
              merchantName: 'Scan To Tell',
              merchantCountryCode: 'UK',
              currencyCode: 'GBP',
              billingAddressConfig: {
                format: PlatformPay.BillingAddressFormat.Full,
                isPhoneNumberRequired: true,
                isRequired: true,
              },
            },
          }
      );
      if (error) {
        console.log('error===>', error)
        Alert.alert(error.code, error.message);
        return;
      } else {
        Alert.alert('Success', 'Check the logs for payment intent details.');
        console.log(JSON.stringify(paymentIntent, null, 2));
      }
    }
  };
  const fetchPaymentIntentClientSecret = async () => {
    let packageid = ''
    let ismonthly = true
    let selectcurrencyitem = ''
    let autorenewal = ''
    console.log('flkjdskjghdifjsodhs')
    return fetch(`https://3858-2402-a00-404-2f26-5c7b-e00e-55bc-9f80.ngrok-free.app/api/create-checkout-session/StripeIntentCreate?UserID=${user?._id}&PackageID=${packageid}$PackagePriceID=${selectcurrencyitem?.value}$Isautorenewal=${autorenewal}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error("Something went wrong");
      })
      .then((resp1) => {
        console.log('resp1===>', resp1)
        // clientSecret = resp1?.message
        pay(resp1?.message)
      });

  };
  const onchangeCurrency = (eitem) => {
    let SelectpackageCurrencyTemp = [...SelectpackageCurrency];
    SelectpackageCurrencyTemp.map((item) => {
      if (item?.value === eitem.value) {
        item.selected = true;
      }
      else {
        item.selected = false;
      }

    })
    setSelectpcakageCurrency(SelectpackageCurrencyTemp)
  }
  const renderContent = () => (
    <View
      style={{
        backgroundColor: '#fafafa',
        height: '100%',
        ...Shadow,
      }}>
      {/* <View style={styles.header}>
        <Text style={styles.headertext}>Google Play</Text>
      </View> */}
      <View style={{ padding: 15, }}>
        <View style={styles.benefitscontainer}>
          <View style={styles.benefitsleftcontainer}>
            <Image
              source={require('../assets/Images/Sttlogo.png')}
              style={styles.benefitsimgs}
              resizeMode="contain"
            />
          </View>
          <View style={styles.benefitsrightcontainer}>
            <Text style={styles.benefitstitle}>Scan to Tell</Text>
            <Text style={[styles.simpletext]}>
              Qr Code scanning and and personal stuff management
            </Text>
          </View>
        </View>
        <Text style={[styles.pricetext, { fontSize: 18, textAlign: 'center', marginVertical: 5 }]}>{renderItemdata?.packageName}</Text>
        <View style={styles.pricecontainer}>
          {/* <Text style={[styles.pricetext, { fontSize: 15 }]}>Starting today</Text> */}
          <View style={{ flexDirection: 'row' }}>
            <View style={styles.priceitemcontainer}>
              <Text style={styles.pricetext}>
                {/* {
                  renderItemdata?.packageName ? renderItemdata?.packageName : "N/A"
                } {" "} */}
                {selectionismonthly === true ? "Monthly :- " : "Yearly :- "}
              </Text>
            </View>

            <View style={styles.rediobtnrow}>
              {SelectpackageCurrency?.map((item, index) => {
                return <View style={styles.radioButtonContainer} key={index}>
                  <TouchableOpacity onPress={async () => {
                    onchangeCurrency(item);
                  }} style={[styles.radioButton, { borderColor: item?.selected ? '#98CFB6' : "#E6E6E6" }]}>
                    {item?.selected ? <View style={styles.radioButtonIcon} /> : null}
                  </TouchableOpacity>
                  <TouchableOpacity onPress={async () => {
                    onchangeCurrency(item);
                  }} >
                    <Text style={styles.pricetext}>{item?.label + " " + item?.otherName + " " + item?.priceValue}</Text>
                  </TouchableOpacity>
                </View>
              })}
            </View>
          </View>
        </View>
        <View style={styles.checkboxContainer}>
          <Checkbox
            status={autorenewal ? 'checked' : 'unchecked'}
            onPress={() => { setautorenewal(!autorenewal) }}
            style={styles.checkbox}
          />
          <Text style={styles.label}> Your subscribed package auto renewal</Text>
        </View>
        {/* <Text style={styles.simpledetail}>
          Cancel at any time in Subscriptions on Google play
        </Text> */}
        {/* <TouchableOpacity style={styles.cardcontainer}>
          <Image
            source={require('../assets/Images/mastercard.png')}
            style={{ height: 20, width: 30, marginRight: 10 }}
            resizeMode="contain"
          />
          <View>
            <Text style={[styles.pricetext, { fontSize: 15 }]}>
              Mastercard-1904
            </Text>
            <Text style={[styles.simpletext, { color: Color.red }]}>
              Verify at pay.google.com
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: 'red',
              alignItems: 'flex-end',
            }}></View>
          <MaterialCommunityIcons
            name="chevron-right"
            color={Color.black}
            size={20}
          />
        </TouchableOpacity> */}
        {/* <TouchableOpacity
          style={[styles.pricecontainer, { justifyContent: 'flex-start' }]}>
          <MaterialCommunityIcons
            name="information"
            color={Color.black}
            size={20}
            style={{ marginRight: 10 }}
          />
          <Text style={styles.simpledetail}>Contact Google Play</Text>
        </TouchableOpacity> */}
        <View style={[styles.buttonContainer]}>
          {/* <LeftIconButton
            title={'Continue'}
            color={Color.white}
            backgroundColor={Color.themeColor}
            showLoader={false}
            onPress={() => {
              let selectcurrencyitem = SelectpackageCurrency.find(x => x.selected === true);
              if (selectcurrencyitem !== null && selectcurrencyitem !== undefined && selectcurrencyitem !== "") {
                let packageid = renderItemdata?._id;
                let ismonthly = selectionismonthly;
                navigation.push('Card', {
                  // totalPrice: 0,
                  packageID: packageid,
                  Ismonthly: ismonthly,
                  selectedcurrencyitem: selectcurrencyitem,
                  autorenewal: autorenewal

                });
              }
              //AddPackage(renderItemdata);
            }}
          /> */}
          <View>
            {isApplePaySupported && (
              <PlatformPayButton
                // onPress={() => {
                //   let selectcurrencyitem = SelectpackageCurrency.find(x => x.selected === true);
                //   console.log('selectcurrencyitem===>', selectcurrencyitem)
                //   if (selectcurrencyitem !== null && selectcurrencyitem !== undefined && selectcurrencyitem !== "") {
                //     let packageid = renderItemdata?._id;
                //     let ismonthly = selectionismonthly;
                //     fetchPaymentIntentClientSecret(
                //       packageid,
                //       ismonthly,
                //       selectcurrencyitem,
                //       autorenewal
                //     )
                //   }
                // }}
                onPress={() => { console.log('PraveenUpadhyay') }}
                type={PlatformPay.ButtonType.Pay}
                appearance={PlatformPay.ButtonStyle.Black}
                borderRadius={4}
                style={{
                  width: '100%',
                  height: 50,
                  // backgroundColor: 'red'
                }}
              />
            )}
          </View>
          <LeftIconButton
            title={'Chancel'}
            color={Color.white}
            backgroundColor={Color.red}
            showLoader={false}
            onPress={() => {
              sheetRef.current.snapTo(0)
            }}
          />
        </View>
      </View>
    </View>
  );
  useEffect(() => {
    // sheetRef.current.snapTo(0);
    // setrenderItemdata({});
    GetPackageList(selectionismonthly);
    // getUsrLoginPackageDetail();
    const unsubscribe = navigation.addListener('focus', () => {
      GetPackageList(selectionismonthly);
      // getUsrLoginPackageDetail();
      // sheetRef.current.snapTo(0);
      // setrenderItemdata({});
    });
    return unsubscribe;
  }, []);
  const GetPackageList = async (ismonthly) => {
    console.log('ismonthly===', ismonthly);
    setpackageListData([])
    if (user?.id !== null && user?.id !== undefined && user?.id !== '') {
      setViewLoading(true);
      getAllPackageListWithActivePackage(user?.id, auth0Tokeninfo?.accessToken, ismonthly)
        .then(responce => {
          // console.log('PackageListResponce===269', responce?.data);
          if (
            responce?.data !== null &&
            responce?.data !== undefined &&
            responce?.data !== ''
          ) {
            //let packageDate = responce?.data;
            // let packageData = packageDate.filter(x => x.packageName !== 'Free');
            // packageDate?.forEach(element => {
            //   element?.currencyList.forEach(subelement => {
            //     subelement.selected = false;
            //   })

            // });
            let CoustoPacasgeFinal = [...CoustoPacasge]
            CoustoPacasgeFinal = CoustoPacasgeFinal.concat(responce?.data);
            let finalData = CoustoPacasgeFinal?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate))
            setpackageListData(finalData);
            setViewLoading(false);
            console.log('PackageListResponce===', responce?.data);
          } else {
            setpackageListData([])
            setViewLoading(false);
          }
        })
        .catch(err => {
          setViewLoading(false);
          console.log('PackageListError', err);
        });
    }
  };
  const getUsrLoginPackageDetail = async () => {
    setPackageDetailViewLoading(true);
    getUserPackages(user?.id, auth0Tokeninfo?.accessToken)
      .then(responce => {
        console.log('', responce?.data);
        if (
          responce?.data !== null &&
          responce?.data !== undefined &&
          responce?.data !== ''
        ) {
          console.log('getUserPackages====>', responce?.data);
          setpackageData(responce?.data);
          setPackageDetailViewLoading(false);
        } else {
          setpackageData(null);
          setPackageDetailViewLoading(false);
        }
      })
      .catch(err => {
        setPackageDetailViewLoading(false);
        setpackageData(null);
        console.log('PackageListError', err);
      });
  };
  // const AddPackage = data => {
  //   if (data !== null && data !== undefined && data !== '') {
  //     setViewLoading(true);
  //     let PackageData = {
  //       systemPackageId: data?._id,
  //       userCompanyID: user?.id,
  //       startDate: new Date(),
  //       endDate: new Date(endDate),
  //       stripeSubscriptionId: 'sttapp',
  //       price: Price,
  //       monthCount: MonthCount,
  //       paymentStatus: 'paid',
  //       IsMonthly: selectionismonthly,
  //     };
  //     console.log('AddPackageModal==>,', PackageData);
  //     addPackages(PackageData, user?.id, auth0Tokeninfo?.accessToken)
  //       .then(responce => {
  //         console.log('PackageAddd====>', responce?.data);
  //         if (responce?.data?.responseType == 'Success') {
  //           setViewLoading(false);
  //           sheetRef.current.snapTo(0);
  //           // ToastAndroid.show("Package upgrate successfull ", ToastAndroid.LONG);
  //           'ios' === Platform.OS
  //             ? Toast.show('Package upgrate successfull', Toast.LONG)
  //             : ToastAndroid.show(
  //               'Package upgrate successfull',
  //               ToastAndroid.LONG,
  //             );
  //         } else {
  //           setViewLoading(false);
  //         }
  //       })
  //       .catch(err => {
  //         setViewLoading(false);
  //         console.log('PackageListError', err);
  //       });
  //   }
  // };

  const bytesToSize = bytes => {
    if (bytes !== null && bytes !== '' && bytes !== undefined) {
      var sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
      if (bytes == 0) return 0;
      var i = parseInt(Math.floor(Math.log(bytes) / Math.log(1000)));
      if (i == 0) return bytes;
      return (bytes / Math.pow(1024, i)).toFixed(0);
    } else {
      return 'N/A';
    }
    //   if (i == 0) return bytes + ' ' + sizes[i];
    //   return (bytes / Math.pow(1024, i)).toFixed(0) + ' ' + sizes[i];
    // } else {
    //   return 'N/A';
    // }
  };
  // const createTwoButtonAlert = () =>
  //   Alert.alert('Alert Title', 'Are you sure you want to cancel the plan?', [
  //     {
  //       text: 'Cancel',
  //       onPress: () => console.log('Cancel Pressed'),
  //       style: 'cancel',
  //     },
  //     {text: 'OK', onPress: () => console.log('OK Pressed')},
  //   ]);

  const UserPackagescancel = () => {
    setCencelViewLoading(true);
    userPackagescancel(user?.id, auth0Tokeninfo?.accessToken)
      .then(responce => {
        console.log('cancel package===', responce?.data);
        if (responce?.data) {
          GetPackageList(selectionismonthly);
          hideModal();
          // getUsrLoginPackageDetail();
          setCencelViewLoading(false);
          'ios' === Platform.OS
            ? Toast.show('Package cancel successfull', Toast.LONG)
            : ToastAndroid.show(
              'Package cancel successfull',
              ToastAndroid.LONG,
            );
        } else {
          setCencelViewLoading(false);
        }
      })
      .catch(err => {
        setCencelViewLoading(false);
        setpackageData(null);
        console.log('PackageListErrorfeg', err);
      });
  };
  const hideModal = () => setCancelvisible(false);
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 10,
    alignItems: 'center',
    borderRadius: 10,
    width: mobileView ? '90%' : 400,
    alignSelf: 'center',
  };
  return (
    <SafeAreaView style={styles.safeAreaView}>
      <Loader
        visible={viewLoading || PackageDetailViewLoading || CencelViewLoading}
      />
      <ScrollView style={{ flex: 1 }}>
        <View style={styles.contantcontainer}>
          <View style={styles.mainoplancontainer}>
            <View style={styles.planeleftcontainet}>
              <Text style={styles.title}>Get</Text>
              <Text style={[styles.title, { color: '#0573be' }]}>
                Scan to Tell
              </Text>
              <Text style={styles.title}>PREMIUM</Text>
            </View>
            <View style={styles.planerightcontainet}>
              <Image
                source={require('../assets/Images/plan.jpg')}
                style={styles.planvectorimage}
              />
            </View>
          </View>
          {/* <View>
                  {isApplePaySupported && (
                    <PlatformPayButton
                      onPress={fetchPaymentIntentClientSecret}
                      type={PlatformPay.ButtonType.Order}
                      appearance={PlatformPay.ButtonStyle.Black}
                      borderRadius={4}
                      style={{
                        width: '100%',
                        height: 50,
                      }}
                    />
                  )}
                </View> */}
          {/* <View>
                  {isApplePaySupported && (
                    <PlatformPayButton
                      // onPress={() => {
                      //   let selectcurrencyitem = SelectpackageCurrency.find(x => x.selected === true);
                      //   console.log('selectcurrencyitem===>', selectcurrencyitem)
                      //   if (selectcurrencyitem !== null && selectcurrencyitem !== undefined && selectcurrencyitem !== "") {
                      //     let packageid = renderItemdata?._id;
                      //     let ismonthly = selectionismonthly;
                      //     fetchPaymentIntentClientSecret(
                      //       packageid,
                      //       ismonthly,
                      //       selectcurrencyitem,
                      //       autorenewal
                      //     )
                      //   }
                      // }}
                      onPress={() => { console.log('PraveenUpadhyay') }}
                      type={PlatformPay.ButtonType.Pay}
                      appearance={PlatformPay.ButtonStyle.Black}
                      borderRadius={4}
                      style={{
                        width: '100%',
                        height: 50,
                        // backgroundColor: 'red'
                      }}
                    />
                  )}
                </View> */}
          <View style={styles.benefitscontainer}>
            <View style={styles.benefitsleftcontainer}>
              <Image
                source={require('../assets/Images/ads.png')}
                style={styles.benefitsimgs}
              />
            </View>
            <View style={styles.benefitsrightcontainer}>
              <Text style={styles.benefitstitle}>Remove Adds</Text>
              <Text style={[styles.simpletext]}>
                Use STT flawlessly without any adds pop up
              </Text>
            </View>
          </View>
          <View style={styles.benefitscontainer}>
            <View style={styles.benefitsleftcontainer}>
              <Image
                source={require('../assets/Images/storage.png')}
                style={styles.benefitsimgs}
              />
            </View>
            <View style={styles.benefitsrightcontainer}>
              <Text style={styles.benefitstitle}>Personalized Storage</Text>
              <Text style={[styles.simpletext]}>
                {/* Give your personal space in cloud storage and save your stuff
                digitally */}
                Quick and secure backup / restore of all your saved staff
              </Text>
            </View>
          </View>
          <View style={styles.benefitscontainer}>
            <View style={styles.benefitsleftcontainer}>
              <Image
                source={require('../assets/Images/gift.png')}
                style={styles.benefitsimgs}
              />
            </View>
            <View style={styles.benefitsrightcontainer}>
              <Text style={styles.benefitstitle}>Unlimited Stuff</Text>
              <Text style={[styles.simpletext]}>
                Save your personal stuff digitally as much as you want..... No
                limit
              </Text>
            </View>
          </View>
          {/* {packageData?.userPackageDetail &&
                  packageData?.userPackageDetail?._id !== null &&
                  packageData?.userPackageDetail?._id !== '' &&
                  packageData?.userPackageDetail?._id !== undefined ? (
                  <TouchableOpacity
                    onPress={() => {
                      // createTwoButtonAlert();
                      setCancelvisible(true);
                    }}>
                    <View style={styles.Cancelplanetitlebtn}>
                      <Text style={styles.planetitlebtntext}>Cancel your plan</Text>
                    </View>
                  </TouchableOpacity>
                ) : (
                  <></>
                )} */}

          {/* <View style={styles.planetitlebtn}>
            <Text style={styles.planetitlebtntext}></Text>
          </View> */}
          <View style={styles.benefitsrightcontainer}>
            <Text style={[styles.benefitstitle1]}>
              Please visit qrcode-stt.com to manage youre subscription.
            </Text>
          </View>
          <View style={styles.btnGroup}>
            <TouchableOpacity
              style={[
                styles.btn,
                selectionismonthly === true
                  ? { backgroundColor: '#0573be', ...Shadow.boxShadow }
                  : null,
              ]}
              onPress={async () => {
                GetPackageList(true);
                setSelectionismonthly(!selectionismonthly);
              }}>
              <Text
                style={[
                  styles.btnText,
                  selectionismonthly === true ? { color: 'white' } : null,
                ]}>
                Monthly
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.btn,
                selectionismonthly === false
                  ? { backgroundColor: '#0573be', ...Shadow.boxShadow }
                  : null,
              ]}
              onPress={async () => {
                await GetPackageList(false);
                setSelectionismonthly(!selectionismonthly);
              }}>
              <Text
                style={[
                  styles.btnText,
                  selectionismonthly === false ? { color: 'white' } : null,
                ]}>
                Annually
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={mobileView || { width: '100%' }}>
            <View style={styles.planboxcontainer}>
              {packageListData?.length > 0 ? (
                packageListData?.map((item, i) => {
                  return (
                    <View
                      style={[
                        styles.planboxitem,
                        { borderColor: firstboxColor },
                        mobileView || { flex: 1 },
                        mobileView && { width: 300, },
                      ]}>
                      <Height height={15} />
                      {item?.isActive ?
                        <Text
                          style={[styles.ActiveText]}>
                          <View style={{ height: 10, width: 10, borderRadius: 10, backgroundColor: Color?.green, marginHorizontal: 20 }}></View>
                          {' ' + 'Active'}
                        </Text>
                        : <></>
                      }
                      <Text
                        style={[styles.planboxtitle, { color: firstboxColor }]}>
                        {item?.packageName}
                      </Text>

                      <Text
                        style={[styles.planboxtitle, { color: firstboxColor }]}>
                        {0}£ / Month
                      </Text>
                      <Height height={15} />
                      <Text style={styles.planboxsubtext}>
                        {0}£/ Annually (save 20%)
                      </Text>
                      {item?.currencyList?.length > 0 && item?.currencyList.map((subitem, index) => {
                        return <>
                          <View style={styles.pacageDataRow}>
                            <Text style={styles.planboxsubtext}>{subitem?.label + " " + subitem?.otherName + " " + subitem?.priceValue}</Text>
                          </View>
                        </>

                      })}
                      <View style={{ paddingVertical: 10 }}></View>
                      {item?.Speaktous ?
                        <View style={styles.pacageDataRow} >
                          <Pressable
                            style={[
                              styles.planboxbtn,
                            ]}
                            onPress={() => {
                              Linking.openURL(`mailto:'`);
                            }}
                          >
                            <Text style={[styles.planboxbtntext]}>{item?.Speaktous}</Text>
                          </Pressable>
                        </View>
                        : <></>
                      }
                      <View style={styles.pacageDataRow}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Bold',
                            color: Color.black,
                            width: '30%'
                          }}>
                          {item?.isAdsAllow ? 'Yes' : 'No'}
                        </Text>
                        <Text style={styles.planboxsubtext}>
                          Google Ads
                        </Text>
                      </View>
                      <View style={styles.pacageDataRow}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Bold',
                            color: Color.black,
                            width: '30%'
                          }}>
                          {item?.articalSavingCount}
                        </Text>
                        <Text style={styles.planboxsubtext}>
                          Article/QR Code saved
                        </Text>
                      </View>
                      <View style={styles.pacageDataRow}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Bold',
                            color: Color.black,
                            width: '30%'
                          }}>
                          {bytesToSize(item?.dataStorageCount)}
                          {(item?.dataStorageCount) / 1000000}
                        </Text>
                        <Text style={styles.planboxsubtext}>
                          MB Storage space
                        </Text>
                      </View>
                      <View style={styles.pacageDataRow}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Bold',
                            color: Color.black,
                            width: '30%'
                          }}>
                          {item?.dynamicQrCodeCount === -1 ? 'Unlimited' : item?.dynamicQrCodeCount}
                        </Text>
                        <Text style={styles.planboxsubtext}>
                          Dynamic QR Codes
                        </Text>
                      </View>
                      {item?.isDisabled ? <></> :
                        <View style={styles.btnrow}>
                          <TouchableOpacity
                            onPress={async () => {
                              await item?.currencyList.forEach((element, index) => {
                                console.log("index==>", index)
                                if (index === 0) {
                                  element.selected = true;
                                }
                                else {
                                  element.selected = false;
                                }
                              });
                              // setSelectpcakageCurrency(item?.currencyList)
                              // setrenderItemdata(item);
                              console.log("item?.currencyList===>", item?.currencyList)
                              // await sheetRef.current.snapTo(1);
                              // setPrice(item?.monthlyPrice);
                              navigation.navigate('Payment', { SelectpcakageCurrency: item?.currencyList, RenderItemdata: item, selectionismonthly: selectionismonthly })
                            }}
                            style={[
                              styles.planboxbtn,
                              {
                                backgroundColor:
                                  packageData?.systemPackageDetail?._id ===
                                    item?._id
                                    ? 'black'
                                    : firstboxColor,
                              },
                              //   {backgroundColor: firstboxColor},
                            ]}>
                            <Text style={[styles.planboxbtntext]}>
                              {item?.isActive === true
                                ? 'continue'
                                : 'Subscribe'}
                            </Text>
                          </TouchableOpacity>
                          {item?.isActive === true ? (
                            <TouchableOpacity
                              onPress={() => {
                                setCancelvisible(true);
                              }}
                              style={[
                                styles.planboxbtn,
                                {
                                  backgroundColor: 'red',
                                },
                              ]}>
                              <Text style={[styles.planboxbtntext]}>cancel</Text>
                            </TouchableOpacity>
                          ) : (
                            <></>
                          )}
                        </View>
                      }
                    </View>
                  );
                })
              ) : (
                <></>
              )}

            </View>
          </ScrollView>
        </View>
      </ScrollView>
      <Height height={50} />
      <MainTabScreen active="home" />
      <BottomSheet
        ref={sheetRef}
        // snapPoints={[0, 300, 450 ]}
        // snapPoints={['-10%', window.height * 0.7, window.height * 0.7]}
        snapPoints={['-10%', window.height - 50, window.height - 50]}
        // borderRadius={20}
        initialSnap={0}
        renderContent={renderContent}
      />
      <Modal
        visible={Cancelvisible}
        onDismiss={hideModal}
        contentContainerStyle={containerStyle}>
        <Ripple
          rippleColor={Color.gray}
          rippleSize={200}
          rippleContainerBorderRadius={50}
          onPress={hideModal}
          style={styles.closebtn}>
          <AntDesign name="close" size={19} color={Color.white} />
        </Ripple>
        <View style={{ alignItems: 'center', paddingVertical: 15 }}>
          <Text
            style={{
              textAlign: 'center',
              fontSize: 20,
              fontFamily: 'Poppins-Medium',
            }}>
            {' '}
            Are you sure you want to cancel the this plan?
          </Text>

          <View style={styles.btnrow}>
            <View style={styles.modalbtn}>
              <LeftIconButton
                showLoader={false}
                title={'Cancel'}
                color={Color.white}
                backgroundColor={Color.themepink}
                onPress={() => {
                  setCancelvisible(false);
                }}
              />
            </View>
            <View style={styles.modalbtn}>
              <LeftIconButton
                showLoader={false}
                title={'Ok'}
                color={Color.white}
                backgroundColor={Color.themeColor}
                onPress={() => {
                  UserPackagescancel();
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  checkbox: {
    alignSelf: 'center',
  },
  label: {
    marginTop: 8,
  },
  rediobtnrow: {
    flexDirection: 'row',
  },
  modalbtn: {
    marginHorizontal: 3,
    marginVertical: 5,
  },
  btnrow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  mt2: {
    marginTop: 10,
  },
  inputcontainer: {
    paddingHorizontal: 20,
  },
  btnGroup: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
    backgroundColor: Color.lightGray,
    borderRadius: 5,
  },
  btn: {
    width: 100,
    borderRadius: 5,
  },
  btnText: {
    textAlign: 'center',
    paddingVertical: 10,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    lineHeight: 20,
  },
  headertext: {
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: '#222',
    lineHeight: 18,
  },
  header: {
    padding: 15,
    borderTopWidth: 2,
    borderTopColor: '#555',
    borderBottomColor: '#d3d3d3',
    borderBottomWidth: 1,
  },
  pricetext: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: Color.black,
    // lineHeight: 18,
  },

  simpledetail: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#222',
    lineHeight: 18,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '100%',
  },
  cardcontainer: {
    flexDirection: 'row',
    marginVertical: 30,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: 10,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  selectbn: {
    backgroundColor: '#0573be',
    paddingHorizontal: 15,
    marginLeft: 10,
    marginVertical: 5,
    paddingVertical: 5,
    borderRadius: 2,
  },
  selectbntext: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: 'white',
    textAlign: 'center',
    lineHeight: 18,
  },
  priceitemcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pricecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  bestoffercontainer: {
    position: 'absolute',
    right: -30,
    top: 20,
    ...Shadow,
    height: 30,
    width: 130,
    backgroundColor: '#15ae57',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '45deg' }],
  },
  bestoffercontainertext: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: 'white',
    textAlign: 'center',
    lineHeight: 18,
  },
  planboxbtn: {
    height: 30,
    width: 120,
    ...Shadow,
    borderRadius: 5,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
    marginVertical: 10,
    backgroundColor: '#0573be',
  },
  planboxbtntext: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: 'white',
    textAlign: 'center',
    lineHeight: 18,
  },
  planboxsubtext: {
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    textAlign: 'center',
  },
  planboxtitle: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    textAlign: 'center',
  },
  planboxcontainer: {
    flexDirection: 'row',
    flex: 1,
  },
  planboxitem: {
    borderWidth: 1,

    // flex: 1,
    marginHorizontal: 5,
    padding: 5,
    flexDirection: 'column',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  planetitlebtntext: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: 'white',
  },
  Cancelplanetitlebtn: {
    height: 40,
    width: '100%',
    marginVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'red',
    borderRadius: 3,
  },
  planetitlebtn: {
    height: 40,
    width: '100%',
    marginVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0573be',
    borderRadius: 3,
  },
  benefitstitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Bold',
    color: Color.black,
  },
  benefitstitle1: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    color: Color.black,
  },
  simpletext: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
  },
  benefitsrightcontainer: {
    flex: 1,
    marginVertical: 5,
  },
  benefitscontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitsleftcontainer: {
    height: 75,
    width: 75,
    // alignItems: 'center',
    justifyContent: 'center',
  },
  benefitsimgs: {
    height: 40,
    width: 40,
  },
  safeAreaView: {
    flex: 1,
    backgroundColor: Color.white,
  },
  planvectorimage: {
    height: 200,
    width: 200,
  },
  mainoplancontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planeleftcontainet: {
    flex: 1,
  },
  planerightcontainet: {
    // flex: 1,
  },
  contantcontainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 15,
    color: Color.black,
    lineHeight: 22,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: Color.black,
    lineHeight: 24,
  },
  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
  },

  // header: {
  //     flexDirection: 'row',
  //     alignItems: 'center',
  //     justifyContent: 'space-between',
  //     paddingLeft: 16,
  //     paddingVertical: 10,
  //     paddingRight: 15,
  // },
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
  radioButtonContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 5,
  },
  radioButton: {
    height: 20,
    width: 20,
    backgroundColor: "#F8F8F8",
    borderRadius: 10,
    borderWidth: 1,
    marginRight: 8,
    borderColor: "#E6E6E6",
    alignItems: "center",
    justifyContent: "center"
  },
  radioButtonIcon: {
    height: 14,
    width: 14,
    borderRadius: 7,
    backgroundColor: "#98CFB6"
  },
  radioButtonText: {
    fontSize: 16,
    marginLeft: 16
  },
  pacageDataRow: {
    flexDirection: 'row',
    paddingHorizontal: 10
  },
  checkboxContainer: {
    flexDirection: 'row',
    marginVertical: 5,
    // paddingHorizontal: 10

  },
  ActiveText: {
    position: 'absolute',
    top: 5,
    right: 10,
    color: Color.green,
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
  },
});

export default Membership;
