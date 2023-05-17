import React, {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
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
  Alert,
} from 'react-native';
import Toast from 'react-native-root-toast';
// styles
// Constants
import {Color, Shadow, SIZES} from '../constants/Constants';
// iconsList
import Loader from '../components/Loader';
import {useSelector} from 'react-redux';
import MainTabScreen from '../appnavigation/MainTabScreen';
import {Height} from '../components/Height';
import BottomSheet from 'reanimated-bottom-sheet';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {LeftIconButton, TextButton} from '../components/Button';
import Ripple from 'react-native-material-ripple';
import {Modal} from 'react-native-paper';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  getAllPackages,
  addPackages,
  getUserPackages,
  userPackagescancel,
} from '../app/Api/PackagesApi/api';
import {Switch} from 'react-native-paper';
const UpgradetoPremium = () => {
  const navigation = useNavigation();
  const window = Dimensions.get('window');
  const {user, auth0Tokeninfo} = useSelector(state => state.userReducer);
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
  console.log('setendDate===>', new Date(endDate));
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
  const renderContent = () => (
    <View
      style={{
        backgroundColor: '#fafafa',
        height: '100%',
        ...Shadow,
      }}>
      <View style={styles.header}>
        <Text style={styles.headertext}>Google Play</Text>
      </View>
      <View style={{padding: 15}}>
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
        <View style={styles.pricecontainer}>
          <Text style={[styles.pricetext, {fontSize: 15}]}>Starting today</Text>
          <View>
            <View style={styles.priceitemcontainer}>
              <Text style={styles.pricetext}>
                {renderItemdata?.monthlyPrice}£ / Month{' '}
              </Text>
              <TouchableOpacity
                style={styles.selectbn}
                onPress={() => {
                  setselection(1),
                    setPrice(renderItemdata?.monthlyPrice),
                    setendDate(new Date().setMonth(new Date().getMonth() + 1)),
                    setMonthCount(1);
                }}>
                <Text style={styles.selectbntext}>
                  {selection === 1 ? 'Selected' : 'Select'}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.priceitemcontainer}>
              <Text style={styles.pricetext}>
                {renderItemdata?.annuallyPrice}£ / Year{' '}
              </Text>
              <TouchableOpacity
                style={styles.selectbn}
                onPress={() => {
                  setselection(2),
                    setPrice(renderItemdata?.annuallyPrice),
                    setendDate(
                      new Date().setFullYear(new Date().getFullYear() + 1),
                    ),
                    setMonthCount(12);
                }}>
                <Text style={styles.selectbntext}>
                  {selection === 2 ? 'Selected' : 'Select'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Text style={styles.simpledetail}>
          Cancel at any time in Subscriptions on Google play
        </Text>
        <TouchableOpacity style={styles.cardcontainer}>
          <Image
            source={require('../assets/Images/mastercard.png')}
            style={{height: 20, width: 30, marginRight: 10}}
            resizeMode="contain"
          />
          <View>
            <Text style={[styles.pricetext, {fontSize: 15}]}>
              Mastercard-1904
            </Text>
            <Text style={[styles.simpletext, {color: Color.red}]}>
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
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.pricecontainer, {justifyContent: 'flex-start'}]}>
          <MaterialCommunityIcons
            name="information"
            color={Color.black}
            size={20}
            style={{marginRight: 10}}
          />
          <Text style={styles.simpledetail}>Contact Google Play</Text>
        </TouchableOpacity>
        <View style={styles.buttonContainer}>
          <LeftIconButton
            title={'Continue'}
            color={Color.white}
            backgroundColor={Color.themeColor}
            showLoader={false}
            onPress={() => {
              let price =
                selection === 1
                  ? renderItemdata?.monthlyPrice
                  : renderItemdata.annuallyPrice;
              let packageid = renderItemdata?._id;
              let ismonthly = selection === 1 ? true : false;
              navigation.push('Card', {
                totalPrice: price,
                packageID: packageid,
                Ismonthly: ismonthly,
              });
              //AddPackage(renderItemdata);
            }}
          />
        </View>
      </View>
    </View>
  );
  useEffect(() => {
    sheetRef.current.snapTo(0);
    setrenderItemdata({});
    GetPackageList();
    getUsrLoginPackageDetail();
    const unsubscribe = navigation.addListener('focus', () => {
      GetPackageList();
      getUsrLoginPackageDetail();
      sheetRef.current.snapTo(0);
      setrenderItemdata({});
    });
    return unsubscribe;
  }, []);
  const GetPackageList = async () => {
    if (user?.id !== null && user?.id !== undefined && user?.id !== '') {
      setViewLoading(true);
      getAllPackages(user?.id, auth0Tokeninfo?.accessToken)
        .then(responce => {
          console.log('PackageListResponce===', responce?.data);
          if (
            responce?.data !== null &&
            responce?.data !== undefined &&
            responce?.data !== ''
          ) {
            let packageDate = responce?.data;
            let packageData = packageDate.filter(x => x.packageName !== 'Free');
            setpackageListData(packageData);
            setViewLoading(false);
          } else {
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
        console.log('PackageListResponce===', responce?.data);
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
  const AddPackage = data => {
    if (data !== null && data !== undefined && data !== '') {
      setViewLoading(true);
      let PackageData = {
        systemPackageId: data?._id,
        userCompanyID: user?.id,
        startDate: new Date(),
        endDate: new Date(endDate),
        stripeSubscriptionId: 'sttapp',
        price: Price,
        monthCount: MonthCount,
        paymentStatus: 'paid',
        IsMonthly: selectionismonthly,
      };
      console.log('AddPackageModal==>,', PackageData);
      addPackages(PackageData, user?.id, auth0Tokeninfo?.accessToken)
        .then(responce => {
          console.log('PackageAddd====>', responce?.data);
          if (responce?.data?.responseType == 'Success') {
            setViewLoading(false);
            sheetRef.current.snapTo(0);
            // ToastAndroid.show("Package upgrate successfull ", ToastAndroid.LONG);
            'ios' === Platform.OS
              ? Toast.show('Package upgrate successfull', Toast.LONG)
              : ToastAndroid.show(
                  'Package upgrate successfull',
                  ToastAndroid.LONG,
                );
          } else {
            setViewLoading(false);
          }
        })
        .catch(err => {
          setViewLoading(false);
          console.log('PackageListError', err);
        });
    }
  };

  const bytesToSize = bytes => {
    if (bytes !== null && bytes !== '' && bytes !== undefined) {
      var sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
      if (bytes == 0) return 0;
      var i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
      if (i == 0) return bytes + ' ' + sizes[i];
      return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + sizes[i];
    } else {
      return 'N/A';
    }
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
          GetPackageList();
          hideModal();
          getUsrLoginPackageDetail();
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
        console.log('PackageListError', err);
      });
  };
  const hideModal = () => setCancelvisible(false);
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 10,
    alignItems: 'center',
    borderRadius: 10,
  };
  return (
    <SafeAreaView style={styles.safeAreaView}>
      <Loader
        visible={viewLoading || PackageDetailViewLoading || CencelViewLoading}
      />
      <ScrollView style={{flex: 1}}>
        <View style={styles.contantcontainer}>
          <View style={styles.mainoplancontainer}>
            <View style={styles.planeleftcontainet}>
              <Text style={styles.title}>Get</Text>
              <Text style={[styles.title, {color: '#0573be'}]}>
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
                Use STT lawlessly without any adds pop up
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
                Give your personal space in cloud storage and save your stuff
                digitally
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

          <View style={styles.planetitlebtn}>
            <Text style={styles.planetitlebtntext}>Choose your plan</Text>
          </View>
          {/* <View style={styles.btnGroup}>
            <TouchableOpacity
              style={[
                styles.btn,
                selectionismonthly === true
                  ? {backgroundColor: '#0573be', ...Shadow.boxShadow}
                  : null,
              ]}
              onPress={() => {
                setSelectionismonthly(true);
                setSelectionisYearly(false);
              }}>
              <Text
                style={[
                  styles.btnText,
                  selectionismonthly === true ? {color: 'white'} : null,
                ]}>
                Monthly
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.btn,
                selectionisYearly === true
                  ? {backgroundColor: '#0573be', ...Shadow.boxShadow}
                  : null,
              ]}
              onPress={() => {
                setSelectionismonthly(false);
                setSelectionisYearly(true);
              }}>
              <Text
                style={[
                  styles.btnText,
                  selectionisYearly === true ? {color: 'white'} : null,
                ]}>
                Annually
              </Text>
            </TouchableOpacity>
          </View> */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.planboxcontainer}>
              {packageListData?.length > 0 ? (
                packageListData?.map((item, i) => {
                  //   {
                  //     return selectionismonthly ? (
                  //       <>
                  //         <View
                  //           style={[
                  //             styles.planboxitem,
                  //             {borderColor: firstboxColor},
                  //           ]}>
                  //           <Height height={15} />
                  //           <Text
                  //             style={[
                  //               styles.planboxtitle,
                  //               {color: firstboxColor},
                  //             ]}>
                  //             {item?.packageName}
                  //           </Text>
                  //           <Text
                  //             style={[
                  //               styles.planboxtitle,
                  //               {color: firstboxColor},
                  //             ]}>
                  //             {item?.monthlyPrice.toFixed(2)}£ / Month
                  //           </Text>
                  //           <Height height={15} />
                  //           <Text style={styles.planboxsubtext}>
                  //             {item?.annuallyPrice.toFixed(2)}£ / Annually (save
                  //             20%)
                  //           </Text>
                  //           <Text style={styles.planboxsubtext}>
                  //             Max items storage{' '}
                  //             <Text
                  //               style={{
                  //                 fontFamily: 'Poppins-Bold',
                  //                 color: Color.black,
                  //               }}>
                  //               {item?.articalSavingCount}
                  //             </Text>
                  //           </Text>
                  //           <Text style={styles.planboxsubtext}>
                  //             Cloud Storage{' '}
                  //             <Text
                  //               style={{
                  //                 fontFamily: 'Poppins-Bold',
                  //                 color: Color.black,
                  //               }}>
                  //               {bytesToSize(item?.dataStorageCount)}
                  //               {/* {(item?.dataStorageCount / 1048576).toFixed(2)} MB */}
                  //             </Text>
                  //           </Text>
                  //           <TouchableOpacity
                  //             onPress={() => {
                  //               setrenderItemdata(item),
                  //                 sheetRef.current.snapTo(1),
                  //                 setPrice(item?.monthlyPrice);
                  //             }}
                  //             style={[
                  //               styles.planboxbtn,
                  //               {backgroundColor: firstboxColor},
                  //             ]}>
                  //             <Text style={styles.planboxbtntext}>Subscribe</Text>
                  //           </TouchableOpacity>
                  //         </View>
                  //       </>
                  //     ) : (
                  //       <>
                  //         <View
                  //           style={[
                  //             styles.planboxitem,
                  //             {borderColor: firstboxColor},
                  //           ]}>
                  //           <Height height={15} />
                  //           <Text
                  //             style={[
                  //               styles.planboxtitle,
                  //               {color: firstboxColor},
                  //             ]}>
                  //             {item?.packageName}
                  //           </Text>
                  //           <Text
                  //             style={[
                  //               styles.planboxtitle,
                  //               {color: firstboxColor},
                  //             ]}>
                  //             {item?.monthlyPrice.toFixed(2)}£/ Annually
                  //           </Text>
                  //           <Height height={15} />
                  //           <Text style={styles.planboxsubtext}>
                  //             {item?.monthlyPrice.toFixed(2)}£/ Month
                  //           </Text>
                  //           <Text style={styles.planboxsubtext}>
                  //             Max items storage{' '}
                  //             <Text
                  //               style={{
                  //                 fontFamily: 'Poppins-Bold',
                  //                 color: Color.black,
                  //               }}>
                  //               {item?.articalSavingCount}
                  //             </Text>
                  //           </Text>
                  //           <Text style={styles.planboxsubtext}>
                  //             Cloud Storage{' '}
                  //             <Text
                  //               style={{
                  //                 fontFamily: 'Poppins-Bold',
                  //                 color: Color.black,
                  //               }}>
                  //               {/* {(item?.dataStorageCount / 1048576).toFixed(2)} MB */}
                  //               {bytesToSize(item?.dataStorageCount)}
                  //             </Text>
                  //           </Text>
                  //           <TouchableOpacity
                  //             onPress={() => {
                  //               setrenderItemdata(item),
                  //                 sheetRef.current.snapTo(1),
                  //                 setPrice(item?.monthlyPrice);
                  //             }}
                  //             style={[
                  //               styles.planboxbtn,
                  //               {backgroundColor: firstboxColor},
                  //             ]}>
                  //             <Text style={styles.planboxbtntext}>Subscribe</Text>
                  //           </TouchableOpacity>
                  //         </View>
                  //       </>
                  //     );
                  //   }
                  return (
                    <View
                      style={[
                        styles.planboxitem,
                        {borderColor: firstboxColor},
                      ]}>
                      <Height height={15} />
                      <Text
                        style={[styles.planboxtitle, {color: firstboxColor}]}>
                        {item?.packageName}
                      </Text>
                      <Text
                        style={[styles.planboxtitle, {color: firstboxColor}]}>
                        {item?.monthlyPrice.toFixed(2)}£ / Month
                      </Text>
                      <Height height={15} />
                      <Text style={styles.planboxsubtext}>
                        {item?.annuallyPrice.toFixed(2)}£/ Annually (save 20%)
                      </Text>
                      <Text style={styles.planboxsubtext}>
                        Max items storage{' '}
                        <Text
                          style={{
                            fontFamily: 'Poppins-Bold',
                            color: Color.black,
                          }}>
                          {item?.articalSavingCount}
                        </Text>
                      </Text>
                      <Text style={styles.planboxsubtext}>
                        Cloud Storage{' '}
                        <Text
                          style={{
                            fontFamily: 'Poppins-Bold',
                            color: Color.black,
                          }}>
                          {/* {(item?.dataStorageCount / 1048576).toFixed(2)} MB */}
                          {bytesToSize(item?.dataStorageCount)}
                        </Text>
                      </Text>
                      <View style={styles.btnrow}>
                        <TouchableOpacity
                          onPress={() => {
                            setrenderItemdata(item);
                            sheetRef.current.snapTo(1);
                            setPrice(item?.monthlyPrice);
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
                            {packageData?.systemPackageDetail?._id === item?._id
                              ? 'continue'
                              : 'Subscribe'}
                          </Text>
                        </TouchableOpacity>
                        {packageData?.systemPackageDetail?._id === item?._id ? (
                          <TouchableOpacity
                            onPress={() => {
                              setCancelvisible(true);
                            }}
                            style={[
                              styles.planboxbtn,
                              {
                                backgroundColor: 'red',
                              },
                              //   {backgroundColor: firstboxColor},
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
              {/* <View style={[styles.planboxitem, { borderColor: secondboxColor }]}>
                                <Height height={15} />
                                <View style={styles.bestoffercontainer}>
                                    <Text style={styles.bestoffercontainertext}>Best Offer</Text>
                                </View>
                                <Text style={[styles.planboxtitle, { color: secondboxColor }]}>PREMIUM</Text>
                                <Text style={[styles.planboxtitle, { color: secondboxColor }]}>2.00€ / Month</Text>
                                <Height height={15} />
                                <Text style={styles.planboxsubtext}>21.6€ / Annually (save 10%)</Text>
                                <Text style={styles.planboxsubtext}>Max items storage  <Text style={{ fontFamily: 'Poppins-Bold', color: Color.black }}>150</Text></Text>
                                <Text style={styles.planboxsubtext}>Cloud Storage  <Text style={{ fontFamily: 'Poppins-Bold', color: Color.black }}>1GB</Text></Text>
                                <TouchableOpacity
                                    onPress={() => sheetRef.current.snapTo(1)}
                                    style={[styles.planboxbtn, { backgroundColor: secondboxColor }]}>
                                    <Text style={styles.planboxbtntext}>Subscribe</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={[styles.planboxitem, { borderColor: thirdboxColor }]}>
                                <Height height={15} />
                                <Text style={[styles.planboxtitle, { color: thirdboxColor }]}>CUSTOMIZED</Text>
                                <Text style={[styles.planboxtitle, { color: thirdboxColor }]}>Tier based</Text>
                                <Height height={15} />
                                <Text style={styles.planboxsubtext}>Max items storage  <Text style={{ fontFamily: 'Poppins-Bold', color: Color.black }}>Unlimited</Text></Text>
                                <Text style={styles.planboxsubtext}>Cloud storage  <Text style={{ fontFamily: 'Poppins-Bold', color: Color.black }}>Unlimited</Text></Text>
                                <TouchableOpacity
                                    onPress={() => sheetRef.current.snapTo(1)}
                                    style={[styles.planboxbtn, { backgroundColor: thirdboxColor }]}>
                                    <Text style={styles.planboxbtntext}>Contact us</Text>
                                </TouchableOpacity>
                            </View> */}
            </View>
          </ScrollView>
        </View>
      </ScrollView>
      <Height height={50} />
      <MainTabScreen active="home" />
      <BottomSheet
        ref={sheetRef}
        // snapPoints={[0, 300, 450 ]}
        snapPoints={['-10%', window.height * 0.7, window.height * 0.7]}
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
        <View style={{alignItems: 'center', paddingVertical: 15}}>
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
    lineHeight: 18,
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
    marginBottom: 15,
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
    transform: [{rotate: '45deg'}],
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
  },
  planboxitem: {
    borderWidth: 1,
    width: 250,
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
  simpletext: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
  },
  benefitsrightcontainer: {
    flex: 1,
  },
  benefitscontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitsleftcontainer: {
    height: 75,
    width: 75,
    alignItems: 'center',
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
});

export default UpgradetoPremium;
