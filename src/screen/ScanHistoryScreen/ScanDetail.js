import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  SearchBar,
  TextInput,
  Dimensions,
  Share,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import {MyReminderItem} from '../../components/SavedProductItem';
import {ScanHistoryItem} from '../../components/ScanHistoryItem';
import Fabbutton from '../../components/Fabbutton';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
  HorizontalButton,
} from '../../components/Button';
import {Badge, Modal, Button} from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import {
  Popover,
  usePopover,
  PopoverController,
} from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import {BottomSheet} from 'react-native-btr';
import CheckBox from '@react-native-community/checkbox';
// Constants
import {Color, SIZES} from '../../constants/Constants';

const DEVICE_WIDTH = Dimensions.get(`window`).width;

const ScanDetail = ({navigation}) => {
  const backButtonClick = () => {
    navigation.goBack();
  };
  const [editnamevisible, seteditvisible] = React.useState(false);
  const [HeartActive, setHeartActive] = useState(true);
  const editnameshowModal = () => seteditvisible(true);
  const editnamehideModal = () => seteditvisible(false);
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
  };

  const OnHeartClick = () => {
    if (HeartActive === true) {
      setHeartActive(false);
    } else {
      setHeartActive(true);
    }
  };
  // share
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: 'Share STT App ',
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView>
        <View style={styles.maincontainer}>
          <View style={styles.header}>
            <Ripple style={styles.backarrow} onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View style={styles.icontext}>
              <Text style={styles.headertext}>Scan</Text>
            </View>
            <View style={{width: 30, height: 30}}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View style={styles.qrcodemaincontainer}>
            <View style={[styles.qricon]}>
              <MaterialCommunityIcons
                name="link"
                size={25}
                color={Color.black}
              />
            </View>

            <View style={styles.name}>
              <Text style={styles.textname}>URL</Text>
              <Text style={styles.textdatetime}>12/12/2021 14:51:23</Text>
            </View>
            <View style={styles.editcontainer}>
              <View style={styles.hearticon}>
                <TouchableOpacity onPress={editnameshowModal}>
                  <MaterialIcons
                    name="edit"
                    size={20}
                    color={Color.themeblue}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.heartcontainer}>
              <View style={styles.hearticon}>
                {HeartActive === true ? (
                  <TouchableOpacity onPress={OnHeartClick}>
                    <AntDesign name="hearto" size={20} color={Color.pink} />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity onPress={OnHeartClick}>
                    <AntDesign name="heart" size={20} color={Color.pink} />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
          <View style={styles.linkcontainer}>
            <Text style={styles.linktext}>
              QR_CODE https://www.asto.de/inde.php=122
            </Text>
          </View>
          <View style={styles.btnMaincontainer}>
            <View style={styles.btncontainer}>
              <HorizontalButton
                title={'Open'}
                color={Color.themeblue}
                backgroundColor={Color.white}
                icon={'folder-open'}
              />
            </View>
            <View style={styles.btncontainer}>
              <HorizontalButton
                title={'Share'}
                color={Color.greybtn}
                backgroundColor={Color.white}
                icon={'share-variant'}
                onPress={onShare}
              />
            </View>
            <View style={styles.btncontainer}>
              <HorizontalButton
                title={'Copy'}
                color={Color.black}
                backgroundColor={Color.white}
                icon={'content-copy'}
              />
            </View>
            <View style={styles.btncontainer}>
              <HorizontalButton
                title={'Save'}
                color={Color.themeColor}
                backgroundColor={Color.white}
                icon={'wallet'}
                onPress={() => {
                  navigation.navigate('SaveQrCode', {});
                }}
              />
            </View>
          </View>
          <View style={styles.imgcontainer}>
            <View style={styles.qrcontainer}>
              <Image
                source={require('../../assets/Images/qr.png')}
                style={styles.qrimage}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <Fabbutton />
      <Modal
        visible={editnamevisible}
        onDismiss={editnamehideModal}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modaltext}>
            <View styles={styles.ColInput}>
              <Text style={styles.labelInput}>Enter New Name</Text>
              <TextInput placeholder="Enter New Name" style={styles.Textbox} />
            </View>
            <View style={styles.flexbutton}>
              <Button style={styles.canclebtn} onPress={editnamehideModal}>
                <Text style={styles.canceltext}>Cancel</Text>
              </Button>
              <Button style={styles.okbtn} onPress={editnamehideModal}>
                <Text style={styles.oktext}>OK</Text>
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  ColInput: {
    marginTop: 5,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
  },
  flexbutton: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-SemiBold',
  },
  Textbox: {
    marginHorizontal: 17,
    marginVertical: 5,
    paddingHorizontal: 10,
    alignContent: 'center',
    backgroundColor: 'white',
    borderRadius: 6,
    elevation: 2,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 10,
    paddingBottom: 10,
    width: '90%',
    color: Color.black,
  },
  canclebtn: {
    marginTop: 20,
    padding: 0,
    marginRight: 10,
    color: 'black',
    backgroundColor: Color.themeColor,
    shadowColor: Color.black,
    shadowOffset: {height: 0, width: 0},
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  canceltext: {
    color: Color.white,
  },
  oktext:{
color:Color.themeColor,
  },
  okbtn: {
    borderWidth: 0.5,
    backgroundColor: Color.white,
    marginTop: 20,
    paddingVertical: 0,
    shadowColor: Color.black,
    shadowOffset: {height: 0, width: 0},
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  modaltext: {
    padding: 10,
  },
  modaltexttext: {
    fontSize: 18,
    color: 'black',
  },
  modalheadertext: {
    fontSize: 15,
    color: Color.white,
  },
  qrimage: {
    height: 200,
    width: 200,
  },
  imgcontainer: {
    alignItems: 'center',
  },
  qrcontainer: {
    backgroundColor: Color.white,
    borderRadius: 10,
    marginVertical: 30,
    marginHorizontal: 10,
    padding: 5,
    shadowColor: Color.black,
    shadowOffset: {height: 0, width: 0},
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  btnMaincontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
  },
  btncontainer: {
    width: '23%',
  },
  linktext: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    lineHeight: 19,
    color: Color.black,
  },
  linkcontainer: {
    backgroundColor: Color.white,
    paddingVertical: 10,
    marginVertical: 3,
    borderRadius: 10,
    paddingHorizontal: 10,
    shadowColor: Color.black,
    shadowOffset: {height: 0, width: 0},
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  textdatetime: {
    color: Color.darkgray,
  },
  textname: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 15,
    lineHeight: 19,
    color: Color.black,
  },
  iconcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 4,
  },
  content: {
    width: 100,
    borderRadius: 5,
  },
  heartcontainer: {
    width: '10%',
    alignItems: 'center',
  },
  editcontainer: {
    width: '10%',
    alignItems: 'center',
  },
  name: {
    width: '70%',
    paddingHorizontal: 10,
  },
  qricon: {
    width: '10%',
    alignItems: 'center',
  },
  hearticon: {
    backgroundColor: 'white',
    elevation: 4,
    borderRadius: 50,
    height: 33,
    width: 33,
    justifyContent: 'center',
    alignItems: 'center',
  },

  qrcodemaincontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },

  headertext: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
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
  },
  maincontainer: {
    paddingHorizontal: 15,
  },
});

export default ScanDetail;
