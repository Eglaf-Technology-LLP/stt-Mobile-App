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
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { MyReminderItem } from '../../components/SavedProductItem';
import Fabbutton from '../../components/Fabbutton';
import config from '../../../config';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import moment from 'moment';
import { Badge } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Dropdown } from 'react-native-element-dropdown';
// import DatePicker from 'react-native-neat-date-picker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
// Constants
import { Color, SIZES } from '../../constants/Constants';
import { useSelector } from 'react-redux';
import Loader from '../../components/Loader';
import { baseURL } from "../../../config";
import { getProductList, createReminder, updateReminder, getAlermDetails, getRemindertupeList } from '../../app/Api/MyReminderApi/api'
import Pressable from 'react-native/Libraries/Components/Pressable/Pressable';

const AddMyReminders = ({ navigation, route }) => {

  const [ProductList, setProductList] = useState([]);
  const [ProductID, setProductID] = useState(route.params.Productid);
  // console.log('ProductIdddgfh', ProductID);
  const [ReminderID, setReminderID] = useState(route.params.ReminderId);
  // console.log('ProductIdddgfh', ReminderID);
  const [ReminderDetails, setReminderDetails] = useState('');
  console.log('ReminderId=>', ReminderID)
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [value, setValue] = useState(ProductID);
  // console.log('value', value)
  const [isFocus, setIsFocus] = useState(false);
  const [RemindertypeList, setRemindertypeList] = useState([]);
 const [viewLoading, setViewLoading] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [name, setName] = useState('');
  console.log('setName', name)
  const [category, setCategory] = useState(ReminderDetails?.articleProductDetail?.categorydetail)
  const [ReminderTypeID, setReminderTypeID] = useState('');
  const [subcategory, setsubcategory] = useState(ReminderDetails?.articleProductDetail?.subCategoryDetail);
  const [alerm, setAlerm] = useState('')
  console.log('alerm', alerm)
  const [ProductImage, setProductImage] = useState('')
  // console.log('ProductImage',ProductImage)
  useEffect(() => {
    GetProductList();
    GetRemindertypeList();
    GetAlermDetails();
    const unsubscribe = navigation.addListener('focus', () => {
      GetProductList();
      GetRemindertypeList();
      GetAlermDetails();
    });

    return unsubscribe;
  }, []);
  const backButtonClick = () => {
    navigation.goBack()
  }
  const gotoAddNew = (ProductId) => {
    navigation.navigate('MyReminders', { ProductId });
  }
  const OnchangName = (e) => {
    setName(e);
  }
  const [DateObj, setDate] = React.useState(moment(new Date()).format('DD-MM-YYYY'));
  const [dateFinal, setdateFinal] = React.useState(
    moment(new Date()),
  );
  const [TimeObj, setTime] = React.useState(moment(new Date()).format('hh:mm'));
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };
  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  const showTimePicker = () => {
    setTimePickerVisibility(true);
  };
  const hideTimePicker = () => {
    setTimePickerVisibility(false);
  };
  const handleConfirm = date => {
    // console.log(date.getDate());
    setDate(moment(date).format('DD-MM-YYYY'));
    setdateFinal(date)
    hideDatePicker();
  };
  const handleTimeConfirm = Time => {
    setTime(moment(Time).format('hh:mm'));
    hideTimePicker();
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
          if (ReminderID === null || ReminderID === undefined || ReminderID === "") {
            setAlerm(res.data[0])
          }
        }
        else {
          setRemindertypeList([]);
        }
      })
      .catch((err) => {
        setViewLoading(false);
        SetIsRefresh(false)
        setRemindertypeList([]);
      })
  }
  const OnReminderClick = (ItemObj) => {
    // console.log('itemObg', ItemObj)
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
    debugger;
  }
  const GetProductList = () => {
    setProductList([]);
    if (user !== null && user !== "" && user !== undefined) {
      if (ReminderID === null || ReminderID === undefined || ReminderID === '') {
        // cleremodel()
        setViewLoading(true);
        getProductList(user?.id, auth0Tokeninfo?.accessToken)
          .then((res) => {
            if (res.data !== null && res.data !== undefined && res.data !== "") {
              // console.log("res.data=>", res.data)
              let temp = [];
              for (let index = 0; index < res.data?.length; index++) {
                const element = res.data[index];
                // console.log("Element", element)
                var tep = {
                  label: element.articleName,
                  value: element?._id,
                  category: element?.categorydetail,
                  subCategory: element.subCategoryDetail,
                  articlePics: element.articlePics
                }
                if (tep?.value === value) {
                  setProductImage(tep?.articlePics)
                  setName(tep?.label)
                  setCategory(tep?.category)
                  setsubcategory(tep?.subCategory)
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
            // console.log("My Stuff=>", err)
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
          "alarmTime": TimeObj,
          "repeatOptionDetail": alerm,
          "repeatOptionID": alerm?._id,
          "isAlarmSet":true
        }
        console.log("407=>", Articlemodel)
      }
      createReminder(Articlemodel, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // console.log("updatemy res.data", res.data)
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
          // console.log(err)
        })
    }

  }
  const UpdateReminder = () => {
    // console.log("364")
    setViewLoading(true)
    let retval = true;
    if (name === '' || name === undefined || name === undefined) {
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
          "alarmTime": TimeObj,
          "repeatOptionDetail": alerm,
          "repeatOptionID": alerm?._id,
          'UUID': '123',
          "isAlarmSet":true
        }
        // console.log("407=>", Articlemodel)
      }
      updateReminder(Articlemodel, user?.id, ReminderID, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // console.log("updatemy res.data", res.data)
          if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
            setViewLoading(false)
            backButtonClick();
          }
          else {
            setViewLoading(false);
          }
        })
        .catch((err) => {
          // console.log(err)
        })
    }

  }
  const GetAlermDetails = () => {
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      if (ReminderID !== null && ReminderID !== undefined && ReminderID !== "") {
        getAlermDetails(user?.id, ReminderID, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log('res=>gfdh=>', res?.data)
            setReminderDetails(res?.data)
            setName(res?.data?.name)
            setCategory(res?.data?.articleProductDetail?.categorydetail)
            setsubcategory(res?.data?.articleProductDetail?.subCategoryDetail)
            setTime(res?.data?.alarmTime)
            setDate(moment(res?.data?.alarmDate).format('DD-MM-YYYY'))
            setdateFinal(res?.data?.alarmDate)
            setAlerm(res?.data?.repeatOptionDetail)
          })
          .catch((error) => {
            console.log('error=>', error?.data)
          })
      }

    }
  }
  const onRefresh = React.useCallback(() => {
    GetProductList();
    GetRemindertypeList();
    GetAlermDetails();
  }, []);
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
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
                {/* <View > */}
                <View style={styles.dealImagecontainer}>
                  <Image
                    source={{ uri: baseURL + ProductImage }}
                    style={styles.dealImage}
                  />
                </View>
                {/* <Text style={styles.prodname}>Parkash dhabi</Text> */}
                {/* <Text style={styles.prodname}>{ReminderID?.articleProductDetail.articleName}</Text> */}
              </View>
              // </View>
              : <View style={{ alignItems: 'center' }}>
                {/* <View style={styles.flex2}> */}
                <View style={styles.dealImagecontainer}>
                  <Image
                    source={{ uri: config.contentUrl.concat("", ReminderDetails?.articleProductDetail?.articlePics) }}
                    style={styles.dealImage}
                  />
                </View>
                {/* <Text style={styles.prodname}>Parkash dhabisdhfdifhgdsfghdfhjdgfljdlgfhldgllh</Text> */}
                <Text style={styles.prodname}>{ReminderDetails?.articleProductDetail?.articleName}</Text>
              </View>

              // </View>
            }
            {ReminderID === null || ReminderID === undefined || ReminderID === "" ?
              <View styles={styles.ColInput}>
                <Text style={styles.labelInput}>Select Product</Text>
                <Dropdown
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={ProductList}
                  search={true}
                  maxHeight={400}
                  labelField="label"
                  valueField="value"
                  placeholder={!isFocus ? 'Select item' : '...'}
                  searchPlaceholder="Search..."
                  value={value}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={item => {
                    // console.log("Praveen Item =>", item)
                    setValue(item.value)
                    setName(item?.label)
                    setCategory(item?.category)
                    setsubcategory(item?.subCategory)
                    setProductImage(item?.articlePics)
                    setIsFocus(false);
                  }}
                />
              </View>
              : <></>}
            {ReminderID !== null && ReminderID !== undefined && ReminderID !== "" ?
              <View>
                <View styles={styles.ColInput}>
                  <Text style={styles.labelInput}>Add Name</Text>
                  <TextInput
                    // editable={false}
                    placeholder="Add Name"
                    value={name}
                    onChangeText={(e) => { OnchangName(e) }}
                    style={styles.Textbox} />
                </View>
                <View styles={styles.ColInput}>
                  <Text style={styles.labelInput}>Category</Text>
                  <TextInput
                    editable={false}
                    placeholder="Category"
                    value={category?.name + '/' + subcategory?.name}
                    style={styles.Textbox} />
                </View>
              </View>
              : value !== null && value !== undefined && value !== '' ?
                <View>
                  <View styles={styles.ColInput}>
                    <Text style={styles.labelInput}>Add Name</Text>
                    <TextInput
                      // editable={false}
                      placeholder="Add Name"
                      value={name}
                      onChangeText={(e) => { OnchangName(e) }}
                      style={styles.Textbox} />
                  </View>
                  <View styles={styles.ColInput}>
                    <Text style={styles.labelInput}>Category</Text>
                    <TextInput
                      editable={false}
                      placeholder="Category"
                      value={category?.name + '/' + subcategory?.name}
                      style={styles.Textbox} />
                  </View>
                </View>
                : <View>
                  <View styles={styles.ColInput}>
                    <Text style={styles.labelInput}>Add Name</Text>
                    <TextInput
                      // editable={false}
                      placeholder="Add Name"
                      // value={name}
                      // onChangeText={(e) => { OnchangName(e) }}
                      style={styles.Textbox} />
                  </View>
                  <View styles={styles.ColInput}>
                    <Text style={styles.labelInput}>Category</Text>
                    <TextInput
                      editable={false}
                      placeholder="Category"
                      // value={category?.name + '/' + subcategory?.name}
                      style={styles.Textbox} />
                  </View>
                </View>}


            <View>
              <Text style={styles.labelInput}>Select Date</Text>
              <Pressable onPress={showDatePicker}>
                <View style={styles.Textbox1}>
                  <TextInput editable={false} value={DateObj} />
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
                isVisible={isDatePickerVisible}
                mode="date"
                locale="en_GB"
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
              />
            </View>
            <View>
              <Text style={styles.labelInput}>Select Time</Text>
              <Pressable onPress={showTimePicker}>
                <View style={styles.Textbox1}>

                  <TextInput editable={false} value={TimeObj} />
                  <Ripple
                    rippleColor={Color.gray}
                    rippleSize={200}
                    style={styles.clockripple}
                    onPress={showTimePicker}>
                    <AntDesign name="clockcircleo" size={18} color={Color.white} />
                  </Ripple>
                </View>
              </Pressable>
              <DateTimePickerModal
                isVisible={isTimePickerVisible}
                mode="time"
                onConfirm={handleTimeConfirm}
                onCancel={hideTimePicker}
              />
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
                          disabled={itemsObj1.isDefault === true}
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
                  //   navigation.navigate('AddNew', {});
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
    </SafeAreaView >
  );
};
const styles = StyleSheet.create({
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
    width: '25%',
    marginHorizontal: 7,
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
    paddingHorizontal: 15,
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
    paddingHorizontal: 15,
    borderRadius: 50,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 2 : 2,
    elevation: Platform.OS === 'android' ? 3 : 3,
    marginRight: 10,
    marginBottom: 20,
  },
  ripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    backgroundColor: Color.themeColor,
    flexDirection: 'row',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    backgroundColor: Color.themepink,
    flexDirection: 'row',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  Textbox1: {
    paddingHorizontal: 10,
    alignContent: 'center',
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
    alignSelf: 'center',
    width: '95%',
    color: Color.black,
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
    borderRadius: 6,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 7,
    paddingBottom: 7,
    width: '95%',
    color: Color.black,
  },
  Textbox: {
    paddingHorizontal: 10,
    alignContent: 'center',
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
    alignSelf: 'center',
    justifyContent: "space-between",
    flexDirection: "row",
    fontFamily: 'Poppins-Medium',

    width: '95%',
    color: Color.black,
  },
  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
  },
  prodname: {
    flex: 1,
    flexWrap: "wrap",
    fontSize: 18,
    color: 'black',
    fontFamily: 'Poppins-Medium',
  },
  dealImagecontainer: {
    height: 100,
    width: 100,
    backgroundColor: 'white',
    borderRadius: 10,
    marginRight: 30,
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
  searchicons: {
    marginHorizontal: 7,
  },
});

export default AddMyReminders;
