
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Color, SIZES } from '../constants/Constants';
import { ScrollView } from 'react-native-gesture-handler';
import Ripple from 'react-native-material-ripple';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { LeftIconButton } from '../components/Button';
import { useSelector } from 'react-redux'
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';
import Loader from '../components/Loader';
import { baseURL } from '../../config'
import { createchat, getroomid } from '../app/Api/ChatApi/api';
import { Platform } from 'react-native';
const ComplainProduct = ({ route, navigation }) => {
  // console.log("ComplainProduct", route?.params)
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const { ProductDetails, Url } = route?.params
  console.log("UrlComplaint text=>", Url)
  const [viewLoading, setViewLoading] = useState(false);
  const [description, setdescription] = useState('')
  const [descriptionError, setdescriptionError] = useState('')
  const [roominfo, setroominfo] = useState(null)
  // const [TargetTypeData, setTargetTypeData] = useState("")
  // console.log("TargetTypeData=>", TargetTypeData)
  const backButtonClick = () => {
    navigation.goBack()
  }
  useEffect(() => {
    TargetType();
  }, [])
  // useEffect(() => {
  //   Getroominfo();
  // }, [TargetTypeData])

  const TargetType = () => {
    var regex = /[?&]([^=#]+)=([^&#]*)/g,
      params = {},
      match;
    while ((match = regex.exec(Url))) {
      params[match[1]] = match[2]
      // console.log(match[1], match[2])
    }
    const { mapId, render, maptarget } = params
    let Data = maptarget + 'chat';
    // setTargetTypeData(maptarget + render + 'chat')
    Getroominfo(Data,mapId);
  }

  const OnChangeDescription = (item) => {
    setdescriptionError('')
    // if (item.nativeEvent.text.length > 300) {
    //   // setdescription(item.nativeEvent.text)
    //   setdescriptionError('Can not write more than 300 words')
    // }
    // else {
    setdescription(item.nativeEvent.text)
    // }
  }
  const Getroominfo = async (Data,mapId) => {
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      console.log("user?.id", user?.id)
      console.log("ProductDetails?.userCompanyID", ProductDetails?.userCompanyID)
      console.log("ProductDetails?._id", ProductDetails?._id)
      await getroomid(user?.id, ProductDetails?.userCompanyID, ProductDetails?._id, Data, "", auth0Tokeninfo?.accessToken,mapId)
        .then((res) => {
          console.log("resjxhf=>", res.data?.roomID)
          if (res.data?.roomID !== null) {
            setViewLoading(false);
            setroominfo(res.data?.roomID)
          }
          else {

            Alert.alert("your complain is not submit ")
            navigation.goBack()
          }
        })
        .catch((err) => {
          console.log("res", err)
          setViewLoading(false);
          setroominfo(null)
        })
    }
  }
  const Complaintheproduct = () => {
    navigation.push('ComplainProduct');
  };

  const sendComplain = () => {
    if (description === null || description === "" || description === undefined) {
      setdescriptionError('Please Fill description')
      return;
    }
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true)
      let complainmodel = {
        "userCompanyID": user?.id,
        // "isPublishedLogo": true,
        "targetID": ProductDetails?._id,
        "targetType": "ArticleProductChat",
        "fromUserCompanyId": user?.id,
        "toUserCompanyId": ProductDetails?.userCompanyID,
        "description": description,
        // "isRead": true,
        "createdBy": user?.id,
        "updatedBy": user?.id,
        "createdDate": new Date(),
        "updatedDate": new Date(),
        "isDeleted": false,
        "roomID": roominfo,
      }
      console.log("complainmodel ->", JSON.stringify(complainmodel))
      createchat(user?.id, JSON.stringify(complainmodel), auth0Tokeninfo?.accessToken)
        .then((res) => {
          setViewLoading(false)
          console.log("chates=>", res.data)
          Alert.alert("Your messsge has been send")
          // navigation.push('Notification')
          navigation.goBack()
          // backButtonClick
        })
        .catch((err) => {
          console.log("100=>", err)
          setViewLoading(false)
          Alert.alert('Error' + "please contact administrator");
        })
    }
  }
  return (
    <View style={styles.mainWrapper}>
      <Loader visible={viewLoading} />
      <ScrollView>
        <View style={styles.dealsListWrapper}>

          <View style={styles.header}>
            <Ripple
              onPress={backButtonClick}
              style={styles.backarrow}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View>
              <View style={styles.icontext}>
                <Text style={styles.text}>Write about the product</Text>
              </View>
            </View>
            <View style={styles.searchicons}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View>
            <View style={styles.productbg}>
              <Text style={styles.producttext}>{ProductDetails?.articleName}</Text>
              <View style={styles.imgcontainer}>
                {
                  ProductDetails != null ?
                    <Image
                      resizeMode='contain'
                      // source={{ uri: config.contentUrl.concat("", ProductDetails?.articleImage[0].filePath) }}
                      source={{ uri: baseURL + ProductDetails?.articleImage[0]?.filePath }}
                      style={styles.dealImage}
                    />
                    :
                    <Image
                      resizeMode='contain'
                      source={require('../assets/Images/noproduct.jpg')}
                      style={styles.dealImage}
                    />
                }
              </View>
            </View>
          </View>
          <View>
            <View style={styles.textArea}>
              <TextInput
                multiline={true}
                // numberOfLines={5}
                maxLength={300}
                style={{ textAlignVertical: 'top', fontSize: 18, minHeight: Platform.OS === 'ios' ? 100 : 100 }}
                underlineColorAndroid="transparent"
                placeholder="Write about the product"
                placeholderTextColor="grey"
                value={description}
                onChange={(e) => {
                  OnChangeDescription(e)
                }}
              />
              <Text style={{ textAlign: "right", margin: 10, color: Color.red, fontSize: 18 }}>{description.length}/300</Text>
            </View>
            {descriptionError.length > 0 ? <Text style={{ color: 'red', marginLeft: 15, marginVertical: 4, fontSize: SIZES.font15 }}>{descriptionError}</Text> : <></>}
          </View>
          <View style={styles.alignSpace2}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Send '}
                color={Color.white}
                backgroundColor={Color.themeColor}
                onPress={sendComplain}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <Height height={50} />
      <MainTabScreen active='home' />
    </View>
  );
};

