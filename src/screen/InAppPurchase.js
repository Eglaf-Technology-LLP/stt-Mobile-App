import React, { useState, useEffect, useRef } from "react";
import { useNavigation } from '@react-navigation/native';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    Platform,
    TouchableOpacity,
    SafeAreaView,
    Image,
    Dimensions,
    Pressable,
    Linking,

} from "react-native";

import {
    PurchaseError,
    requestSubscription,
    useIAP,
    validateReceiptIos,
    getAvailablePurchases,
    
} from "react-native-iap";
import { Color, mobileView, Shadow, SIZES } from '../constants/Constants';
import {
    getAllPackageListWithActivePackage,
} from '../app/Api/PackagesApi/api';
import Loader from '../components/Loader';
import { useSelector } from 'react-redux';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import BottomSheet from 'reanimated-bottom-sheet';
import { LeftIconButton, TextButton } from '../components/Button';
import Ripple from 'react-native-material-ripple';
import { ActivityIndicator, Modal } from 'react-native-paper';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ITUNES_SHARED_SECRET } from "../../config";
// import { ITUNES_SHARED_SECRET } from "@env";

const errorLog = ({ message, error }) => {
    console.error("An error happened", message, error);
};

const isIos = Platform.OS === "ios";

//product id from appstoreconnect app->subscriptions
const subscriptionSkus = Platform.select({
    ios: ['StarterMobileMonthly', "PremiumMobileMonthly", 'StarterMobileYearly', "PremiumMobileYearly"],
    // android: ["sttMobileAppMonthly"]
});

