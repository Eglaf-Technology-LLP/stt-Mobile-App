import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useSelector, useDispatch } from 'react-redux';
// import Loader from '../../components/Loader';
import { changePassword, getUserDetail } from '../../app/Api/Setting/api'
import { uploadFiles } from '../app/Api/OtherApi/api'

const ChangePassword = ({ navigation }) => {
  const { user , auth0Tokeninfo} = useSelector(state => state.userReducer);
  // console.log('Userpdg', user)
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [isModalVisible, setModalVisible] = useState(false);
  const [OldPassword, setOldPassword] = useState('')
  const [NewPassword, setNewPassword] = useState('')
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
  }
  const onchangeConfrmPassword = (e) => {
    setConfrmPassword(e);
    setConfrmPasswordError('')
  }
  const ChangePassword = () => {
    console.log("364")
    let retval = true;
    if ((OldPassword === null || OldPassword === undefined || OldPassword === "") || (OldPassword !== user?.password)) {
      setOldPasswordError('Please Enter Correct Password')
      retval = false;
    }
    if (NewPassword === null || NewPassword === undefined || NewPassword === "") {
      setNewPasswordError('Please Enter New Passwords')
      retval = false;
    }
    if (ConfrmPassword === null || ConfrmPassword === undefined || ConfrmPassword === "") {
      setConfrmPasswordError('Please Enter Confirm Password')
      retval = false;
    }
    if (ConfrmPassword !== NewPassword) {
      setConfrmPasswordError('Plese Enter Confirm Password Same as New Password')
      retval = false;
    }
    if (retval === true) {
      if (user !== null && user !== "" && user !== undefined) {
        setViewLoading(true)
        var ChangePasswordModel = {
          "_id": user?.id,
          "Password": NewPassword,
          "UpdatedBy": user?.id,
          // 'UUID': '123'
        }
        console.log("407=>", ChangePasswordModel)
      }
      changePassword(user?.id, ChangePasswordModel, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("updatemy res.data", res.data)
          if (res.data?.responseType ==="Success") {
            alert(res.data?.message)
            setViewLoading(false)
          }
          else {
            setViewLoading(false);
          }

        })
        .catch((err) => {
          console.log("err=>", err.data)
        })
    }
  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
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
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Old Password</Text>
            <TextInput
              placeholder="Enter Old Password"
              style={styles.Textbox}
              value={OldPassword}
              onChangeText={(e) => { onchangeOldPassword(e) }}
            />
          </View>
          {OldPasswordError.length > 0 && <Text style={styles.errorText}>{OldPasswordError}</Text>}
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Set a New Password</Text>
            <TextInput
              placeholder="Enter New Password"
              style={styles.Textbox}
              value={NewPassword}
              onChangeText={(e) => { onchangeNewPassword(e) }}
            />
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
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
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