const styles = StyleSheet.create({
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
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 27,
  },
  imgcontainer: {
    width: '30%',
    alignItems: 'center',
  },
  buttonContainer: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    width: '30%',
  },
  alignSpace2: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 0,
  },
  sendcontainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  btn3Container: {
    marginBottom: 13,
    marginTop: 10,
    width: 100,
    alignContent: 'center',
    justifyContent: 'center',
    marginHorizontal: 15,
    backgroundColor: '#05A473',
    borderRadius: 4,
    paddingLeft: 12,
    paddingRight: 12,
    paddingTop: 5,
    paddingBottom: 5,
    elevation: 3,
  },

  textallow: {
    color: Color.white,
    fontSize: 17,
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
  },
  textAreaContainer: {
    // borderColor: "#BABABA",
    // borderWidth: 0.5,
    // padding: 5,
  },
  textArea: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginHorizontal: 17,
    paddingHorizontal: 10,
    fontSize: SIZES.h4,
    // alignItems: 'flex-start',
    // textAlignVertical: 'ottom',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  textinputcss: {
    marginHorizontal: 15,
  },
  producttext: {
    fontSize: 16,
    width: '65%',
    textAlign: 'left',
    color: Color.black,
    resizeMode: 'contain'
  },
  dealImage: {
    height: 110,
    width: 80,
  },
  productbg: {
    marginTop: 10,
    marginBottom: 8,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginHorizontal: 19,
    borderRadius: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  complaintext: {
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    color: 'black',
  },
  backbtncontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  bgqrbox: {
    backgroundColor: 'white',
    marginLeft: 15,
    marginRight: 40,

    marginVertical: 5,
    height: 39,
    width: 39,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  mainWrapper: {
    height: '100%',
    width: '100%',
    backgroundColor: '#F2F2F2',
  },
});
export default ComplainProduct;
