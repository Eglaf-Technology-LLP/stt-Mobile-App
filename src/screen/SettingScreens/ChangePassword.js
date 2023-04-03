import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Pressable,
  ToastAndroid
} from 'react-native';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import Ripple from 'react-native-material-ripple';
import Toast from 'react-native-root-toast';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useSelector, useDispatch } from 'react-redux';
import { changePassword, getUserDetail } from '../../app/Api/Setting/api';
import Loader from '../../components/Loader';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';

const ChangePassword = ({ navigation }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // console.log('Userpdg', user)
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [isModalVisible, setModalVisible] = useState(false);
  const [OldPassword, setOldPassword] = useState('')
  const [NewPassword, setNewPassword] = useState('')
  const [secureTextEntryNewPassword, setsecureTextEntryNewPassword] = useState(true)
  const [secureTextEntryConfrmPassword, setsecureTextEntryConfrmPassword] = useState(true)

  const [ConfrmPassword, setConfrmPassword] = useState('')
  const [OldPasswordError, setOldPasswordError] = useState('')
  const [NewPasswordError, setNewPasswordError] = useState('')
  const [ConfrmPasswordError, setConfrmPasswordError] = useState('')
  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const onchangeOldPassword = (e) => {
    setOldPassword(e);
    setOldPasswordError('')
  }
  const onchangeNewPassword = (e) => {
    setNewPassword(e);
    setNewPasswordError('')
    setConfrmPasswordError('')
  }
  const onchangeConfrmPassword = (e) => {
    setConfrmPassword(e);
    setConfrmPasswordError('')
  }
  const ChangePassword = () => {
    console.log("364")
    let retval = true;
    // if ((OldPassword === null || OldPassword === undefined || OldPassword === "") || (OldPassword !== user?.password)) {
    //   setOldPasswordError('Please Enter Correct Password')
    //   retval = false;
    // }
    if (NewPassword === null || NewPassword === undefined || NewPassword === "") {
      setNewPasswordError('Please Enter New Passwords')
      retval = false;
      return;
    }
    if (ConfrmPassword === null || ConfrmPassword === undefined || ConfrmPassword === "") {
      setConfrmPasswordError('Please Enter Confirm Password')
      retval = false;
      return;
    }
    else {
      if (ConfrmPassword !== NewPassword) {
        setConfrmPasswordError('Plese Enter Confirm Password Same as New Password')
        retval = false;
        return;
      }
    }

    if (retval === true) {
      if (user !== null && user !== "" && user !== undefined) {
        setViewLoading(true)
        var ChangePasswordModel = {
          "_id": user?.id,
          "Password": NewPassword,
        }
        console.log("407=>", ChangePasswordModel)
      }
      changePassword(user?.id, ChangePasswordModel, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("updatemy res.data", res.data)
          if (res.data) {
            if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
              // ToastAndroid.show("Your passwpord is updated", ToastAndroid.LONG);
              "ios" === Platform.OS ? Toast.show('Your passwpord is updated', Toast.LONG) : ToastAndroid.show('Your passwpord is updated', ToastAndroid.LONG);
              setViewLoading(false)
              setNewPassword('')
              setConfrmPassword('');
            }
            else {
              setViewLoading(false);
              // ToastAndroid.show("Your passwpord not updated", ToastAndroid.LONG);
              "ios" === Platform.OS ? Toast.show('Your password not updated', Toast.LONG) : ToastAndroid.show('Your password not updated', ToastAndroid.LONG);

            }
          }
          else {
            setViewLoading(false);
            // ToastAndroid.show("Your passwpord not updated", ToastAndroid.LONG);
            "ios" === Platform.OS ? Toast.show('Your password not updated', Toast.LONG) : ToastAndroid.show('Your password not updated', ToastAndroid.LONG);
          }

        })
        .catch((err) => {

          console.log("err=>", err)
        })
    }
  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <Loader visible={viewLoading} />
      <ScrollView>
        <View style={styles.header}>
          <Ripple
            style={styles.backarrow}
            onPress={backButtonClick}>
            <AntDesign name="arrowleft" size={21} color={Color.black} />
          </Ripple>
          <View>
            <Text style={styles.icontext}>Change Password</Text>
          </View>
          <View style={styles.searchicons}>
            <TouchableOpacity></TouchableOpacity>
          </View>
        </View>
        <View>
          {/* <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Old Password</Text>
            <TextInput
              placeholder="Enter Old Password"
              style={styles.Textbox}
              value={OldPassword}
              onChangeText={(e) => { onchangeOldPassword(e) }}
            />
          </View>
          {OldPasswordError.length > 0 && <Text style={styles.errorText}>{OldPasswordError}</Text>} */}

          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Set a New Password</Text>
            <View style={styles.newpassword}>
              <TextInput
                placeholder="Enter New Password"
                autoCorrect={false}
                autoCapitalize="none"
                textContentType="newPassword"
                secureTextEntry={secureTextEntryNewPassword}
                style={styles.iconinput}
                value={NewPassword}
                enablesReturnKeyAutomatically
                onChangeText={(e) => { onchangeNewPassword(e) }}
              />
              {
                (secureTextEntryNewPassword === true) ?
                  <Pressable onPress={(e) => { setsecureTextEntryNewPassword(false) }} style={styles.eyeutton}>
                    <FontAwesome name="eye-slash" size={21} color={Color.black} />
                  </Pressable>

                  :
                  <Pressable onPress={(e) => { setsecureTextEntryNewPassword(true) }} style={styles.eyeutton}>
                    <FontAwesome name="eye" size={21} color={Color.black} />
                  </Pressable>

              }
            </View>
          </View>
          {NewPasswordError.length > 0 && <Text style={styles.errorText}>{NewPasswordError}</Text>}
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Confirm Password</Text>
            <TextInput
              placeholder="Enter Confirm Password"
              style={styles.Textbox}
              value={ConfrmPassword}
              onChangeText={(e) => { onchangeConfrmPassword(e) }}
            />
          </View>
          {ConfrmPasswordError.length > 0 && <Text style={styles.errorText}>{ConfrmPasswordError}</Text>}
          <View style={styles.ColInput1}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Save Change'}
                onPress={ChangePassword}
                color={Color.white}
                backgroundColor={Color.themeColor}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <Height height={50} />
      <MainTabScreen active='home' />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  eyeutton: {
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  iconinput: {
    flex: 1,
  },
  newpassword: {
    // backgroundColor: 'white',
    // width: '100%',
    // borderRadius: 8,
    paddingHorizontal: 5,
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
    lineHeight: 24,
    fontFamily: 'Poppins-Medium',
    width: '95%',
    justifyContent: 'space-between',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',


  },
  textArea: {
    backgroundColor: 'white',
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    borderRadius: 4,
    marginHorizontal: 17,
    paddingHorizontal: 10,
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    elevation: 2,
    width: '90%',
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
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
  },
  qrbackground: {
    backgroundColor: Color.white,
    height: 170,
    width: 170,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    elevation: 1,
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
  btnrow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  buttonContainer3: {
    width: '30%',

    marginHorizontal: 7,
  },
  ColInput1: {
    alignItems: 'center',
  },
  bgModal: {
    alignItems: 'center',
    borderRadius: 18,
    padding: 0,
    marginBottom: 10,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '80%',
  },
  textallow: {
    color: Color.black,
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    textAlign: 'center',
    marginLeft: 0,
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
  Textbox: {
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
    paddingTop: 10,
    paddingBottom: 10,
    width: '95%',
    alignSelf: 'center',
  },

  ModalBody: {
    paddingVertical: 16,
  },
  QRCodeImage: {
    height: 160,
    width: 160,
  },
});

export default ChangePassword;
