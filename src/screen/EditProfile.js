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
  RefreshControl,
  Platform,
  KeyboardAvoidingView
} from 'react-native';
import moment from 'moment';
import { dynamicSize } from '../constants/Responsive';

import { ScrollView } from 'react-native-gesture-handler';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import { SIZES, Color, Shadow, numberoftext } from '../constants/Constants';
// icon
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ripple from 'react-native-material-ripple';
import { Dropdown } from 'react-native-element-dropdown';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { BottomSheet } from 'react-native-btr';
import ImagePicker from 'react-native-image-crop-picker';
// components
import { LeftIconButton } from '../components/Button';
import { Button } from 'react-native-paper';
import { baseURL } from "../../config";
import { useSelector, useDispatch } from 'react-redux';
import Loader from '../components/Loader';
import { updateUserDetails, getUserDetail } from '../app/Api/Setting/api'
import { uploadFiles } from '../app/Api/OtherApi/api'
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import Pressable from 'react-native/Libraries/Components/Pressable/Pressable';
import { checkArticleProductSavingCount, checkStorage } from '../app/Api/PackagesApi/api';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const data = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
];

const EditProfile = ({ route, navigation }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);
  const [ProfileImage, setProfileImage] = useState(user?.profilePicture);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [value, setValue] = useState(user?.gender);
  const [isFocus, setIsFocus] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [ProfilefName, setProfilefName] = useState(user?.name)
  const [ProfilelName, setProfilelName] = useState(user?.lastName)
  const [ProfileEmail, setProfileEmail] = useState(user?.email)
  const [ContactNumber, setContactNumber] = useState(user?.contactNo)
  const [ProfilefNameError, setProfilefNameError] = useState('')
  const [ProfilelNameError, setProfilelNameError] = useState('')
  const [ContactNumberError, setContactNumberError] = useState('')
  const [Datefinal, setDateFinal] = useState(new Date(user?.dob))
  const [userDetails, setUserDetails] = useState('')
  // DatePicker
  const [DateObj, setDate] = React.useState(
    moment(new Date(user?.dob)).format('DD-MM-YYYY'),
  );
  const toggle = () => {
    setVisible(visible => !visible);
  }
  const backButtonClick = () => {
    navigation.goBack()
  }
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };
  const onchangeProfilefName = (e) => {
    setProfilefName(e);
    setProfilefNameError('')
  }
  const onchangeProfilelName = (e) => {
    setProfilelName(e);
    setProfilelNameError('')
  }
  const onchangeEmail = (e) => {
    setProfileEmail(e);
  }
  const onchangeContactNumber = (e) => {
    setContactNumberError('')
    // const reg = /^[0]?[789]\d{9}$/;
    let reg = /^[0-9]+$/;
    if (reg.test(e) === false) {
      setContactNumberError("Please Enter Valid Number")
      setContactNumber(e)
    }
    else {
      setContactNumber(e);
    }
    // setContactNumber(e);
  }
  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };
  // useEffect(() => {
  //   GetUserProfileDetails();
  //   const unsubscribe = navigation.addListener('focus', () => {
  //     GetUserProfileDetails();
  //   });

  //   return unsubscribe;
  //   //GetProductList();
  // }, []);
  const cleremodel = () => {
    setContactNumber('');
    setProfileEmail('');
    setProfilefName('');
    setProfilelName('')
  }
  const handleConfirm = date => {
    hideDatePicker();
    setDate(moment(date).format('DD-MM-YYYY'));
    setDateFinal(date)
    console.log('final', Datefinal)
  };
  const EditUserProfile = () => {
    console.log("364")
    let retval = true;
    if (ProfilefName === null || ProfilefName === undefined || ProfilefName === "") {
      setProfilefNameError('Please Enter Your First Name')
      retval = false;
    }
    // if (ProfilelName === null || ProfilelName === undefined || ProfilelName === "") {
    //   setProfilelNameError('Please Enter Your Last Name')
    //   retval = false;
    // }
    // if (ContactNumber === null || ContactNumber === undefined || ContactNumber === "") {
    //   setContactNumberError('Please Enter Contact Number')
    //   retval = false;
    // }
    if (retval === true) {
      if (user !== null && user !== "" && user !== undefined) {
        setViewLoading(true)
        var EditProfileModel = {
          "_id": user?.id,
          "name": ProfilefName,
          "lastName": ProfilelName,
          "email": ProfileEmail,
          "contactNo": ContactNumber,
          "dob": Datefinal,
          "gender": value,
          'UUID': '123',
          "isPublishedLogo": true,
        }
        console.log("407=>", EditProfileModel)
      }
      updateUserDetails(user?.id, EditProfileModel, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("updatemy res.data", res.data)
          if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
            setViewLoading(false)
            fileUploadLablePost(res.data?._id)
          }
          else {
            setViewLoading(false);
          }

        })
        .catch((err) => {
          console.log(err)
        })
    }
  }
  //Image Uploading Start
  const takePhotoFromCamera = () => {
    ImagePicker.openCamera({
      compressImageMaxWidth: 300,
      compressImageMaxHeight: 300,
      cropping: true,
      compressImageQuality: 0.7,
      includeBase64: true,
    }).then(image => {
      // console.log(image);
      setProfileImage(image);
      setVisible(false)
      // this.bs.current.snapTo(1);
    }).catch(error => {
      setVisible(false)
      console.log("error:-", error)
    });
  };
  const choosePhotoFromLibrary = () => {

    ImagePicker.openPicker({
      // multiple: true,
      compressImageQuality: 0.5,
      mediaType: 'photo',
      includeBase64: true,
    }).then(async images => {
      // const result = [];
      // for await (const image of images) {
      //   const img = await ImagePicker.openCropper({
      //     mediaType: 'photo',
      //     path: image.path,
      //     width: 300,
      //     height: 300,
      //     data:image.data
      //   });
      //   result.push(img.path);
      // }
      setProfileImage(images);
      setVisible(false)
    }).catch(error => {
      setVisible(false)
      console.log("error:-", error)
    });
  };
  const fileUploadLablePost = (LabelIDObj) => {
    console.log('LabelIDObj', LabelIDObj)
    let temp = []
    if (ProfileImage.data !== null && ProfileImage.data !== undefined && ProfileImage.data !== "") {
      let tep = {
        'path': ProfileImage.path,
        'sourceURL': ProfileImage.path,
        'data': ProfileImage.data,
        'size': ProfileImage?.size
      }
      temp.push(tep)
      let UploadModel = {
        'TargetID': LabelIDObj,
        'TargerType': 'profileimage',
        'FileList': temp,
        'FilePathList': []
      }
      let jsonStrigyfimodel = JSON.stringify(UploadModel)
      uploadFiles(jsonStrigyfimodel, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          if (res?.data.responseType === 'Success') {
            GetUserDetails();
          }
          else if (res?.data.responseType === 'Storage Error') {
            alert(res?.data.message)
          }
        }).catch(() => {

        })
    }
    else {
      GetUserDetails();
    }
  }
  const GetUserDetails = () => {
    setUserDetails('');
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      console.log("user=>", user?.id)
      getUserDetail(user?.id, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          SetIsRefresh(false)
          setViewLoading(false);
          console.log('resData', res.data)
          mapDispatchToProps({ user: res.data })
          navigation.push('Profile');
          cleremodel();
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setUserDetails('');
          console.log("My Stuff=>", err)
        })
    }
  }
  const mapDispatchToProps = (value) => {
    dispatch({ type: 'update_redux', payload: value });
  };
  //Image Uploading End
  // const onRefresh = React.useCallback(() => {
  //   SetIsRefresh(true)
  //   // GetProductDetlis(ProductID)
  //   // GetUserDetails()
  // }, []);

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{ paddingBottom: getBottomSpace() }}>
        <Loader visible={viewLoading} />
        <ScrollView
        // refreshControl={
        //   <RefreshControl
        //     // enabled={true}
        //     refreshing={isRefresh}
        //     onRefresh={onRefresh}
        //   />
        // }
        >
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
                {/* <Image
                source={require('../assets/Images/profile-2.jpg')}
                style={styles.mainimg}
              /> */}
                {ProfileImage.data === null || ProfileImage.data === undefined || ProfileImage.data === "" ?
                  <Image
                    source={{ uri: baseURL + ProfileImage }}
                    style={styles.mainimg}
                  />
                  : <Image
                    source={{ uri: Platform.OS === 'ios' ? item.sourceURL : ProfileImage.path }}
                    style={styles.mainimg}
                  />
                }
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
                maxLength={30}
                placeholder="Please Enter Your First Name"
                style={styles.Textbox}
                value={ProfilefName}
                onChangeText={(e) => { onchangeProfilefName(e) }}
              />
              <Text style={{ ...numberoftext, right: 10 }}>{ProfilefName.length}/30</Text>
            </View>
            {ProfilefNameError.length > 0 && <Text style={styles.errorText}>{ProfilefNameError}</Text>}
            <View styles={styles.ColInput}>
              <Text style={styles.labelInput}>Last Name</Text>
              <TextInput
                maxLength={30}
                placeholder="Please Enter Your Last Name"
                style={styles.Textbox}
                value={ProfilelName}
                onChangeText={(e) => { onchangeProfilelName(e) }}
              />
              <Text style={{ ...numberoftext, right: 10 }}>{ProfilelName.length}/30</Text>
            </View>
            {ProfilelNameError.length > 0 && <Text style={styles.errorText}>{ProfilelNameError}</Text>}
            <View styles={styles.ColInput}>
              <Text style={styles.labelInput}>Gender</Text>
              <View style={styles.SelectBox}>
                <View style={styles.container}>
                  <Dropdown
                    style={[styles.Textbox, { paddingVertical: 8 }]}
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
                    placeholder={!isFocus ? 'Select gender' : '...'}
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
              <TextInput placeholder="Please Enter Your Email"
                style={styles.Textbox}
                editable={false}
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
              <Text style={styles.labelInput}>Birth date</Text>
              <Pressable onPress={showDatePicker}>
                <View style={styles.Textbox1}>
                  <TextInput style={{ color: Color.black, }} editable={false} value={DateObj} />
                  <Ripple
                    rippleColor={Color.gray}
                    rippleSize={200}
                    style={styles.ripple}
                    onPress={showDatePicker}>
                    <AntDesign name="calendar" size={18} color={Color.white} />
                  </Ripple>
                </View>
              </Pressable>
              <DateTimePickerModal
                date={moment(Datefinal).format('YYYY-MM-DD') === "0001-01-01" ? new Date() : new Date(Datefinal)}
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
                maxLength={14}
                placeholder="Please Enter Contact Number"
                style={styles.Textbox}
                value={ContactNumber}
                // keyboardType = 'phone-pad'
                keyboardType='number-pad'
                // keyboardType = 'decimal-pad'
                onChangeText={(e) => { onchangeContactNumber(e) }}
              />
            </View>
            {ContactNumberError.length > 0 && <Text style={styles.errorText}>{ContactNumberError}</Text>}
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
                  onPress={() => navigation.push('Profile', {})}
                  color={Color.themeColor}
                  backgroundColor={Color.white}
                />
              </View>
            </View>
          </View>
        </ScrollView>
        <Height height={50} />
      </KeyboardAwareScrollView>
      <MainTabScreen active='home' />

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
  // Textbox1: {
  //   backgroundColor: 'white',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   elevation: 2,
  //   marginBottom: 10,
  //   height: 140,
  //   width: 140,
  //   borderRadius: 100,
  // },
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
    // elevation: 1,
    ...Shadow,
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
    borderRadius: 10,
    paddingVertical: Platform.OS === 'ios' ? 10 : 1,
    ...Shadow,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    width: '90%',
    color: Color.black,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
    marginLeft: 18,
    marginVertical: 4,
    alignContent: 'center',
  },
  errorText: {
    color: Color.red,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
    marginLeft: 15,
    marginVertical: 4,
    alignContent: 'center',
  },
  Textbox: {
    // marginHorizontal: 17,
    // marginVertical: 5,
    // paddingHorizontal: 10,
    // alignContent: 'center',
    // backgroundColor: 'white',
    // borderRadius: 10,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    // paddingHorizontal: 20,
    // fontSize: 14,
    // fontFamily: 'Poppins-Medium',
    // paddingTop: 10,
    // paddingBottom: 10,
    width: '90%',
    color: Color.black,
    marginVertical: 5,
    alignSelf: 'center',
    backgroundColor: Color.white,
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    paddingVertical: Platform.OS === 'android' ? 10 : 15,
    fontFamily: 'Poppins-Medium',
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
    marginRight: 20
  },
});
export default EditProfile;
