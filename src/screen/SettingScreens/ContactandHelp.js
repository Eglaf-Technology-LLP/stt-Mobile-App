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
  Pressable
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

import CheckBox from '@react-native-community/checkbox';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import { useSelector } from 'react-redux';
import { contactAndHelp } from '../../app/Api/Setting/api';
import RNFetchBlob from 'rn-fetch-blob';
import RenderHtml from 'react-native-render-html';
import ImagePicker from 'react-native-image-crop-picker';
import { BottomSheet } from 'react-native-btr';
import DocumentPicker from 'react-native-document-picker';
import Swiper from 'react-native-swiper';
// import Pressable from 'react-native/Libraries/Components/Pressable/Pressable';

const ContactandHelp = ({ navigation }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // console.log("kjxkjgxlcvb=>", auth0Tokeninfo)
  const [viewLoading, setViewLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [comment, setComment] = useState("")
  const [HelpImage, setHelpImage] = useState([]);
  let RNFS = require("react-native-fs");
  const backButtonClick = () => {
    navigation.goBack()
  }
  const toggle = () => {
    setVisible(visible => !visible);
  }
  // const setDataPress = async (status, data) => {
  //   // setStuffCurrencyIDError('')
  //   let tempdata = [];
  //   let StuffImageTemp = [...HelpImage];
  //   if (status != 'error') {
  //     if (StuffImageTemp.length > 0) {
  //       // setStuffImageError('')
  //       for (let index = 0; index < StuffImageTemp.length; index++) {
  //         tempdata.push(StuffImageTemp[index]);
  //       }
  //     }
  //     if (data.length > 0) {
  //       // setStuffImageError('')
  //       for (let index = 0; index < data.length; index++) {
  //         tempdata.push(data[index]);
  //       }
  //     }

  //   } else {
  //     if (data.message != 'User cancelled image selection') {
  //       setVisible(false);
  //     }
  //   }
  //   setHelpImage(tempdata);
  //   setVisible(false);
  //   //setStuffImage(StuffImageTemp);
  // };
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
  // const choosePhotoFromLibrary = () => {
  //   ImagePicker.openPicker({
  //     multiple: true,
  //     compressImageQuality: 0.5,
  //     mediaType: 'photo',
  //     includeBase64: true,
  //   }).then(async images => {
  //     const result = [];
  //     // for await (const image of images) {
  //     //     const img = await ImagePicker.openCropper({
  //     //         mediaType: 'photo',
  //     //         path: image.path,
  //     //         width: 300,
  //     //         height: 300,
  //     //     });
  //     //     result.push(img);
  //     // }
  //     setDataPress('image', images);
  //   }).catch(error => {
  //     // console.log("error:-", error)
  //   });
  // };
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
            path: element.fileCopyUri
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
      console.log("user?.id=>", user?.id)
      setViewLoading(true)
      var ContactHelpModel = {
        "UserCompanyID": user?.id,
        "name": name,
        "email": email,
        "subject": subject,
        "body": comment,
      }
      contactAndHelp(user?.id, ContactHelpModel, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // if (res.data?._id !== null && res.data?._id !== "" && res.data?._id !== undefined) {
          //   }
          // else {
          //     setViewLoading(false);
          // }
          console.log("res?.data=>45", res?.data)
        })
        .catch((err) => {
          console.log("Error=>", err)
          setViewLoading(false)
        })
    }
    else {
      setViewLoading(false)
    }
  }
  const onRefresh = React.useCallback(() => {
    // GetSequrity();
  }, []);
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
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
        <View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              STT GmbH
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Stenten Berg STr 31
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              51702 Bergneustadt
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Germany
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Tel : +49 26311991984
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Fax : +49 2631199198
            </Text>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>
              Email : contact@QRcode-stt.com
            </Text>
          </View>
          <Text style={styles.titletext}>Send us instant message</Text>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Name</Text>
            <TextInput
              placeholder="Enter Name"
              value={name}
              style={styles.Textbox}
            />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Email</Text>
            <TextInput
              placeholder="Enter Email"
              value={email}
              style={styles.Textbox} />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Subject</Text>
            <TextInput
              placeholder="Enter Subject"
              value={subject}
              style={styles.Textbox} />
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Comment</Text>
            <View style={styles.textAreaContainer}>
              <TextInput
                multiline={true}
                value={comment}
                numberOfLines={6}
                style={styles.textArea}
                underlineColorAndroid="transparent"
                placeholder="Enter Text Here..."
                placeholderTextColor="grey"
              />
            </View>
          </View>
          <View style={styles.ColInput}>
            <Text style={styles.labelInput}>Attach Files</Text>
            <View style={styles.center}>
              <Pressable
                onPress={toggle}>
                <View style={styles.Textbox3}>
                  <Text style={styles.labelInput}>Upload File</Text>
                  <Ripple
                    onPress={toggle}
                    rippleColor={Color.gray}
                    rippleSize={200}
                    rippleContainerBorderRadius={50}
                    style={styles.ripple}>
                    <AntDesign name="filetext1" size={19} color={Color.white} />
                  </Ripple>
                </View>
              </Pressable>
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
                      // console.log("item=>34",item),
                      <View style={styles.docslide1} key={i}>
                        {/* {ProductID !== null && ProductID !== undefined && ProductID !== "" ?
                                                            <Ripple rippleContainerBorderRadius={100} onPress={() => { DeleteFileUplodImage(item, i) }} style={styles.docslide1deletebtn}>
                                                                <FontAwesome name="trash" size={20} color={Color.red} />
                                                            </Ripple>
                                                            :  */}
                        <Ripple rippleContainerBorderRadius={100} onPress={() => { RemoveHelpImage(i) }} style={styles.docslide1deletebtn}>
                          <FontAwesome name="trash" size={20} color={Color.red} />
                        </Ripple>
                        {/* } */}
                        {
                          item.type !== "application/pdf" ?
                            // item.filePath !== null && item.filePath !== undefined && item.filePath !== "" ?
                            //     <Image
                            //         source={{ uri: config.contentUrl.concat("", item.filePath) }}
                            //         style={styles.dealImage}
                            //     />
                            <Image
                              source={{ uri: Platform.OS === 'ios' ? item.sourceURL : item.path }}
                              style={styles.dealImage}
                            />
                            : <Image
                              source={require('../../assets/Images/pdf.png')}
                              style={styles.dealImage}
                            />
                        }
                        {/* <Image
                                                            source={{ uri: Platform.OS === 'ios' ? item.sourceURL : item.path }}
                                                            style={styles.ProductImage}
                                                        /> */}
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
                showLoader={false}
                onPress={CreateContactAndHelp}
                title={'Send'}
                color={Color.white}
                backgroundColor={Color.themeColor}
              />
            </View>
          </View>
        </View>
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
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  titletext: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    marginLeft: 15,
  },
  Textbox3: {

    paddingHorizontal: 10,
    alignSelf: 'center',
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
    paddingTop: 7,
    paddingBottom: 7,
    width: '95%',
    color: Color.black,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '30%',
  },
  ColInput1: {
    alignItems: 'flex-end',
  },
  textArea: {
    backgroundColor: 'white',
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    borderRadius: 10,
    alignSelf: 'center',
    paddingHorizontal: 10,
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    width: '95%',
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
    paddingHorizontal: 10,
    alignSelf: 'center',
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
    paddingTop: 7,
    paddingBottom: 7,
    width: '95%',
    color: Color.black,
  },

  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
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
  resizeMode:'contain'
},
});

export default ContactandHelp;
