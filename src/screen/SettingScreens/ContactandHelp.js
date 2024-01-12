import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  RefreshControl,
  Pressable,
  ToastAndroid,
  Platform
} from 'react-native';
import Toast from 'react-native-root-toast';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button, shadow } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, SIZES, Shadow, mobileView, numberoftext } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useSelector } from 'react-redux';
import { contactAndHelp } from '../../app/Api/Setting/api';
import ImagePicker from 'react-native-image-crop-picker';
import { BottomSheet } from 'react-native-btr';
import DocumentPicker from 'react-native-document-picker';
import Swiper from 'react-native-swiper';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import { checkArticleProductSavingCount, checkStorage } from '../../app/Api/PackagesApi/api';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const ContactandHelp = ({ navigation }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // console.log("kjxkjgxlcvb=>", auth0Tokeninfo)
  const [viewLoading, setViewLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [SendMessageSuccess, setSendMessageSuccess] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [comment, setComment] = useState("")
  const [emailError, setEmailError] = useState("")
  const [commentError, setCommentError] = useState("")
  const [HelpImage, setHelpImage] = useState([]);
  let RNFS = require("react-native-fs");
  const backButtonClick = () => {
    navigation.goBack()
  }
  const toggle = () => {
    setVisible(visible => !visible);
  }
  const OnchangName = (e) => {
    setName(e);
  }
  const OnchangEmail = (e) => {
    setEmail(e);
    setEmailError('')
  }
  const OnchangSubject = (e) => {
    setSubject(e);
  }
  const OnchangComment = (e) => {
    setComment(e);
    setCommentError('')
  }
  const setDataPress = async (status, data) => {
    let TempData = []
    let HelpFileTemp = [...HelpImage];
    if (status != 'error') {
      if (HelpFileTemp.length > 0) {
        // setStuffImageError('')
        for (let index = 0; index < HelpFileTemp.length; index++) {
          TempData.push(HelpFileTemp[index]);
        }
      }
      if (data.length > 0) {
        // setStuffImageError('')
        for (let index = 0; index < data.length; index++) {
          TempData.push(data[index]);
        }
      }
    }
    setHelpImage(TempData);
    setVisible(false);
  };
  const takePhotoFromCamera = () => {
    // setStuffCurrencyIDError('')
    setVisible(false);
    ImagePicker.openCamera({
      compressImageMaxWidth: 300,
      compressImageMaxHeight: 300,
      cropping: true,
      multiple: true,
      compressImageQuality: 0.7,
      includeBase64: true,
    }).then(image => {
      let temp = [];
      temp.push(image);
      setDataPress('image', temp);
      // console.log('272image', image)

    }).catch(error => {
      setDataPress('error', error);
    });
  };
  const choosePhotoFromLibrary = async () => {
    setVisible(false);
    try {
      const file = await DocumentPicker.pickMultiple({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
        copyTo: 'documentDirectory',
      });
      if (file.length > 0) {
        // var RNFS = require('react-native-fs');
        // for (let index = 0; index < file.length; index++) {
        //     StuffFileTemp.push(file[index])
        // }
        let HelpFileTemp = [];
        for (let index = 0; index < file.length; index++) {
          const element = file[index];
          console.log('élement', element)
          const bitvalue = await RNFS.readFile(element.uri, "base64");
          // console.log('bitvalue', bitvalue)
          let dataModel = {
            type: element.type,
            data: bitvalue,
            uri: element.uri,
            path: element.fileCopyUri,
            size: element.size
          };
          // console.log('dataModel=>', element)
          HelpFileTemp.push(dataModel);
        }
        setDataPress("image", HelpFileTemp);
      }

    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        // The user canceled the document picker.
      } else {
        //throw error;
      }
    }
  };
  const RemoveHelpImage = (i) => {
    let HelpImageList = [...HelpImage];
    if (HelpImageList.length > 0 && i > -1) {
      HelpImageList.splice(i, 1);
      setHelpImage(HelpImageList)
    }
  }
  const CreateContactAndHelp = () => {
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      // setViewLoading(true)
      // console.log("user?.id=>", user?.id)
      // let temp = []
      // if (HelpImage.length > 0) {
      // HelpImage?.forEach((item, i) => {
      //   if (item.data !== null && item.data !== undefined && item.data !== "") {
      //     let tep = {
      //       'path': item.path,
      //       'sourceURL': item.path,
      //       'data': item.data,
      //       'size ': item?.size
      //     }
      //     temp.push(tep)
      //   }
      // })
      // setViewLoading(true)
      let Retable = true;
      if (email?.trim()?.length > 0) {
        if (!(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email))) {
          setEmailError('Please enter valid email');
          Retable = false;
        }
      }
      else {
        setEmailError('Please enter your email')
        Retable = false;
      }
      if (comment?.trim()?.length == 0) {
        setCommentError('Please enter message')
        Retable = false;
      }
      if (Retable == true) {
        var ContactHelpModel = {
          "UserCompanyID": user?.id,
          "name": name,
          "email": email,
          "subject": subject,
          "body": comment,
          // 'TargetID': user?.id,
          // 'TargerType': 'articleimage',
          // 'attachFileList': temp,
          // 'FilePathList': temp1
        }
        console.log("ContactHelpModel===>", ContactHelpModel)
        contactAndHelp(user?.id, ContactHelpModel, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("res?.data=>45", res?.data)
            if (res?.data?.responseType === "Success") {
              // backButtonClick()
              // ToastAndroid.show("Send by email successfully", ToastAndroid.LONG);
              "ios" === Platform.OS ? Toast.show('Send by email successfully', Toast.LONG) : ToastAndroid.show('Send by email successfully', ToastAndroid.LONG);
              setSendMessageSuccess(true)
            }
            else if (res?.data.responseType === 'Storage Error') {
              alert(res?.data.message)
            }
          })
          .catch((err) => {
            console.log("Error=>", err)
            setViewLoading(false)
          })
      }
    }
    // }
    // else {
    //   setViewLoading(false)
    // }
  }
  const onRefresh = React.useCallback(() => {
    // GetSequrity();
  }, []);
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{ paddingBottom: getBottomSpace() }}>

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
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View>
              <Text style={styles.icontext}>Contact and Help</Text>
            </View>
            <View style={styles.searchicons}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          {SendMessageSuccess === false ?
            <View>
              <Text style={styles.titletext}>Send us instant message</Text>
              <View style={styles.inputcontainer}>
                <View style={styles.ColInput}>
                  <Text style={styles.labelInput}>Name</Text>
                  <TextInput
                    placeholder="Enter Name"
                    onChangeText={(e) => { OnchangName(e) }}
                    value={name}
                    style={styles.Textbox}
                  />
                </View>
                <View style={styles.ColInput}>
                  <Text style={styles.labelInput}>Email*</Text>
                  <TextInput
                    placeholder="Enter Email"
                    onChangeText={(e) => { OnchangEmail(e) }}
                    value={email}
                    style={styles.Textbox} />
                </View>

              </View>
              {emailError.length > 0 && <Text style={styles.errorText}>{emailError}</Text>}
              <View style={styles.ColInput}>
                <Text style={styles.labelInput}>Message*</Text>
                <View style={styles.textAreaContainer}>
                  <TextInput
                    multiline={true}
                    value={comment}
                    onChangeText={(e) => { OnchangComment(e) }}
                    numberOfLines={6}
                    style={styles.textArea}
                    underlineColorAndroid="transparent"
                    placeholder="Enter Text Here..."
                    placeholderTextColor="grey"
                    maxLength={600}
                  />
                  <Text style={{ ...numberoftext, right: 10 }}>{comment?.length}/600</Text>
                  {commentError.length > 0 && <Text style={styles.errorText}>{commentError}</Text>}
                </View>
              </View>

              {HelpImage.length > 0 ?
                <View style={styles.filestextbox}>
                  <View style={styles.subcontainer}>

                    <Swiper
                      style={styles.wrapper}
                      index={0}
                      showsPagination={true}
                      activeDotColor="#FFC833"
                      automaticallyAdjustContentInsets={true}
                      scrollsToTop={true}
                      dotStyle={{
                        borderRadius: 15,
                        marginHorizontal: 15,
                        padding: 0,
                        margin: 0,
                      }}>
                      {
                        HelpImage.map((item, i) => (
                          // console.log("item=>34", item),
                          <View style={styles.docslide1} key={i}>
                            <Ripple rippleContainerBorderRadius={100} onPress={() => { RemoveHelpImage(i) }} style={styles.docslide1deletebtn}>
                              <FontAwesome name="trash" size={20} color={Color.red} />
                            </Ripple>
                            {
                              item.type !== "application/pdf" ?
                                <Image
                                  source={{ uri: Platform.OS === 'ios' ? item.sourceURL ? item.sourceURL : item.path : item.path }}
                                  style={styles.dealImage}
                                />
                                : <Image
                                  source={require('../../assets/Images/pdf.png')}
                                  style={styles.dealImage}
                                />
                            }
                          </View>

                        ))
                      }
                    </Swiper>

                  </View>
                </View>
                : <></>}
              <View style={styles.ColInput1}>
                <View style={styles.buttonContainer}>
                  <LeftIconButton
                    onPress={CreateContactAndHelp}
                    title={'Send'}
                    color={Color.white}
                    backgroundColor={Color.themeColor}
                    showLoader={viewLoading}
                  />
                </View>
              </View>
            </View>
            :
            <View style={{ backgroundColor: Color.yellowbtn, padding: 10, margin: 20, borderRadius: 10 }}>
              <Text style={styles.EmailSendSuccessMessage}>Thanks for your message, one of our repersentatives will contact you soon</Text>
            </View>
          }
        </ScrollView>

        {/* <Text style={{ textAlign: 'center', marginVertical: 10, color: 'gray' }}>
        Copyright © 2021, STT.com, Inc.
      </Text> */}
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
              onPress={toggle}
              labelStyle={{ color: 'white', fontSize: 15 }}
              style={styles.button1}
              contentStyle={{ paddingVertical: 4 }}>
              Cancel
            </Button>
          </View>
        </BottomSheet>
        <Height height={50} />
      </KeyboardAwareScrollView>
      <MainTabScreen active='home' />

    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  textAreaContainer: {
    paddingHorizontal: 15
  },
  inputcontainer: {
    flexDirection: mobileView ? 'column' : 'row',
    marginTop: 10,
  },
  titletext: {
    fontSize: SIZES.font18,
    marginTop: 10,
    fontFamily: 'Poppins-Regular',
    color: Color.black,
    textAlign: 'center',
    // marginHorizontal: 10
  },
  Textbox3: {
    marginHorizontal: 15,
    backgroundColor: 'white',
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    fontFamily: 'Poppins-Medium',
    paddingTop: 7,
    paddingBottom: 7,
    color: Color.black,
    flex: 1,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: mobileView ? '40%' : '20%',
  },
  ColInput1: {
    alignItems: 'flex-end',
  },
  textArea: {
    backgroundColor: 'white',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    borderRadius: 10,
    flex: 1,

    paddingHorizontal: 10,
    textAlignVertical: 'top',
    ...Shadow,
    minHeight: 130,
    maxHeight: 160,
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
    marginVertical: 5,
    backgroundColor: Color.white,
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    paddingVertical: Platform.OS === 'android' ? 10 : 15,
    fontFamily: 'Poppins-Medium',
    marginHorizontal: 15,
  },

  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    // marginHorizontal: 10,
    flex: 1,
    alignContent: 'center',
  },
  text: {
    fontSize: 15,
    color: Color.black,
    lineHeight: 22,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: Color.black,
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
  ripple: {
    height: 35,
    width: 35,
    marginHorizontal: 3,
    borderRadius: 50,
    backgroundColor: Color.themeColor,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    marginTop: 4,
    height: 230,
  },
  filestextbox: {
    width: '90%',
    paddingHorizontal: 10,
    marginVertical: 5,
    backgroundColor: 'white',
    borderRadius: 10,
    alignSelf: 'center',
    justifyContent: 'space-around',
    elevation: 3,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
  },
  docslide1: {
    height: 180,
    width: 150,
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafafa',
    borderRadius: 10,
  },
  subcontainer: {
    alignItems: "center",
  },
  docslide1deletebtn: {
    position: 'absolute',
    height: 35,
    width: 35,
    right: 3,
    top: 3,
    zIndex: 1,
    alignItems: 'center',
    backgroundColor: Color.white,
    justifyContent: 'center',
    borderRadius: 100,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  dealImage: {
    // height: 150,
    // width: 150,
    height: 170,
    width: 200,
    alignSelf: 'center',
    marginTop: 0,
    borderRadius: 5,
    resizeMode: 'contain'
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
  EmailSendSuccessMessage: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
    alignSelf: 'center'
  }
});

export default ContactandHelp;