const InAppPurchase = () => {
    const {
        connected,
        subscriptions,
        getSubscriptions,
        currentPurchase,
        finishTransaction,
        purchaseHistory,
        getPurchaseHistory,

    } = useIAP();
    const firstboxColor = '#0573be';
    const navigation = useNavigation();
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    // console.log('user===fhdsj=>',user)
    const [viewLoading, setViewLoading] = useState(false);
    const [packageListData, setpackageListData] = useState([]);
    const [selectionismonthly, setSelectionismonthly] = useState(true);
    const [PackageDetailViewLoading, setPackageDetailViewLoading] =
        useState(false);
    const [CencelViewLoading, setCencelViewLoading] = useState(false);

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

    const handleGetPurchaseHistory = async () => {
        try {
            await getPurchaseHistory();
        } catch (error) {
            errorLog({ message: "handleGetPurchaseHistory", error });
        }
    };

    useEffect(() => {
        handleGetPurchaseHistory();
    }, [connected]);

    const handleGetSubscriptions = async () => {
        setViewLoading(true)
        try {
            const subscribe = await getSubscriptions({ skus: subscriptionSkus });

        } catch (error) {
            errorLog({ message: "handleGetSubscriptions", error });
            setViewLoading(false)
        }
    };

    useEffect(() => {
        if (subscriptions?.length > 0) {
            GetPackageList(selectionismonthly);
        }
    }, [subscriptions]);
    console.log('itemobj==fdembfd=>', subscriptions)
    const GetPackageList = async (ismonthly) => {
        console.log('ismonthly===', ismonthly);
        setpackageListData([])
        if (user?.id !== null && user?.id !== undefined && user?.id !== '') {
            getAllPackageListWithActivePackage(user?.id, auth0Tokeninfo?.accessToken, ismonthly)
                .then(responce => {
                    if (
                        responce?.data !== null &&
                        responce?.data !== undefined &&
                        responce?.data !== '' &&
                        responce?.data?.length > 0
                    ) {
                        // let CoustoPacasgeFinal = [...CoustoPacasge]
                        // CoustoPacasgeFinal = CoustoPacasgeFinal.concat(responce?.data);
                        // let finalData = CoustoPacasgeFinal?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate))
                        // setpackageListData(finalData);
                        let finalData = []
                        let finalSubcription = []
                        // console.log('responce?.data===>',responce?.data)
                        // console.log('subscriptions?.data=dfd==>',subscriptions)
                        if (subscriptions?.length > 0) {

                            if (ismonthly) {
                                finalSubcription = subscriptions?.filter(x => x?.subscriptionPeriodUnitIOS?.toLowerCase() == 'month')
                            }
                            else {
                                finalSubcription = subscriptions?.filter(x => x?.subscriptionPeriodUnitIOS?.toLowerCase() == 'year')
                            }

                        }
                        // console.log('subscriptions?.data===>',finalSubcription)

                        responce?.data?.map((item, i) => {
                            if (finalSubcription?.length > 0) {
                                finalSubcription?.map((itemobj, index) => {
                                    if (itemobj?.title?.trim('')?.toLowerCase() == item?.packageName?.trim('')?.toLowerCase()) {
                                        console.log('itemobj===>', itemobj)
                                        let tep = {
                                            packageName: itemobj?.title,
                                            isAdsAllow: item?.isAdsAllow,
                                            articalSavingCount: item?.articalSavingCount,
                                            dataStorageCount: item?.dataStorageCount,
                                            dynamicQrCodeCount: item?.dynamicQrCodeCount,
                                            localizedPrice: itemobj?.localizedPrice,
                                            currency: itemobj?.currency,
                                            productId: itemobj?.productId,
                                            updatedDate: item?.updatedDate,
                                        }
                                        finalData.push(tep)
                                    }
                                })


                            }
                        })
                        let finalData1 = finalData?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate))
                        setpackageListData(finalData1);
                        setViewLoading(false);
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

    useEffect(() => {
        handleGetSubscriptions();
    }, [connected]);

    // useEffect(() => {
    //     if (
    //         purchaseHistory.find(
    //             (x) => x.productId === (subscriptionSkus[0] || subscriptionSkus[1] || subscriptionSkus[2] || subscriptionSkus[3]),
    //         )
    //     ) {
    //         navigation.goBack;
    //     }
    // }, [connected, purchaseHistory, subscriptions]);

    const handleBuySubscription = async (productId) => {
        try {
            await requestSubscription({
                sku: productId,
                appAccountToken: user?._id,
            });
            setViewLoading(false);
        } catch (error) {
            setViewLoading(false);
            if (error instanceof PurchaseError) {
                errorLog({ message: `[${error.code}]: ${error.message}`, error });
            } else {
                errorLog({ message: "handleBuySubscription", error });
            }
        }
    };
    console.log('finishTransaction====>', currentPurchase)
    const checkCurrentPurchase = async (purchase) => {
        if (purchase) {
            try {
                const receipt = purchase.transactionReceipt;
                if (receipt) {
                    if (Platform.OS === "ios") {
                        const isTestEnvironment = __DEV__;
                        const appleReceiptResponse = await validateReceiptIos(
                            {
                                "receipt-data": receipt,
                                password: ITUNES_SHARED_SECRET,
                            },
                            isTestEnvironment,
                        );
                        console.log('appleReceiptResponse===>', appleReceiptResponse)
                        if (appleReceiptResponse) {
                            const { status } = appleReceiptResponse;
                            if (status) {
                                // navigation.navigate("Home");
                            }
                        }

                        return;
                    }
                }
            } catch (error) {
                console.log("error", error);
            }
        }
    };
    useEffect(() => {
   
        checkCurrentPurchase(currentPurchase);
    }, [currentPurchase, finishTransaction]);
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
    // console.log("purchaseHistory===>", purchaseHistory);
    return (
        <SafeAreaView>
            <Loader
                visible={viewLoading || PackageDetailViewLoading || CencelViewLoading}
            />
            <ScrollView>
                {/* <View style={{ padding: 10 }}>
                    <Text
                        style={{
                            fontSize: 28,
                            textAlign: "center",
                            paddingBottom: 15,
                            color: "black",
                            fontWeight: "bold",
                        }}
                    >
                        Subscribe
                    </Text>
                    <Text style={styles.listItem}>
                        Subscribe to some cool stuff today.
                    </Text>
                    <Text
                        style={
                            (styles.listItem,
                            {
                                fontWeight: "500",
                                textAlign: "center",
                                marginTop: 10,
                                fontSize: 18,
                            })
                        }
                    >
                        Choose your membership plan.
                    </Text>
                    <View style={{ marginTop: 10 }}>
                        {subscriptions.map((subscription, index) => {
                            const owned = purchaseHistory.find(
                                (s) => s?.productId === subscription.productId,
                            );
                            console.log("subscriptions", subscription?.productId);
                            return (
                                <View style={styles.box} key={index}>
                                    {subscription?.introductoryPriceSubscriptionPeriodIOS && (
                                        <>
                                            <Text style={styles.specialTag}>SPECIAL OFFER</Text>
                                        </>
                                    )}
                                    <View
                                        style={{
                                            flex: 1,
                                            flexDirection: "row",
                                            justifyContent: "space-between",
                                            marginTop: 10,
                                        }}
                                    >
                                        <Text
                                            style={{
                                                paddingBottom: 10,
                                                fontWeight: "bold",
                                                fontSize: 18,
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            {subscription?.title}
                                        </Text>
                                        <Text
                                            style={{
                                                paddingBottom: 20,
                                                fontWeight: "bold",
                                                fontSize: 18,
                                            }}
                                        >
                                            {subscription?.localizedPrice}
                                        </Text>
                                    </View>
                                    {subscription?.introductoryPriceSubscriptionPeriodIOS && (
                                        <Text>
                                            Free for {subscription?.introductoryPriceNumberOfPeriodsIOS}{" "}
                                            {subscription?.introductoryPriceSubscriptionPeriodIOS}
                                        </Text>
                                    )}
                                    <Text style={{ paddingBottom: 20 }}>
                                        {subscription?.description}
                                    </Text>
                                    {owned && (
                                        <Text style={{ textAlign: "center", marginBottom: 10 }}>
                                            You are Subscribed to this plan!
                                        </Text>
                                    )}
                                    {owned && (
                                        <TouchableOpacity
                                            style={[styles.button, { backgroundColor: "#0071bc" }]}
                                            onPress={() => {
                                                navigation.navigate("Home");
                                            }}
                                        >
                                            <Text style={styles.buttonText}>Continue to App</Text>
                                        </TouchableOpacity>
                                    )}
                                    {viewLoading && <ActivityIndicator size="large" />}
                                    {!viewLoading && !owned && isIos && (
                                        <TouchableOpacity
                                            style={styles.button}
                                            onPress={() => {
                                                setViewLoading(true);
                                                handleBuySubscription(subscription.productId);
                                            }}
                                        >
                                            <Text style={styles.buttonText}>Subscribe</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            );
                        })}
                    </View>
                </View> */}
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
                                packageListData.map((item, index) => {
                                    const owned = purchaseHistory.find(
                                        (s) => s?.productId === item.productId,
                                    );
                                     // const owned = currentPurchase?.productId == item.productId
                                    return (
                                        <View
                                            style={[
                                                styles.planboxitem,
                                                { borderColor: firstboxColor },
                                                mobileView || { flex: 1 },
                                                mobileView && { width: 300, },
                                            ]}>
                                            <Height height={15} />
                                            {owned ?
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
                                            {selectionismonthly ?
                                                <Text
                                                    style={[styles.planboxtitle, { color: firstboxColor }]}>
                                                    {item?.localizedPrice} / Month
                                                </Text>
                                                :
                                                <Text
                                                    style={[styles.planboxtitle, { color: firstboxColor }]}>
                                                    {item?.localizedPrice} / Year
                                                </Text>
                                            }
                                            <Height height={15} />
                                            {/* <Text style={styles.planboxsubtext}>
                                                {0}£/ Annually (save 20%)
                                            </Text> */}
                                            {/* <View style={styles.pacageDataRow}>
                                                <Text style={styles.planboxsubtext}>{item?.currency + " " + item?.localizedPrice}</Text>
                                            </View> */}
                                            <View style={{ paddingVertical: 10 }}></View>


                                            <View style={styles.pacageDataRow}>
                                                <Text
                                                    style={{
                                                        fontFamily: 'Poppins-Bold',
                                                        color: Color.black,
                                                        width: '35%'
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
                                                        width: '35%'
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
                                                        width: '35%'
                                                    }}>
                                                    {/* {bytesToSize(item?.dataStorageCount)} */}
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
                                                        width: '35%'
                                                    }}>
                                                    {item?.dynamicQrCodeCount === -1 ? 'Unlimited' : item?.dynamicQrCodeCount}
                                                </Text>
                                                <Text style={styles.planboxsubtext}>
                                                    Dynamic QR Codes
                                                </Text>
                                            </View>
                                            <View style={styles.btnrow}>
                                                <TouchableOpacity
                                                    onPress={async () => {
                                                        if (owned) {

                                                        }
                                                        else {
                                                            setViewLoading(true);
                                                            handleBuySubscription(item.productId);
                                                        }

                                                    }}
                                                    style={[
                                                        styles.planboxbtn,
                                                        {
                                                            backgroundColor:
                                                                owned
                                                                    ? 'black'
                                                                    : firstboxColor,
                                                        },
                                                    ]}>
                                                    <Text style={[styles.planboxbtntext]}>
                                                        {owned
                                                            ? 'continue'
                                                            : 'Subscribe'}
                                                    </Text>
                                                </TouchableOpacity>
                                                {owned ? (
                                                    <TouchableOpacity
                                                        onPress={() => {
                                                            // setCancelvisible(true);
                                                            Linking.openURL('https://buy.itunes.apple.com/WebObjects/MZFinance.woa/wa/manageSubscriptions')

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
        </SafeAreaView>
    );
};

// const styles = StyleSheet.create({
//     container: {
//         marginBottom: 20,
//     },
//     listItem: {
//         fontSize: 16,
//         paddingLeft: 8,
//         paddingBottom: 3,
//         textAlign: "center",
//         color: "black",
//     },
//     box: {
//         margin: 10,
//         marginBottom: 5,
//         padding: 10,
//         backgroundColor: "white",
//         borderRadius: 7,
//         shadowColor: "rgba(0, 0, 0, 0.45)",
//         shadowOffset: { height: 16, width: 0 },
//         shadowOpacity: 0.1,
//         shadowRadius: 12,
//     },
//     button: {
//         alignItems: "center",
//         backgroundColor: "mediumseagreen",
//         borderRadius: 8,
//         padding: 10,
//     },
//     buttonText: {
//         fontSize: 16,
//         fontWeight: "bold",
//         color: "white",
//         textTransform: "uppercase",
//     },
//     specialTag: {
//         color: "white",
//         backgroundColor: "crimson",
//         width: 125,
//         padding: 4,
//         fontWeight: "bold",
//         fontSize: 12,
//         borderRadius: 7,
//         marginBottom: 2,
//     },
// });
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
export default InAppPurchase