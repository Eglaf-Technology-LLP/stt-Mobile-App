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
import { SIZES, Color, Shadow } from '../constants/Constants';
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
import { contentUrl } from "../../config";
import { useSelector } from 'react-redux';
import Loader from '../components/Loader';
// components
import {
  RoundIconButton,
} from '../components/Button';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import Pressable from 'react-native/Libraries/Components/Pressable/Pressable';

const Profile = ({ route, navigation }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [userDetails, setUserDetails] = useState('')
  console.log('ProfileData', user)
  const backButtonClick = () => {
    navigation.goBack()
  }
  // useEffect(() => {
  //   GetUserDetails();
  //   const unsubscribe = navigation.addListener('focus', () => {
  //     GetUserDetails();
  //   });

  //   return unsubscribe;
  //   //GetProductList();
  // }, []);
  const UpdateProfile = (UserId) => {
    console.log('UserId')
    navigation.push('EditProfile', { UserId })
  }
  // const GetUserDetails = () => {
  //   setUserDetails('');
  //   if (user !== null && user !== "" && user !== undefined) {
  //     setViewLoading(true);
  //     console.log("user=>", user?.id)
  //     getUserDetail(user?.id, user?.id, "")
  //       .then((res) => {
  //         SetIsRefresh(false)
  //         setViewLoading(false);
  //         console.log("User-Details", res.data)
  //         setUserDetails(res.data);
  //         console.log('setUserDetails',userDetails)
  //       })
  //       .catch((err) => {
  //         setViewLoading(false);
  //         SetIsRefresh(false)
  //         setUserDetails('');
  //         console.log("My Stuff=>", err)
  //       })
  //   }
  //   else {
  //     GetUserDetails(false);
  //     SetIsRefresh(false)
  //   }
  // }
  const onRefresh = React.useCallback(() => {
    // SetIsRefresh(true)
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
          <View>
            {/* <RoundIconButton
              icon={'account-edit'}
              color={Color.themeColor}
              onPress={(userDetails) => UpdateProfile(userDetails._id)
                //   {
                //   navigation.push((userId) =>{'EditProfile', {userId}});
                // }
              }
            /> */}
            <Pressable style={styles.editbtn} onPress={(userDetails) => UpdateProfile(userDetails._id)}>
              <MaterialIcons name="edit" size={18} color={Color.white} />
              <Text style={styles.edittext}>Edit</Text>
            </Pressable>
          </View>
        </View>
        <View>
          <View style={styles.ColInput1}>
            <View style={{ width: '40%', }} >
              <View style={styles.Textbox1}>
                {user?.profilePicture ?
                  <Image
                    source={{ uri: contentUrl + user?.profilePicture }}
                    style={styles.mainimg}
                  />
                  :
                  <Image
                    // source={require('../assets/Images/profile-2.jpg')}
                    source={require('../assets/Images/Profile.png')}
                    style={styles.mainimg}
                  />
                }
              </View>
            </View>
            <View style={{ width: '50%', justifyContent: 'center' }}>
              {/* <Text style={styles.labelInput1}>Martha Ebni</Text> */}
              <Text style={styles.labelInput1}>{user?.name} {user?.lastName}</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Email</Text>

            <View style={styles.Textbox}>
              {/* <Text>martha@gmail.com</Text> */}
              <Text numberOfLines={2}>{user?.email}</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Password</Text>

            <View style={styles.passwordTextbox}>
              {/* <Text>ZhfpoH OIHJP</Text> */}
              {/* <Text numberOfLines={2}>{user?.password?user?.password:<>*******</>}</Text>*/}
              <Text numberOfLines={2}>*******</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Phone number</Text>

            <View style={styles.Textbox}>
              {/* <Text>+49 151 8619 954</Text> */}
              <Text>{user?.contactNo}</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Gender</Text>

            <View style={styles.Textbox}>
              {/* <Text>Female</Text> */}
              <Text>{user?.gender}</Text>
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Birthday</Text>

            <View style={styles.Textbox}>
              {/* <Text>15.25.1985</Text> */}
              <Text>{moment(user?.dob).format("DD-MM-YYYY")}</Text>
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
  labelInput1: {
    color: Color.black,
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    // marginLeft: 10,
    flexWrap: 'wrap'
  },
  ColInput1: {
    alignItems: 'center',
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'center'
  },
  Textbox1: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow,
    marginBottom: 10,
    height: 140,
    width: 140,
    borderRadius: 100,
  },
  mainimg: {
    height: 130,
    width: 130,
    borderRadius: 100,
  },
  btnrow: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'center',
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

  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    marginTop: 5,
    marginBottom: 0,
    marginHorizontal: 15,
    alignContent: 'center',
    width: 130,
  },
  Textbox: {
    marginRight: 15,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    ...Shadow,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingVertical: 12,
    flex: 1,
    color: Color.black,
  },
  passwordTextbox: {
    marginRight: 15,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: Color.green,
    borderRadius: 6,
    ...Shadow,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingVertical: 12,
    width: '55%',
    color: Color.black,
  },
  ColInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
  },
  editbtn: {
    backgroundColor: Color.themeblue,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow,
    height: 30,
    paddingHorizontal: 8,
    marginHorizontal: 5,
    borderRadius: 6,
  },
  edittext: {
    color: Color.white,
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 4,
  },
});
export default Profile;
