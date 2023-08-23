import React, { useState, useEffect } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  SearchBar,
  Dimensions,
  TextInput,
  Button,
  RefreshControl
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import config from '../../../config';

import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import moment from 'moment';
import Ripple from 'react-native-material-ripple';
// import DatePicker from 'react-native-neat-date-picker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
// Constants
import { Color, Shadow, SIZES, numberoftext, mobileView } from '../../constants/Constants';
import { useSelector } from 'react-redux';
import Loader from '../../components/Loader';
import { baseURL } from "../../../config";
import { getProductList, createReminder, updateReminder, getAlermDetails, getRemindertupeList, getProductListByCategory } from '../../app/Api/MyReminderApi/api'
import Pressable from 'react-native/Libraries/Components/Pressable/Pressable';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const AddMyReminders = ({ navigation, route }) => {

  const [ProductList, setProductList] = useState([]);
  const [ProductID, setProductID] = useState(route.params.Productid);
  // console.log('pRODUCTiD=>', route.params)
  const [ReminderID, setReminderID] = useState(route.params.ReminderId);
  const [ReminderDetails, setReminderDetails] = useState('');
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [value, setValue] = useState(ProductID);
  const [isFocus, setIsFocus] = useState(false);
  const [RemindertypeList, setRemindertypeList] = useState([]);
  const [viewLoading, setViewLoading] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [Productname, setProductname] = useState('');
  const [name, setName] = useState('');
  const [NameError, setNameError] = useState('');
  const [category, setCategory] = useState(ReminderDetails?.articleProductDetail?.categorydetail)
  const [ReminderTypeID, setReminderTypeID] = useState('');
  const [subcategory, setsubcategory] = useState(ReminderDetails?.articleProductDetail?.subCategoryDetail);
  const [alerm, setAlerm] = useState('')
  // console.log("setAlerm", alerm)
  const [CItem, setCItem] = useState('');
  const [Subitem, setSubitem] = useState('');
  const [CItem1, setCItem1] = useState('');
  const [Subitem1, setSubitem1] = useState('');
  const [ProductImage, setProductImage] = useState('')
  useEffect(() => {
    // GetProductList(route.params.CItem);
    GetRemindertypeList();
    GetAlermDetails();
    const unsubscribe = navigation.addListener('focus', () => {
      // GetProductList(route.params.CItem);
      GetRemindertypeList();
      GetAlermDetails();
    });
    return unsubscribe;
  }, []);
  const backButtonClick = () => {
    navigation.goBack()
  }
  useEffect(() => {
    GetProductList(route.params.CItem);
    const unsubscribe = navigation.addListener('focus', () => {
      GetAlermDetails(route.params.CItem);
    });
    return unsubscribe;
  }, [route.params.CItem]);
  useEffect(() => {
    GetpropsRenderdata();
  });
  const GetpropsRenderdata = () => {
    if (route.params.CItem != null && route.params.CItem != undefined && route.params.CItem != "" || route.params.Subitem != null && route.params.Subitem != undefined && route.params.Subitem != "") {
      setCItem(route.params.CItem);
      setSubitem(route.params.Subitem);
    }
    else {
      setCItem(CItem1);
      setSubitem(Subitem1);
    }
  }
  const gotoAddNew = (ProductId) => {
    navigation.push('MyReminders', { ProductId });
  }
  const OnchangName = (e) => {
    setNameError('')
    setName(e);
  }
  const [DateObj, setDate] = React.useState(moment(new Date()).format('DD-MM-YYYY'));
  const [dateFinal, setdateFinal] = useState(moment(new Date()));
  const [TimeObj, setTime] = React.useState(moment(new Date()).format('hh:mm A'));
  const [TimeObj1, setTime1] = React.useState(moment(new Date()).format('HH:mm:ss'));
  const [ServerTime, setServerTime] = React.useState(moment(new Date()).utc());
  const [timeFinal, setTimeFinal] = useState((new Date()))
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
  const [TimeError, setTimeError] = React.useState('');
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };
  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  const showTimePicker = () => {
    console.log("call===>")
    setTimePickerVisibility(true);
  };
  const hideTimePicker = () => {
    setTimePickerVisibility(false);
  };
  const handleConfirm = date => {
    hideDatePicker();
    setDate(moment(date).format('DD-MM-YYYY'));
    setdateFinal(date)
    let TimeDate = moment(date).format('YYYY-MM-DD ') + TimeObj1
    setServerTime(moment(new Date(TimeDate)).utc());
    if (moment(date).format('DD-MM-YYYY') === moment(new Date()).format('DD-MM-YYYY')) {
      setTime(moment(new Date()).format('hh:mm A'))
      setTime1(moment(new Date()).format('HH:mm:ss'))
      let TimeDate = moment(date).format('YYYY-MM-DD ') + moment(new Date()).format('HH:mm:ss')
      setServerTime(moment(new Date(TimeDate)).utc());
    }
  };
  const handleTimeConfirm = Time => {
    console.log("Time======>", Time)
    if (DateObj === moment(new Date()).format('DD-MM-YYYY')) {
      if (moment(Time).format('HH:mm:ss') >= moment(new Date()).format('HH:mm:ss')) {
        setTime(moment(Time).format('hh:mm A'));
        setTime1(moment(Time).format('HH:mm:ss'))
        let TimeDate = moment(dateFinal).format('YYYY-MM-DD ') + moment(Time).format('HH:mm:ss')
        setServerTime(moment(new Date(TimeDate)).utc());
        setTimeFinal(new Date(Time))
        hideTimePicker();
      }
      else {
        hideTimePicker();
        setTimeError('Plese select past time')
      }
    }
    else {
      setTime(moment(Time).format('hh:mm A'));
      setTime1(moment(Time).format('HH:mm'))
      let TimeDate = moment(dateFinal).format('YYYY-MM-DD ') + moment(Time).format('HH:mm:ss')
      setServerTime(moment(new Date(TimeDate)).utc());
      setTimeFinal(new Date(Time))
      hideTimePicker();
    }

  };
  const cleremodel = () => {
    setName("")
    setCategory("")
    setsubcategory("")
    setProductImage("")
  }
  const GetRemindertypeList = () => {
    getRemindertupeList(auth0Tokeninfo?.accessToken)
      .then((res) => {
        if (res.data !== null && res.data !== undefined && res.data !== "") {
          setRemindertypeList(res.data);
          SetIsRefresh(false)
          if (ReminderID === null || ReminderID === undefined || ReminderID === "") {
            setAlerm(res.data[0])
          }
        }
        else {
          setRemindertypeList([]);
          SetIsRefresh(false)
        }
      })
      .catch((err) => {
        setViewLoading(false);
        SetIsRefresh(false)
        setRemindertypeList([]);
      })
  }
  const OnReminderClick = (ItemObj) => {
    setAlerm(ItemObj)
    let AllRemindertypeList = [...RemindertypeList];
    AllRemindertypeList.map((items) => {
      if (items._id === ItemObj._id) {
        if (items.isDefault === false) {
          items.isDefault = true;
        }
      }
      else {
        items.isDefault = false;
      }
    });
    setRemindertypeList(AllRemindertypeList);
  }
  const GetProductList = (ID) => {
    setProductList([]);
    if (user !== null && user !== "" && user !== undefined) {
      if (route.params.CItem != null && route.params.CItem != undefined && route.params.CItem != "") {
        setViewLoading(true);
        SetIsRefresh(true)
        getProductListByCategory(user?.id, ID._id, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("res.data=>", res.data)
            if (res.data !== null && res.data !== undefined && res.data !== "") {
              let temp = [];
              for (let index = 0; index < res.data?.length; index++) {
                const element = res.data[index];
                var tep = {
                  label: element.articleProductName,
                  value: element?.articleProductId,
                  articlePics: element.imagePath
                }
                if (value === tep.value) {
                  // setName(element.articleProductName)
                  setProductname(element.articleProductName)
                  setProductImage(element.imagePath)
                }
                temp.push(tep)
              }
              setProductList(temp)
            }
            else {
              setProductList([])
            }
            setViewLoading(false);
            SetIsRefresh(false)
          })
          .catch((err) => {
            setViewLoading(false);
            SetIsRefresh(false)
            setProductList([]);
            console.log("My Stuff=>", err)
          })
      }
      else {
        setViewLoading(false);
        SetIsRefresh(false)
      }
    }
  }
  const CreateAlerm = () => {
    setViewLoading(true)
    // console.log("364")
    let retval = true;
    if (name === '' || name === undefined || name === undefined) {
      setNameError("Please Enter Reminder Name")
      retval = false;
    }
    if (retval === true) {
      if (user !== null && user !== "" && user !== undefined) {
        var Articlemodel = {
          "UserCompanyID": user?.id,
          "name": name,
          'alarmDate': dateFinal,
          "targetID": value,
          "targetType": 'ArticleProductAlarm',
          "alarmTime": TimeObj1,
          "repeatOptionDetail": alerm,
          "repeatOptionID": alerm?._id,
          "isAlarmSet": true,
          "isOn": true,
          "AlarmServerDateTime": ServerTime,
        }
        console.log("407 create =>", Articlemodel)
      }
      createReminder(Articlemodel, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("updatemy res.data", res.data)
          if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
            setViewLoading(false)
            cleremodel();
            backButtonClick();
          }
          else {
            setViewLoading(false);
          }
        })
        .catch((err) => {
          console.log('err===>', err)
          setViewLoading(false);
        })
    }
    else {
      setViewLoading(false)
    }

  }
  const UpdateReminder = () => {
    // console.log("364")
    setViewLoading(true)
    let retval = true;
    if (name === '' || name === undefined || name === undefined) {
      setNameError("Please Enter Reminder Name")
      retval = false;
    }
    if (retval === true) {
      if (user !== null && user !== "" && user !== undefined) {
        var Articlemodel = {
          "_id": ReminderID,
          "UserCompanyID": user?.id,
          "name": name,
          'alarmDate': dateFinal,
          "targetID": ReminderDetails?.targetID,
          "targetType": 'ArticleProductAlarm',
          "alarmTime": TimeObj1,
          "repeatOptionDetail": alerm,
          "repeatOptionID": alerm?._id,
          'UUID': '123',
          "isAlarmSet": true,
          "isOn": true,
          "AlarmServerDateTime": ServerTime,
        }
        console.log("407 Update =>", Articlemodel)
      }
      updateReminder(Articlemodel, user?.id, ReminderID, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("updatemy res.data", res.data)
          if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
            setViewLoading(false)
            backButtonClick();
            cleremodel();
          }
          else {
            setViewLoading(false);
          }
        })
        .catch((err) => {
          // console.log(err)
          setViewLoading(false);
        })
    }

  }
  const GetAlermDetails = () => {
    cleremodel();
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      if (ReminderID !== null && ReminderID !== undefined && ReminderID !== "") {
        setViewLoading(true);
        SetIsRefresh(true)
        getAlermDetails(user?.id, ReminderID, auth0Tokeninfo?.accessToken)
          .then((res) => {
            setReminderDetails(res?.data);
            setName(res?.data?.name);
            setCategory(res?.data?.articleProductDetail?.categorydetail);
            setsubcategory(res?.data?.articleProductDetail?.subCategoryDetail);
            setTime(res?.data?.alarmTime ? res?.data?.alarmTime : "00:00:00");
            setDate(moment(res?.data?.alarmDate).format('DD-MM-YYYY'));
            setdateFinal(res?.data?.alarmDate);
            let date1 = moment(new Date()).format('YYYY-MM-DD ') + res?.data?.alarmTime
            let TimeDate = moment(res?.data?.alarmDate).format('YYYY-MM-DD ') + res?.data?.alarmTime
            setServerTime(moment(new Date(TimeDate)).utc());
            console.log("moment(new Date(TimeDate)).utc()==>", moment(new Date(TimeDate)).utc())
            setTimeFinal(date1 ? new Date(date1) : new Date());
            setTime(res?.data?.alarmTime ? moment(new Date(date1)).format('hh:mm A') : "00:00");
            setTime1(res?.data?.alarmTime ? moment(new Date(date1)).format('HH:mm:ss') : moment(new Date()).format('HH:mm:ss'))
            setAlerm(res?.data?.repeatOptionDetail);
            setCItem1(res?.data?.articleProductDetail?.categorydetail);
            setSubitem1(res?.data?.articleProductDetail?.subCategoryDetail);
            setViewLoading(false);
            SetIsRefresh(false)
          })
          .catch((error) => {
            console.log('error=>', error?.data);
            setViewLoading(false);
            SetIsRefresh(false)
          })
      }

    }
  }
  const onRefresh = React.useCallback(() => {
    // GetProductList(route.params.CItem);
    GetRemindertypeList();
    // GetAlermDetails();
    // cleremodel()
  }, []);
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{ paddingBottom: getBottomSpace() }}>
        <Loader visible={viewLoading} />
        <ScrollView
          refreshControl={
            <RefreshControl
              // enabled={true}
              refreshing={isRefresh}
              onRefresh={onRefresh}
            />
          }>

          <View>
            <View style={styles.header}>
              <Ripple
                style={styles.backarrow}
                onPress={backButtonClick}>
                <AntDesign name="arrowleft" size={21} color="black" />
              </Ripple>
              <View>
                {ReminderID !== null && ReminderID !== undefined && ReminderID !== "" ?
                  <Text style={styles.icontext}> Edit Reminder</Text>
                  :
                  <Text style={styles.icontext}> Add Reminder</Text>
                }
              </View>
              <View style={styles.searchicons}>
                <TouchableOpacity></TouchableOpacity>
              </View>
            </View>
            <View style={styles.container}>
              {ReminderID === null || ReminderID === undefined || ReminderID === "" ?
                <View style={{ alignItems: 'center' }} >
                  <View style={styles.dealImagecontainer}>
                    {ProductImage !== null && ProductImage !== undefined && ProductImage !== "" ?
                      <Image
                        resizeMode='contain'
                        source={{ uri: baseURL + ProductImage }}
                        style={styles.dealImage}
                      />
                      : <Image
                        resizeMode='contain'
                        source={require("../../assets/Images/noproduct.jpg")}
                        style={styles.dealImage}
                      />
                    }
                  </View>
                  <Text style={styles.prodname}>{Productname}</Text>
                </View>
                :
                <View
                  style={{
                    alignItems: 'center',
                  }}>
                  <View style={styles.dealImagecontainer}>
                    {ReminderDetails?.articleProductDetail?.articlePics !== null && ReminderDetails?.articleProductDetail?.articlePics !== undefined && ReminderDetails?.articleProductDetail?.articlePics !== "" ?
                      <Image
                        source={{ uri: config.contentUrl.concat("", ReminderDetails?.articleProductDetail?.articlePics) }}
                        style={styles.dealImage}
                      />
                      : <Image
                        resizeMode='contain'
                        source={require("../../assets/Images/noproduct.jpg")}
                        style={styles.dealImage}
                      />
                    }
                  </View>
                  <Text style={styles.prodname}>{ReminderDetails?.articleProductDetail?.articleName}</Text>
                </View>
              }
              <View style={styles.inputrow}>
                {ReminderID === null || ReminderID === undefined || ReminderID === "" ?
                  <View style={styles.ColInput}>
                    <Text style={styles.labelInput}>Category</Text>
                    <TextInput
                      editable={false}
                      placeholder="Category"
                      value={CItem?.name + "/" + Subitem?.name}
                      style={styles.Textbox} />
                  </View>
                  :
                  <View style={styles.ColInput}>
                    <Text style={styles.labelInput}>Reminder</Text>
                    <TextInput
                      editable={false}
                      placeholder="Category"
                      value={CItem?.name + "/" + Subitem?.name}
                      style={styles.Textbox} />
                  </View>
                }
                <View style={{ paddingHorizontal: mobileView ? 0 : 10, }}></View>
                <View style={[styles.ColInput,]}>
                  <Text style={styles.labelInput}>Reminder</Text>
                  <TextInput
                    maxLength={30}
                    placeholder="Add reminder name"
                    value={name}
                    onChangeText={(e) => { OnchangName(e) }}
                    style={styles.Textbox} />
                  {NameError.length > 0 ? <Text style={{ color: 'red', marginLeft: 10 }}>{NameError}</Text> : <></>}
                  <Text style={{ ...numberoftext, right: 10 }}>{name.length}/30</Text>
                </View>
              </View>
              <View style={styles.inputrow}>
                <View style={styles.ColInput}>
                  <Text style={styles.labelInput}>Select Date</Text>
                  <Pressable onPress={showDatePicker}>
                    <View style={styles.Textbox1}>
                      <TextInput editable={false} value={DateObj} style={styles.inputtext} />
                      <Ripple
                        rippleColor={Color.gray}
                        rippleSize={200}
                        style={styles.ripple}
                        onPress={showDatePicker}
                      >
                        <AntDesign name="calendar" size={18} color={Color.white} />
                      </Ripple>
                    </View>
                  </Pressable>
                  <DateTimePickerModal
                    date={new Date(dateFinal)}
                    isVisible={isDatePickerVisible}
                    mode="date"
                    locale="en_GB"
                    minimumDate={new Date()}
                    onConfirm={handleConfirm}
                    onCancel={hideDatePicker}
                  />
                </View>
                <View style={{ paddingHorizontal: mobileView ? 0 : 10, }}></View>
                <View style={styles.ColInput}>
                  <Text style={styles.labelInput}>Select Time</Text>
                  <Pressable onPress={() => { showTimePicker(); setTimeError(''); }}>
                    <View style={styles.Textbox1}>

                      <TextInput editable={false} value={TimeObj} style={styles.inputtext} />
                      <Ripple
                        rippleColor={Color.gray}
                        rippleSize={200}
                        style={styles.clockripple}
                        onPress={() => { showTimePicker(); setTimeError(''); }}>
                        <AntDesign name="clockcircleo" size={18} color={Color.white} />
                      </Ripple>
                    </View>
                  </Pressable>
                  {TimeError.length > 0 ? <Text style={{ color: 'red', marginLeft: 10 }}>{TimeError}</Text> : <></>}
                  <DateTimePickerModal
                    date={new Date(timeFinal)}
                    isVisible={isTimePickerVisible}
                    mode="time"
                    minimumDate={new Date()}
                    onConfirm={handleTimeConfirm}
                    onCancel={hideTimePicker}
                  />
                </View>
              </View>
              <View style={{ marginTop: 20, }}>
                <View style={styles.sizeboxes}>
                  {
                    RemindertypeList.length > 0 ?
                      RemindertypeList.map((itemsObj1) => {
                        if (alerm?._id === itemsObj1?._id) {
                          if (itemsObj1.isDefault === false) {
                            itemsObj1.isDefault = true;
                          }
                        }
                        else {
                          itemsObj1.isDefault = false;
                        }
                        return <View style={itemsObj1.isDefault === true ? styles.ActiveBackground : ''}>
                          <TouchableOpacity
                            // disabled={itemsObj1.isDefault === true}
                            style={itemsObj1.isDefault === false ? styles.roundBox : ''}
                            onPress={() => { OnReminderClick(itemsObj1) }}>
                            <Text style={[styles.sizeLabelText_active, itemsObj1.isDefault === true ? styles.activetext : '']}>{itemsObj1.name}</Text>
                          </TouchableOpacity>
                        </View>
                      })
                      : <></>
                  }
                </View>
              </View>
              <View style={styles.btnrow}>
                {ReminderID !== null && ReminderID !== undefined && ReminderID !== "" ?
                  <View style={styles.buttonContainer}>
                    <LeftIconButton
                      showLoader={viewLoading}
                      onPress={UpdateReminder}
                      title={'Update'}
                      color={Color.white}
                      backgroundColor={Color.themeColor}
                    />
                  </View>
                  :
                  < View style={styles.buttonContainer}>
                    <LeftIconButton
                      showLoader={viewLoading}
                      onPress={(e) => { CreateAlerm(e) }}
                      // onPress={CreateAlerm}
                      title={'Save'}
                      color={Color.white}
                      backgroundColor={Color.themeColor}
                    />
                  </View>
                }
                <View style={styles.buttonContainer}>
                  <LeftIconButton
                    showLoader={false}
                    title={'Discard'}
                    // onPress={() => {
                    //   navigation.push('AddNew', {});
                    // }}
                    onPress={backButtonClick}
                    color={Color.themeColor}
                    backgroundColor={Color.white}
                  />
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
        <Height height={50} />
      </KeyboardAwareScrollView>
      <MainTabScreen active='home' />

    </SafeAreaView >
  );
};
const styles = StyleSheet.create({
  inputrow: {
    flexDirection: mobileView ? 'column' : 'row',
    flex: 1,
  },
  inputtext: {
    color: Color.black,
    fontFamily: 'Poppins-Medium',

  },
  sizeLabelText_active: {
    color: Color.black,
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    lineHeight: 20,
  },
  activetext: {
    fontSize: 13,
    lineHeight: 20,
    color: Color.white,
    fontFamily: 'Poppins-Medium',
  },

  btnrow: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 5,
    justifyContent: 'center',
  },
  buttonContainer: {
    width: '40%',
    marginHorizontal: 7,
    marginTop: 20,
  },
  sizeboxes: {
    marginHorizontal: 8,
    marginVertical: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
    // width:'60%',
    // alignItems: 'center',
    alignItems: 'center',
  },
  roundBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: mobileView ? 20 : 30,
    borderRadius: 20,
    backgroundColor: Color.white,
    marginRight: 10,
  },
  ActiveBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.themepink,
    paddingVertical: 10,
    paddingHorizontal: mobileView ? 20 : 30,
    borderRadius: 50,
    ...Shadow,
    marginRight: 10,
    marginBottom: 20,
  },
  ripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    backgroundColor: Color.themeColor,
    flexDirection: 'row',
    ...Shadow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    backgroundColor: Color.themepink,
    flexDirection: 'row',
    ...Shadow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Textbox1: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    marginVertical: 5,
    backgroundColor: Color.white,
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    color: Color.black,
    paddingVertical: Platform.OS === 'android' ? 0 : 10,
    fontFamily: 'Poppins-Medium',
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
  dropdown: {
    alignSelf: 'center',
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 7,
    paddingBottom: 7,
    width: '95%',
    color: Color.black,
    marginTop: 5
  },
  Textbox: {
    marginVertical: 5,
    backgroundColor: Color.white,
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    paddingVertical: Platform.OS === 'android' ? 10 : 15,
    fontFamily: 'Poppins-Medium',
  },
  categorytextbox: {
    marginVertical: 5,
    backgroundColor: Color.white,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    paddingVertical: Platform.OS === 'android' ? 10 : 15,
    fontFamily: 'Poppins-Medium',
    width: '85%',
  },
  ColInput: {
    flex: 1,
  },
  prodname: {
    // flex: 1,
    // flexWrap: "wrap",
    textAlign: 'center',
    fontSize: 18,
    color: 'black',
    marginTop: 10,
    fontFamily: 'Poppins-Medium',
  },
  dealImagecontainer: {
    height: 110,
    width: 110,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    // marginLeft:5,
    shadowColor: 'black',
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.13,
    shadowRadius: 1.62,
    elevation: 3,
  },
  flex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  flex2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dealImage: {
    height: 100,
    width: 100,
    borderRadius: 10,
  },
  margin4: {
    margin: 10,
  },
  container: {
    marginHorizontal: 15,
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
    ...Shadow,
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
  searchicons: {
    marginHorizontal: 7,
  },
  rowtextinput: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '98%',
  },
  center: {
    alignItems: 'center',
  },
  categoryIcon: {
    backgroundColor: Color.purple,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    justifyContent: "center",
    height: 49,
    width: "15%",
    elevation: 5,
    alignItems: "center",
    marginRight: 17,
  },

});

export default AddMyReminders;
