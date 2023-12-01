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
    assignPackage
} from '../app/Api/PackagesApi/api';
import { Switch } from 'react-native-paper';
import UserWebView from '../components/webview';
import {
    PlatformPayButton,
    isPlatformPaySupported,
    PlatformPay,
    confirmPlatformPayPayment,
    createPlatformPayPaymentMethod,
    usePlatformPay,
    ApplePayError
} from '@stripe/stripe-react-native';
import { isMoment } from 'moment/moment';
const Payment = (props) => {
    console.log('props===>', props)
    const [autorenewal, setautorenewal] = useState(true);
    const [isApplePaySupported, setIsApplePaySupported] = useState(false);
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const [renderItemdata, setrenderItemdata] = useState(props?.route?.params?.RenderItemdata ? props?.route?.params?.RenderItemdata : {});
    const [SelectpackageCurrency, setSelectpcakageCurrency] = useState(props?.route?.params?.SelectpcakageCurrency?.length > 0 ? props?.route?.params?.SelectpcakageCurrency : []);
    const [selectionismonthly, setSelectionismonthly] = useState(props?.route?.params?.selectionismonthly ? props?.route?.params?.selectionismonthly : true);
    useEffect(() => {
        (async function () {
            setIsApplePaySupported(await isPlatformPaySupported());
            console.log("isPlatformPaySupported==>", isApplePaySupported)
        })();
    }, [isPlatformPaySupported]);
    useEffect(() => {
        setSelectpcakageCurrency(props?.route?.params?.SelectpcakageCurrency?.length > 0 ? props?.route?.params?.SelectpcakageCurrency : [])
        setrenderItemdata(props?.route?.params?.RenderItemdata ? props?.route?.params?.RenderItemdata : {})
        setSelectionismonthly(props?.route?.params?.selectionismonthly ? props?.route?.params?.selectionismonthly : true)
    }, [props]);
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
    const fetchPaymentIntentClientSecret = async (
        packageid,
        ismonthly,
        selectcurrencyitem,
        autorenewal) => {
        console.log('flkjdskjghdifjsodhs', `https://c02a-2402-a00-404-2f26-6d52-fb90-2d38-a860.ngrok-free.app/api/create-checkout-session/StripeSubscriptioncreate?UserID=${user?._id}&PackageID=${packageid}&PackagePriceID=${selectcurrencyitem?.value}&Isautorenewal=${autorenewal}`)
        return fetch(`https://c02a-2402-a00-404-2f26-6d52-fb90-2d38-a860.ngrok-free.app/api/create-checkout-session/StripeSubscriptioncreate?UserID=${user?._id}&PackageID=${packageid}&PackagePriceID=${selectcurrencyitem?.value}&Isautorenewal=${autorenewal}`,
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
                if(resp1?.responseType=='success'){
                    pay(resp1?.message, selectcurrencyitem, ismonthly)
                }
                else{
                    Alert.alert('Error',resp1?.message)
                }
                
            });

    };
    const pay = async (clientSecret, selectcurrencyitem, ismonthly) => {
        console.log('clientSecret===>', clientSecret)
        console.log('selectcurrencyitem===>', selectcurrencyitem)
        if (clientSecret) {
            const { error, paymentIntent } = await confirmPlatformPayPayment(
                clientSecret,
                Platform.OS === 'ios' ?
                    {
                        applePay: {
                            cartItems: [
                                {
                                    label: renderItemdata?.packageName,
                                    amount: selectcurrencyitem?.priceValue,
                                    paymentType: PlatformPay.PaymentType.Immediate,
                                },
                            ],
                            requiredShippingAddressFields: [
                                PlatformPay.ContactField.PostalAddress,
                            ],
                            requiredBillingContactFields: [PlatformPay.ContactField.PhoneNumber, PlatformPay.ContactField.Name, PlatformPay.ContactField.EmailAddress],

                            merchantCountryCode: 'IN',
                            currencyCode: selectcurrencyitem?.label,
                            requiredShippingAddressFields: [
                                PlatformPay.ContactField.PostalAddress,
                            ],
                        },
                    }
                    :
                    {
                        googlePay: {
                            testEnv: true,
                            merchantName: renderItemdata?.packageName,
                            merchantCountryCode: 'IN',
                            currencyCode: selectcurrencyitem?.label,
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
                // createPaymentMethod(clientSecret, selectcurrencyitem, ismonthly)
            }
        }
    };
    const createPaymentMethod = async (clientSecret, selectcurrencyitem, ismonthly) => {
        const { error, paymentMethod } = await createPlatformPayPaymentMethod({
            applePay: {
                cartItems: [
                    {
                        label: renderItemdata?.packageName,
                        amount: selectcurrencyitem?.priceValue,
                        paymentType: PlatformPay.PaymentType.Immediate,
                    },

                ],
                merchantCountryCode: 'IN',
                currencyCode: selectcurrencyitem?.label,
            },
        });
        if (error) {
            Alert.alert(error.code, error.message);
            return;
        } else if (paymentMethod) {
            Alert.alert(
                'Success',
                `The payment method was created successfully. paymentMethodId`
            );
            await confirmPlatformPayPayment(
                clientSecret,
                {
                    applePay: {
                        request: {
                            type: PlatformPay.PaymentRequestType.Recurring,
                            description: 'String describing my payment',
                            managementUrl:
                                'https://c02a-2402-a00-404-2f26-6d52-fb90-2d38-a860.ngrok-free.app/api/create-checkout-session/success',
                            billing: {
                                paymentType: PlatformPay.PaymentType.Recurring,
                                intervalUnit: ismonthly ? PlatformPay.IntervalUnit.Month : PlatformPay.IntervalUnit.Year,
                                intervalCount: 3,
                                label: renderItemdata?.packageName,
                                amount: selectcurrencyitem?.priceValue,
                            },
                        },
                    },
                }
            );
        }
    }

    const AssignPackage = async (paymentIntent) => {
        if (user?.id !== null && user?.id !== undefined && user?.id !== '' && paymentIntent) {
            assignPackage(user?.id, auth0Tokeninfo?.accessToken, paymentIntent)
                .then(responce => {
                    console.log('PackageListResponce===269', responce?.data);
                    if (
                        responce?.data !== null &&
                        responce?.data !== undefined &&
                        responce?.data !== ''
                    ) {
                    } else {
                    }
                })
                .catch(err => {
                    console.log('PackageListError', err);
                });
        }
    }

    return (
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
                                onPress={() => {
                                    let selectcurrencyitem = SelectpackageCurrency.find(x => x.selected === true);
                                    console.log('selectcurrencyitem===>', selectcurrencyitem)
                                    if (selectcurrencyitem !== null && selectcurrencyitem !== undefined && selectcurrencyitem !== "") {
                                        let packageid = renderItemdata?._id;
                                        let ismonthly = selectionismonthly;
                                        fetchPaymentIntentClientSecret(
                                            packageid,
                                            ismonthly,
                                            selectcurrencyitem,
                                            autorenewal
                                        )
                                    }
                                }}
                                // onPress={() => { console.log('PraveenUpadhyay') }}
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
    )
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

export default Payment;
