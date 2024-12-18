import React, { useState, useEffect, useRef } from "react";
import { useNavigation } from '@react-navigation/native';
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    SafeAreaView,
    Image,
    Linking,

} from "react-native";
import * as RNIap from 'react-native-iap';
import { Color, mobileView, Shadow, SIZES } from '../constants/Constants';
import {
    getAllPackageListWithActivePackage,
} from '../app/Api/PackagesApi/api';
import Loader from '../components/Loader';
import { useSelector } from 'react-redux';
import { Height } from '../components/Height';


const InAppPurchase = () => {
    const firstboxColor = '#0573be';
    const navigation = useNavigation();
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const [viewLoading, setViewLoading] = useState(false);
    const [packageListData, setpackageListData] = useState([]);
    const [selectionismonthly, setSelectionismonthly] = useState(true);
    const [PackageDetailViewLoading, setPackageDetailViewLoading] = useState(false);
    const [CencelViewLoading, setCencelViewLoading] = useState(false);
    const [packages, setpackages] = useState([]);
    const [Connections, setConnections] = useState(false);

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

    const GetPackageList = async (ismonthly) => {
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
                        // setpackageListData(responce?.data);
                        let finalData = []
                        let finalSubcription = []
                        console.log('responce?.data===>', responce?.data)
                        // console.log('subscriptions?.data=dfd==>',subscriptions)
                        if (subscriptions?.length > 0) {

                            if (ismonthly) {
                                finalSubcription = subscriptions?.filter(x => x?.subscriptionPeriodUnitIOS?.toLowerCase() == 'month')
                            }
                            else {
                                finalSubcription = subscriptions?.filter(x => x?.subscriptionPeriodUnitIOS?.toLowerCase() == 'year')
                            }

                        }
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
                        // setViewLoading(false);
                    } else {
                        setpackageListData([])
                        // setViewLoading(false);
                    }
                })
                .catch(err => {
                    // setViewLoading(false);
                    console.log('PackageListError', err);
                });
        }
    };

    useEffect(() => {
        const initializeIAP = async () => {
            try {
                const connection = await RNIap.initConnection();
                console.log("IAP Connection Initialized:", connection);
                setConnections(connection);
            } catch (err) {
                console.error("Error initializing IAP connection:", err.message);
            }
        };

        initializeIAP();
        return () => {
            RNIap.endConnection();
        };
    }, []);

    useEffect(() => {
        if (Connections) {
            fetchSubscriptions();
        }
    }, [Connections])

    const fetchSubscriptions = async () => {
        try {
            const subscriptions = await RNIap.getSubscriptions({ skus: ["premium_monthly"] });
            console.log('subscriptions====>', subscriptions)
            setpackages(subscriptions)
        } catch (err) {
            console.error("Error fetching subscriptions:", err.message);
        }
    };

    console.log('setpackages===dfgsdg=>', packages);

    const handleBuySubscription = async (productId, offerToken) => {
        console.log('productIdldjfd===>', productId)
        console.log('offerToken===>', offerToken)
        try {
            const purchase = await RNIap.requestSubscription({
                sku: productId,
                appAccountToken: user?.id,
                subscriptionOffers: [
                    {
                        sku: productId,
                        offerToken: offerToken,
                    },
                ],
            });
            console.log('Subscription purchased:', purchase);
        } catch (err) {
            console.warn('Error purchasing subscription:', err.message);
        }
    };

    return (
        <SafeAreaView>
            <Loader
                visible={viewLoading || PackageDetailViewLoading || CencelViewLoading}
            />
            <ScrollView>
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
                                // GetPackageList(true);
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
                                // await GetPackageList(false);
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
                    {/* <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={mobileView || { width: '100%' }}>
                        <View style={styles.planboxcontainer}>
                            {packageListData?.length > 0 ? (
                                packageListData.map((item, index) => {
                                    console.log('item====>', item)
                                    const owned = purchaseHistory.find(
                                        (s) => s?.productId === item.productId,
                                    );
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
                                                            handleBuySubscription('premium_monthly', user?.id);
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
                    </ScrollView> */}

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={mobileView || { width: '100%' }}>
                        <View style={styles.planboxcontainer}>
                            {packages?.length > 0 ? (
                                packages.map((item, index) => {
                                    console.log('item====>', item?.subscriptionOfferDetails[0])
                                    const owned = false;
                                    return (
                                        <View
                                            key={index}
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
                                                {item?.name}
                                            </Text>
                                            {selectionismonthly ?
                                                <Text
                                                    style={[styles.planboxtitle, { color: firstboxColor }]}>
                                                    {item?.subscriptionOfferDetails[0]?.pricingPhases?.pricingPhaseList[0]?.formattedPrice} / Month
                                                </Text>
                                                :
                                                <Text
                                                    style={[styles.planboxtitle, { color: firstboxColor }]}>
                                                    {item?.localizedPrice} / Year
                                                </Text>
                                            }
                                            <Height height={15} />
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
                                                            handleBuySubscription(item?.productId, item?.subscriptionOfferDetails[0]?.offerToken);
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
            </ScrollView >
        </SafeAreaView >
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
export default InAppPurchase