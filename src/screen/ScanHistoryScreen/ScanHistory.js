import React, { useState, useEffect } from 'react';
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
import { ScanHistoryItem } from '../../components/ScanHistoryItem';
import Fabbutton from '../../components/Fabbutton';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import { Badge, Modal, Button } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import {
  Popover,
  usePopover,
  PopoverController,
} from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, SIZES } from '../../constants/Constants';
import { getallQrCodeScanhistory } from '../../app/Api/ScanHistoryApi/api';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
const DEVICE_WIDTH = Dimensions.get(`window`).width;

const ScanHistory = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack();
  };
  const { user } = useSelector(state => state.userReducer);
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox

  // modal

  const [deletevisible, setdeletevisible] = React.useState(false);
  const [editnamevisible, seteditvisible] = React.useState(false);
  const showModal = () => setdeletevisible(true);
  const hideModal = () => setdeletevisible(false);
  const editnameshowModal = () => seteditvisible(true);
  const editnamehideModal = () => seteditvisible(false);
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
  };
  useEffect(() => {
    GetallQrCodeScanhistory();
    const unsubscribe = navigation.addListener('focus', () => {
      GetallQrCodeScanhistory();

    });

    return unsubscribe;
  }, []);
  //   endmodal

  // Popover

  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();

  // Share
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

  //   search
  const searchHeaderRef = React.useRef(null);

  //   List
  const [ProductData, setProductData] = useState([
    {
      id: '1',
      qricon: 'link',
      name: 'URL',
      date: '12/12/2021',
      time: '14:51:23',
      qrlink: 'QR_CODE https://www.asto.de/inde.php=122',
    },
    {
      id: '1',
      qricon: 'link',
      name: 'URL',
      date: '12/12/2021',
      time: '14:51:23',
      qrlink: 'QR_CODE https://www.asto.de/inde.php=122',
    },
    {
      id: '1',
      qricon: 'link',
      name: 'URL',
      date: '12/12/2021',
      time: '14:51:23',
      qrlink: 'QR_CODE https://www.asto.de/inde.php=122',
    },
    {
      id: '1',
      qricon: 'link',
      name: 'URL',
      date: '12/12/2021',
      time: '14:51:23',
      qrlink: 'QR_CODE https://www.asto.de/inde.php=122',
    },
  ]);
  const GetallQrCodeScanhistory = () => {
    if (user !== null && user !== "" && user !== undefined) {
      getallQrCodeScanhistory(user?.id, "")
        .then((res) => {
          console.log("ScanHistoryData", res.data)
          setProductData(res.data)
        });
    }
  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView>
        <View>
          <View style={styles.header}>
            <Ripple style={styles.backarrow} onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View style={styles.icontext}>
              <Text style={styles.headertext}>Scan History</Text>
            </View>
            <View>
              <TouchableOpacity
                style={styles.filterbtn}
                ref={touchableRef}
                onPress={openPopover}>
                <AntDesign name="filter" size={18} color="red" />
                <Text style={styles.filter}>Filter</Text>
              </TouchableOpacity>

              <Popover
                contentStyle={styles.content}
                arrowStyle={styles.arrow}
                placement="bottom"
                backgroundStyle={styles.background}
                visible={popoverVisible}
                onClose={closePopover}
                fromRect={popoverAnchorRect}
                supportedOrientations={['portrait', 'landscape']}>
                <TouchableOpacity style={styles.row5}>
                  <Entypo name="link" size={18} color={Color.themeblue} />
                  <Text style={styles.filter1}>URL</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.row5}>
                  <Feather name="file-text" size={18} color={Color.themeColor} />
                  <Text style={styles.filter1}>Text</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.row5}>
                  <Feather name="wifi" size={18} color={Color.themepink} />
                  <Text style={styles.filter1}>Wifi</Text>
                </TouchableOpacity>
              </Popover>
            </View>
          </View>
          <View>
            <View style={styles.HeaderTitle}>
              <Text style={styles.LabelText}>Today</Text>
            </View>

            <View style={styles.SimilarData}>
              <FlatList
                keyboardDismissMode={'on-drag'}
                data={ProductData}
                renderItem={({ item }) => (
                  <ScanHistoryItem
                    item={item}
                    onPressdelete={() => {
                      showModal();
                    }}
                    onscanClick={() => {
                      navigation.navigate('ScanDetail', {});
                    }}
                    onPressedit={() => {
                      navigation.navigate('ScanDetail', {});
                    }}
                    onPressShare={onShare}
                    onPressSave={() => {
                      navigation.navigate('SaveQrCode', {});
                    }}
                  />
                )}
                keyExtractor={({ item }, index) => index.toString()}
              />
            </View>
          </View>

          <View>
            <View style={styles.HeaderTitle}>
              <Text style={styles.LabelText}>Yesterday</Text>
            </View>

            <View style={styles.SimilarData}>
              <FlatList
                keyboardDismissMode={'on-drag'}
                data={ProductData}
                renderItem={({ item }) => (
                  <ScanHistoryItem
                    item={item}
                    onscanClick={() => {
                      navigation.navigate('ScanDetail', {});
                    }}
                    onPressedit={editnameshowModal}
                    onPressdelete={showModal}
                    onPressShare={onShare}
                    onPressSave={() => {
                      navigation.navigate('SaveProduct', {});
                    }}
                  />
                )}
                keyExtractor={({ item }, index) => index.toString()}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      <Fabbutton />
      {/* modal */}
      <Modal
        visible={deletevisible}
        onDismiss={hideModal}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modalheader}>
            <Text style={styles.modalheadertext}>Delete ?</Text>
          </View>
          <View style={styles.modaltext}>
            <Text style={styles.modaltexttext}>do you want to delete?</Text>
            <View style={styles.flexbutton}>
              <Ripple style={styles.canclebtn} onPress={hideModal}>
                <Text style={styles.textcolor}>Cancel</Text>
              </Ripple>
              <Ripple style={styles.okbtn} onPress={hideModal}>
                <Text style={styles.textcolor}>OK</Text>
              </Ripple>
            </View>
          </View>
        </View>
      </Modal>

      {/* Endmodal */}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({

  textcolor: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 22,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 19,
    marginTop: 5,
    marginBottom: 0,
    marginHorizontal: 15,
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
  canclebtn: {
    backgroundColor: Color.gray,
    marginHorizontal: 5,
    height: 35,
    paddingHorizontal: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okbtn: {
    backgroundColor: Color.gray,
    marginHorizontal: 5,
    height: 35,
    paddingHorizontal: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modaltexttext: {
    fontSize: 15,
    color: 'black',
    fontFamily: 'Poppins-Regular',
    lineHeight: 19,
  },

  modalheadertext: {
    fontSize: 16,
    color: Color.white,
    fontFamily: 'Poppins-Medium',
    lineHeight: 19,
  },
  flexbutton: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modaltext: {
    padding: 15,
  },
  modalheader: {
    backgroundColor: 'red',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  LabelText: {
    color: Color.themeblack,
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 7,
    marginVertical: 4,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Regular',
  },
  checkboxcontainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 17,
    marginVertical: 5,
  },
  btnrow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 15,
  },
  buttonContainer3: {
    marginHorizontal: 3,
    marginVertical: 5,
  },
  filter: {
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: Color.themeblack,
    lineHeight: 20,
    marginLeft: 5,
  },
  filterbtn: {
    backgroundColor: Color.white,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    height: 40,
    width: 80,
    borderRadius: 10,
  },
  row5: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
    paddingHorizontal: 15,
  },
  alarmtext: {
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 5,
    fontSize: SIZES.font16,
    color: 'white',
  },
  alarmbtn: {
    backgroundColor: '#05A473',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: 'black',
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowOpacity: 0.8,
    shadowRadius: 2.92,
    elevation: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
  },
  complaintitletext: {
    fontFamily: 'Poppins-Medium',
    lineHeight: 25,
    color: '#000',
    fontSize: SIZES.font18,
    marginLeft: 10,
  },
  complaintext: {
    color: '#fff',
    fontSize: SIZES.font14,
  },
  complainbtn1: {
    backgroundColor: '#05A473',

    paddingVertical: 9,
    paddingHorizontal: 10,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.23,
    shadowRadius: 1.1,
    elevation: 1,
    // marginBottom: 5,
  },
  complainbtn2: {
    backgroundColor: '#FF0100',

    paddingVertical: 9,
    paddingHorizontal: 10,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.23,
    shadowRadius: 1.1,
    elevation: 1,
    // marginBottom: 5,
  },
  flex: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
    alignItems: 'center',
  },
  bottomsheet: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  Checkbox: {
    justifyContent: 'space-between',
    borderRadius: 10,
  },
  cardcontainer: {
    flexDirection: 'column',
  },
  button: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderRadius: 50,
    padding: 16,
  },
  maincard: {
    borderTopRightRadius: 15,
    borderTopLeftRadius: 15,
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  card: {
    justifyContent: 'space-around',
    flexDirection: 'row',
  },
  filter1: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 19,
    marginVertical: 3,
  },
  content: {
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 110,
  },
  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  talkBubble2: {
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 8.32,
    elevation: 1,
  },
  talkBubble: {
    backgroundColor: 'transparent',
    top: -20,
    // right: 5,
    elevation: 0,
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
    paddingLeft: 16,
    paddingVertical: 10,
    paddingRight: 15,
  },
  backarrow: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 4 : 3,
    paddingLeft: 10,
    paddingRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  icontext: {
    justifyContent: 'center',
    flexDirection: 'row',
  },
  SimilarData: {
    paddingHorizontal: 15,
    backgroundColor: Color.white,
    marginHorizontal: 15,
    elevation: 3,
    borderRadius: 10,
  },
});

export default ScanHistory;
