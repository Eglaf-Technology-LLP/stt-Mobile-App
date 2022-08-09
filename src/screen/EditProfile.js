/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  RefreshControl
} from 'react-native';
import moment from 'moment';

import { ScrollView } from 'react-native-gesture-handler';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import { SIZES, Color } from '../constants/Constants';
// icon
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ripple from 'react-native-material-ripple';
import { Dropdown } from 'react-native-element-dropdown';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { BottomSheet } from 'react-native-btr';
import ImagePicker from 'react-native-image-crop-picker';
// components
import { LeftIconButton } from '../components/Button';
import { Button } from 'react-native-paper';
import { Provider } from 'react-native-paper';
import { baseURL } from "../../config";
import { useSelector, useDispatch } from 'react-redux';
import Loader from '../components/Loader';
import { updateUserDetails, getUserDetail } from '../app/Api/Setting/api'

const data = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
];

const EditProfile = ({ route, navigation }) => {
  const [Userid, setUserid] = useState(route.params.Userid);
  const dispatch = useDispatch();
  const backButtonClick = () => {
    navigation.goBack()
  }
  // BottomSheet
  const [visible, setVisible] = useState(false);
  function toggle() {
    setVisible(visible => !visible);
  }
  // IMAGE
  const takePhotoFromCamera = () => {
    ImagePicker.openCamera({
      compressImageMaxWidth: 300,
      compressImageMaxHeight: 300,
      cropping: true,
      compressImageQuality: 0.7,
    }).then(image => {
      console.log(image);
      // setImage(image.path);
      // this.bs.current.snapTo(1);
    });
  };

  const choosePhotoFromLibrary = () => {

    ImagePicker.openPicker({
      multiple: true,
      compressImageQuality: 0.5,
    }).then(async images => {
      const result = [];

      for await (const image of images) {
        const img = await ImagePicker.openCropper({
          mediaType: 'photo',
          path: image.path,
          width: 300,
          height: 300,
        });
        result.push(img.path);
      }

      return result;
    });
  };
  //   IAMGE
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const { user } = useSelector(state => state.userReducer);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [ProfilefName, setProfilefName] = useState('')
  const [ProfilelName, setProfilelName] = useState('')
  const [ProfileEmail, setProfileEmail] = useState('')
  const [ContactNumber, setContactNumber] = useState('')
  const [Datefinal, setDateFinal] = useState(new Date())
  const [userDetails, setUserDetails] = useState('')
  // DatePicker
  const [DateObj, setDate] = React.useState(
    moment(new Date()).format('DD-MM-YYYY'),
  );
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };
  useEffect(() => {
    GetUserDetails();
    const unsubscribe = navigation.addListener('focus', () => {
      GetUserDetails();
    });

    return unsubscribe;
    //GetProductList();
  }, []);
  const cleremodel = () => {
    setContactNumber('');
    setProfileEmail('');
    setProfilefName('');
    setProfilelName('')
  }
  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  const handleConfirm = date => {
    setDate(moment(date).format('YYYY-MM-DD'));
    hideDatePicker();
    setDateFinal(date)
    console.log('final', Datefinal)
  };
  const GetUserDetails = () => {
    setUserDetails('');
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      console.log("user=>", user?.id)
      getUserDetail(user?.id, user?.id, "")
        .then((res) => {
          SetIsRefresh(false)
          setViewLoading(false);
          // console.log("User-Details", res.data)
          setUserDetails(res.data);
          setProfilefName(res.data?.name)
          setProfilelName(res.data?.lastName)
          setProfileEmail(res.data?.email)
          setContactNumber(res.data?.contactNo)
          setDate(moment(res.data?.dob).format('DD-MM-YYYY'))
          setValue(res.data?.gender)
          console.log('setUserDetails', userDetails)
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setUserDetails('');
          console.log("My Stuff=>", err)
        })
    }
    else {
      GetUserDetails(false);
      SetIsRefresh(false)
    }
  }
  const EditUserProfile = () => {
    console.log("364")
    setViewLoading(true)
    if (user !== null && user !== "" && user !== undefined) {
      var EditProfileModel = {
        "_id": user?.id,
        // "userCompanyID": user?.id,
        "name": ProfilefName,
        "lastName": ProfilelName,
        "email": ProfileEmail,
        "contactNo": ContactNumber,
        "dob": Datefinal,
        "gender": value,
        'UUID': '123'
      }
      console.log("407=>", EditProfileModel)
    }
    updateUserDetails(user?.id, EditProfileModel, user?.id, "")
      .then((res) => {
        console.log("updatemy res.data", res.data)
        if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
          cleremodel()
          setViewLoading(false)
          navigation.navigate('Profile');
          // mapDispatchToProps({ user: res.data });
          console.log('PraveenUpadhyay', user)
        }
        else {
          setViewLoading(false);
        }

      })
      .catch((err) => {
        console.log(err)
      })

  }
  const mapDispatchToProps = (value) => {
    dispatch({ type: 'update_redux', payload: value });
  };
  //   useEffect(() => {
  //     // console.log("ShowSlider " , showSlider)
  //     console.log("user " , user)
  //     if (user) {
  //         navigation.navigate('Profile')
  //     }
  //     else {
  //         // setShowSlider(true)
  //     }
  // }, [])
  // console.log('Users=>', user)
  const onchangeProfilefName = (e) => {
    setProfilefName(e);
  }
  const onchangeProfilelName = (e) => {
    setProfilelName(e);
  }
  const onchangeEmail = (e) => {
    setProfileEmail(e);
  }
  const onchangeContactNumber = (e) => {
    setContactNumber(e);
  }
  // End DatePicker
  const onRefresh = React.useCallback(() => {
    SetIsRefresh(true)
    // GetProductDetlis(ProductID)
    GetUserDetails()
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
        <View style={styles.header}>
          <Ripple
            style={styles.backarrow}
            onPress={backButtonClick}>
            <AntDesign name="arrowleft" size={21} color="black" />
          </Ripple>
          <View>
            <Text style={styles.icontext}>Profile </Text>
          </View>
          <View style={styles.searchicons}>
            <TouchableOpacity></TouchableOpacity>
          </View>
        </View>
        <View styles={styles.FormView}>
          <View style={styles.ColInput1}>
            <View style={styles.Textbox2}>
              <Image
                source={require('../assets/Images/profile-2.jpg')}
                style={styles.mainimg}
              />
              <TouchableOpacity onPress={toggle} style={styles.iconcontainer}>
                <Ionicons name="camera" size={21} color={Color.white} />
              </TouchableOpacity>
            </View>
          </View>

          <BottomSheet
            visible={visible}
            onBackButtonPress={toggle}
            onBackdropPress={toggle}>
            <View style={styles.bottomsheet}>
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.text6}>Upload Photo</Text>
                {/* <Text style={styles.panelSubtitle}>Choose Your Profile Picture</Text> */}
              </View>
              <Button
                mode="contained"
                onPress={takePhotoFromCamera}
                color="#01337C"
                labelStyle={{ color: 'white', fontSize: 15 }}
                style={styles.button1}
                contentStyle={{ paddingVertical: 4 }}>
                Take Photo
              </Button>
              <Button
                mode="contained"
                onPress={choosePhotoFromLibrary}
                color="#01337C"
                labelStyle={{ color: 'white', fontSize: 15 }}
                style={styles.button1}
                contentStyle={{ paddingVertical: 4 }}>
                Choose from Library
              </Button>
              <Button
                mode="contained"
                color="#01337C"

                labelStyle={{ color: 'white', fontSize: 15 }}
                style={styles.button1}
                contentStyle={{ paddingVertical: 4 }}>
                Cancel
              </Button>
            </View>
          </BottomSheet>
          <View styles={styles.ColInput}>
            <Text style={styles.labelInput}>First Name </Text>
            <TextInput
              placeholder="Enter your First Name"
              style={styles.Textbox}
              value={ProfilefName}
              onChangeText={(e) => { onchangeProfilefName(e) }}
            />
          </View>
          <View styles={styles.ColInput}>
            <Text style={styles.labelInput}>Last Name</Text>
            <TextInput
              placeholder="Enter your Last Name"
              style={styles.Textbox}
              value={ProfilelName}
              onChangeText={(e) => { onchangeProfilelName(e) }}
            />
          </View>
          <View styles={styles.ColInput}>
            <Text style={styles.labelInput}>Gender</Text>
            <View style={styles.SelectBox}>
              <View style={styles.container}>
                <Dropdown
                  style={styles.Textbox}
                  //   style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={data}
                  search={false}
                  maxHeight={110}
                  labelField="label"
                  valueField="value"
                  placeholder={!isFocus ? 'Select item' : '...'}
                  searchPlaceholder="Search..."
                  value={value}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={item => {
                    setValue(item.value);
                    setIsFocus(false);
                  }}
                />
              </View>
            </View>
          </View>
          <View styles={styles.ColInput}>
            <Text style={styles.labelInput}>Email</Text>
            <TextInput placeholder="Enter your Email"
              style={styles.Textbox}
              value={ProfileEmail}
              onChangeText={(e) => { onchangeEmail(e) }}
            />
          </View>
          {/* <View styles={styles.ColInput}>
            <Text style={styles.labelInput}>Your BirthDate</Text>

            <View style={styles.Textbox1}>
              <TextInput editable={false} value={DateObj} />
              <Ripple
                rippleColor={Color.gray}
                rippleSize={200}
                style={styles.ripple}
                onPress={openDatePicker}>
                <AntDesign name="calendar" size={21} color={Color.black} />
              </Ripple>
            </View>
            <DatePicker
              isVisible={showDatePicker}
              mode={'single'}
              onCancel={onCancel}
              format="YYYY-MM-DD"
              maximumDate={new Date()}
              minimumDate={new Date()}
              onConfirm={onConfirm}
            />
          </View> */}
          <View styles={styles.ColInput}>
            <Text style={styles.labelInput}>Your BirthDate</Text>

            <View style={styles.Textbox1}>
              <TextInput editable={false} value={DateObj} />
              <Ripple
                rippleColor={Color.gray}
                rippleSize={200}
                style={styles.ripple}
                onPress={showDatePicker}>
                <AntDesign name="calendar" size={18} color={Color.white} />
              </Ripple>
            </View>
            <DateTimePickerModal
              isVisible={isDatePickerVisible}
              mode="date"
              locale="en_GB"
              onConfirm={handleConfirm}
              onCancel={hideDatePicker}
            />
          </View>
          <View styles={styles.ColInput}>
            <Text style={styles.labelInput}>Phone Number</Text>
            <TextInput
              placeholder="Enter your Phone Number"
              style={styles.Textbox}
              value={ContactNumber}
              onChangeText={(e) => { onchangeContactNumber(e) }}
            />
          </View>
          <View style={styles.btnrow}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Save'}
                onPress={EditUserProfile}
                color={Color.white}
                backgroundColor={Color.themeColor}
              />
            </View>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Discard'}
                onPress={() => navigation.navigate('Profile', {})}
                color={Color.themeColor}
                backgroundColor={Color.white}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  iconcontainer: {
    backgroundColor: Color.themeColor,
    position: 'absolute',
    padding: 10,
    borderRadius: 50,
    right: 0,
    elevation: 5,
    bottom: 10,
  },
  mainimg: {
    height: 130,
    width: 130,
    borderRadius: 100,
  },
  Textbox2: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    marginBottom: 10,
    height: 140,
    width: 140,
    borderRadius: 100,
  },
  labelInput1: {
    color: Color.black,
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    marginLeft: 20,
  },
  ColInput1: {
    alignItems: 'center',
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  Textbox1: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    marginBottom: 10,
    height: 140,
    width: 140,
    borderRadius: 100,
  },
  btnrow: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'center',
    marginBottom: 10,
  },
  buttonContainer: {
    width: '25%',
    marginHorizontal: 7,
  },
  ripple: {
    height: 35,
    width: 35,
    borderRadius: 50,
    backgroundColor: Color.themeColor,
    elevation: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Textbox1: {
    marginHorizontal: 17,
    marginVertical: 5,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    elevation: 2,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 1,
    paddingBottom: 1,
    width: '90%',
    color: Color.black,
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
    marginHorizontal: 17,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
    width: '90%',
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
export default EditProfile;
