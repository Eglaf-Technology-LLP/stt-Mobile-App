import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  FlatList,
} from 'react-native';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button, RadioButton } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
import ReactBasicTable from 'react-basic-table';
import { Popover, usePopover } from 'react-native-modal-popover';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import { Qrcodeitem } from '../../components/Items';
// iconsList
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const MyQRCode = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  const [expanded, setExpanded] = React.useState(true);
  const handlePress = () => setExpanded(!expanded);
  const [value, setValue] = React.useState('first');

  const [ProductData, setProductData] = useState([
    {
      id: '1',
      SrNo: '1',
      Name: 'My web',
      Type: 'URL',
      Date: '12.02.2021',
      Qrcode: require('../../assets/Images/QRcode.png'),
      onPressQRcode: '',
    },
    {
      id: '2',
      SrNo: '2',
      Name: 'Call to friend',
      Type: 'Call',
      Date: '12.02.2021',
      Qrcode: require('../../assets/Images/QRcode.png'),
    },
    {
      id: '3',
      SrNo: '3',
      Name: 'My web',
      Type: 'URL',
      Date: '12.02.2021',
      Qrcode: require('../../assets/Images/QRcode.png'),
      onPressQRcode: '',
    },
    {
      id: '4',
      SrNo: '4',
      Name: 'My web',
      Type: 'URL',
      Date: '12.02.2021',
      Qrcode: require('../../assets/Images/QRcode.png'),
      onPressQRcode: '',
    },
  ]);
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
            <Text style={styles.icontext}>My QR Code</Text>
          </View>
          <View style={styles.searchicons}>
            <TouchableOpacity
              style={styles.filterbtn}
              ref={touchableRef}
              onPress={openPopover}>
              <AntDesign name="filter" size={18} color="red" />
              <Text style={styles.filter}>Filter</Text>
            </TouchableOpacity>
            {/*
            <View style={styles.buttonContainer3}>
              <LeftIconButtons
                title={'filter'}
                icon={'filter'}
                color={Color.red}
                ref={touchableRef}
                backgroundColor={Color.white}
                onPress={openPopover}
              />
            </View> */}
            <Popover
              contentStyle={styles.content}
              arrowStyle={styles.arrow}
              placement="bottom"
              backgroundStyle={styles.background}
              visible={popoverVisible}
              onClose={closePopover}
              fromRect={popoverAnchorRect}
              supportedOrientations={['portrait', 'landscape']}>
              <RadioButton.Group
                onValueChange={newValue => setValue(newValue)}
                value={value}>
                <Text style={styles.FilterBy}> Filter By</Text>
                <View style={styles.radiobuttonitem}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                    <RadioButton.Android value="Alphabet" />
                    <Text style={styles.subtext}>Alphabet</Text>
                  </View>
                  <View style={styles.flexrow}>
                    <FontAwesome
                      name="sort-amount-asc"
                      size={16}
                      color="grey"
                      style={styles.iconmargin}
                    />
                    <FontAwesome
                      name="sort-amount-desc"
                      size={16}
                      color="grey"
                      style={styles.iconmargin}
                    />
                  </View>
                </View>
                <View style={styles.radiobuttonitem}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                    <RadioButton.Android value="Date" />
                    <Text style={styles.subtext}>Date</Text>
                  </View>
                  <View style={styles.flexrow}>
                    <FontAwesome
                      name="sort-amount-asc"
                      size={16}
                      color="grey"
                      style={styles.iconmargin}
                    />
                    <FontAwesome
                      name="sort-amount-desc"
                      size={16}
                      color="grey"
                      style={styles.iconmargin}
                    />
                  </View>
                </View>
              </RadioButton.Group>
              <View style={styles.flex5}></View>
              <View style={styles.flex1}>
                <Ripple
                  rippleContainerBorderRadius={50}
                  style={styles.btn3Container}>
                  <Text style={styles.textallow}>CANCEL</Text>
                </Ripple>
                <Ripple
                  rippleContainerBorderRadius={50}
                  style={styles.btn3Container}
                  onPress={closePopover}>
                  <Text style={styles.textallow}>OK</Text>
                </Ripple>
              </View>
            </Popover>
          </View>
        </View>
        <View>
          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              data={ProductData}
              renderItem={({ item }) => (
                <Qrcodeitem onPressQRcode={toggleModal} item={item} />
              )}
              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>

          <Modal isVisible={isModalVisible}>
            <View style={styles.containerStyle}>
              <View style={styles.modalheader}>
                <Text style={styles.icontext}>
                  <Entypo name="link" size={20} /> URL
                </Text>
                <View style={styles.closeicon}>
                  <AntDesign
                    name="closecircle"
                    size={22}
                    color={Color.red}
                    onPress={toggleModal}
                  />
                </View>
              </View>
              <View style={styles.modalcontant}>
                <Text style={styles.linktext}>www.abc.com</Text>
                <View style={styles.qrimg}>
                  <Image
                    source={require('../../assets/Images/QRcode.png')}
                    style={styles.QRCodeImage}
                  />
                </View>
                <View style={styles.iconbtnposition}>
                  <View style={styles.editdeletecontainer}>
                    <RoundIconButton icon="circle-edit-outline" color={Color.themeblue} />
                  </View>
                  <View style={styles.editdeletecontainer}>
                    <RoundIconButton icon="trash-can" color={Color.red} />
                  </View>
                </View>
                <View style={styles.btnrow}>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      showLoader={false}
                      title={'Open'}
                      icon={'folderopen'}
                      color={Color.white}
                      backgroundColor={Color.themeblue}
                    />
                  </View>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      showLoader={false}
                      title={'Download'}
                      icon={'download'}
                      color={Color.white}
                      backgroundColor={Color.themepink}
                    />
                  </View>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      showLoader={false}
                      title={'share'}
                      icon={'sharealt'}
                      color={Color.white}
                      backgroundColor={Color.greybtn}
                    />
                  </View>

                </View>
                <View style={styles.btnrow2}>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      showLoader={false}
                      title={'Copy'}
                      icon={'copy1'}
                      color={Color.white}
                      backgroundColor={Color.themeColor}
                    />
                  </View>
                </View>
              </View>
              {/* <View style={styles.modalheader2}>
                <Text style={styles.icontext}>
                  <Entypo name="link" size={20} /> URL
                </Text>

              </View> */}
            </View>
          </Modal>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  textallow: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: Color.themeblack,
    lineHeight: 20,
  },
  subtext: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 18,
    marginLeft: 5,
  },
  filter1: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 22,
    marginVertical: 5,
    marginLeft: 5,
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
  iconbtnposition: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
  closeicon: {
    position: 'absolute',
    right: 10,
    top: 16,
  },
  linktext: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    lineHeight: 22,
    marginVertical: 10,
    color: Color.black,
  },
  buttonContainer3: {
    marginHorizontal: 3,

  },
  editdeletecontainer: {
    marginVertical: 5,
  },
  modalcontant: {
    alignItems: 'center',
  },
  flexrow: {
    flexDirection: 'row',
    marginLeft: 30,
  },
  iconmargin: {
    marginHorizontal: 4,
  },
  radiobuttonitem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  flex5: {
    borderTopColor: Color.gray,
    borderTopWidth: 0.5,
  },
  btn3Container: {
    marginHorizontal: 8,
    paddingHorizontal: 5,
    height: 20,
  },
  flex1: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginHorizontal: 20,
    marginVertical: 10,
  },
  FilterBy: {
    fontSize: SIZES.font18,
    fontFamily: 'Poppins-SemiBold',
    paddingHorizontal: 8,
    color: Color.black,
  },

  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  content: {
    paddingHorizontal: 5,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 200,
  },
  containerStyle: {
    backgroundColor: 'white',

    borderRadius: 10,
  },
  modaltext: {
    padding: 10,
  },
  modalheader: {
    backgroundColor: Color.gray,
    paddingHorizontal: 6,
    paddingVertical: 15,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'center',
  },
  modalheader2: {
    backgroundColor: Color.gray,
    paddingHorizontal: 6,
    paddingVertical: 15,
    marginTop: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignItems: 'center',
  },
  modalbg: {
    backgroundColor: Color.white,
    borderRadius: 5,
    padding: 10,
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
    lineHeight: 25,
    textAlign: 'center',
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
  btnrow: {
    flexDirection: 'row',
    justifyContent: 'center',

  },
  btnrow2: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
});

export default MyQRCode;
