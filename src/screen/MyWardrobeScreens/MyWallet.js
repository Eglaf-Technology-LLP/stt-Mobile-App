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
  Alert,
  RefreshControl
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { MyWalletitem } from '../../components/Items';
import Fabbutton from '../../components/Fabbutton';
import { Button, Menu, Divider, Provider, Modal, RadioButton, List } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import { Color, SIZES } from '../../constants/Constants';
import { getWalletProductList, deleteWalletProduct } from '../../app/Api/MyWardrobApi/api'
import config from '../../../config';
// import { set } from 'lodash';
import { useSelector } from 'react-redux';
import Loader from '../../components/Loader';

const MyWallet = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
  const { user } = useSelector(state => state.userReducer);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);

  useEffect(() => {
    GetProductList();
    const unsubscribe = navigation.addListener('focus', () => {
      GetProductList();
    });
    return unsubscribe;
  }, []);
  const [isModalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };
  const [value, setValue] = React.useState('first');
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();

  const [visible1, setVisible1] = React.useState(false);
  const showModal = () => setVisible1(true);
  const hideModal = () => setVisible1(false);
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
  };
  const [filteredData, setFilteredData] = useState(ProductList);
  const handleClick = (event) => {

  }
  const [ProductList, setProductList] = useState([
    // {
    //   id: '1',
    //   title: 'U',
    //   category: 'Uncategorised',
    //   subcategory: 'Stuff',
    //   badge: '4',
    //   backgroundColor: '#89CA00',
    //   img1: require('../../assets/Images/Product/prod-4.png'),
    //   img2: require('../../assets/Images/Product/prod-2.png'),
    //   img3: require('../../assets/Images/Product/prod-1.png'),
    //   img4: require('../../assets/Images/Product/prod-3.png'),
    //   img5: require('../../assets/Images/Product/prod-4.png'),
    // },
    // {
    //   id: '2',
    //   title: 'W',
    //   category: 'Wife',
    //   subcategory: 'Stuff',
    //   badge: '8',
    //   backgroundColor: '#F2CF18',
    //   img1: require('../../assets/Images/Product/prod-4.png'),
    //   img2: require('../../assets/Images/Product/prod-3.png'),
    //   img3: require('../../assets/Images/Product/prod-1.png'),
    //   img4: require('../../assets/Images/Product/prod-3.png'),
    //   img5: require('../../assets/Images/Product/prod-4.png'),
    // },
    //   {
    //     id: '3',
    //     title: 'H',
    //     category: 'Home',
    //     subcategory: 'Stuff',
    //     badge: '16',
    //     backgroundColor: '#888888',
    //     img1: require('../../assets/Images/Product/prod-4.png'),
    //     img2: require('../../assets/Images/Product/prod-2.png'),
    //     img3: require('../../assets/Images/Product/prod-1.png'),
    //     img4: require('../../assets/Images/Product/prod-4.png'),
    //     img5: require('../../assets/Images/Product/prod-4.png'),
    //   },
    //   {
    //     id: '4',
    //     title: 'U',
    //     category: 'Uncategorised',
    //     subcategory: 'Stuff',
    //     badge: '4',
    //     backgroundColor: '#89CA00',
    //     img1: require('../../assets/Images/Product/prod-4.png'),
    //     img2: require('../../assets/Images/Product/prod-2.png'),
    //     img3: require('../../assets/Images/Product/prod-1.png'),
    //     img4: require('../../assets/Images/Product/prod-3.png'),
    //     img5: require('../../assets/Images/Product/prod-4.png'),
    //   },
  ]);
  const GetProductList = () => {
    setProductList([]);
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      console.log("user=>", user?.id)
      getWalletProductList(user?.id, "",)
        .then((res) => {
          SetIsRefresh(false)
          setViewLoading(false);
          console.log("My Wallet res.data-", res.data)
          setProductList(res.data);
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setProductList([]);
          console.log("My Wallet=>", err)
        })
    }
    else {
      setViewLoading(false);
      SetIsRefresh(false)
    }

  }
  const DeleteWalletProduct = (walletCategoryId) => {
    hideModal()
    console.log('ReminderIDdfkjgn', walletCategoryId)
    setViewLoading(false);
    if (walletCategoryId?._id != null && walletCategoryId?._id != "") {
      setViewLoading(false);
      if (user !== null && user !== "" && user !== undefined) {
        console.log("user=>", user?.id)
        Alert.alert(
          "Delete" + ' ' + walletCategoryId?.name,
          "Are You Sure Delete" + ' ' + walletCategoryId?.name,
          [
            {
              text: "Cancel",
              onPress: () => console.log("Cancel Pressed"),
              style: "cancel"
            },
            {
              text: "OK", onPress: () =>
                deleteWalletProduct(user?.id, walletCategoryId?._id, "")
                  .then((res) => {
                    console.log("res.data=>", res.data)
                    setViewLoading(false);
                    if (res?.data?.responseType === "Success") {
                      GetProductList();
                      setSnackbarMessage("Your Product is Delete ");
                    }
                  })
                  .catch((err) => {
                    setViewLoading(false);
                    // Alert.alert(err.data.status)
                    console.log(err)
                  })
            }
          ]
        );

      }
    }
  }
  const onRefresh = React.useCallback(() => {
    // SetIsRefresh(true)
    GetCategoryList();
    setselectedCategoryList([]);
    setSelectedAllCategory(false);

    GetProductList();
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
        <View>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View>
              <View style={styles.icontext}>
                <Text style={styles.headertext}>My Wallet</Text>
              </View>
            </View>
            <View style={styles.searchicons}>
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
                <RadioButton.Group
                  onValueChange={newValue => setValue(newValue)}
                  value={value}>
                  <Text style={styles.FilterBy}> Filter By</Text>
                  <View style={styles.radiobuttonitem}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                      <RadioButton value="Alphabet" onPress={() => { handleClick(ProductList) }} />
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
                      <RadioButton value="Date" />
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
                  <Ripple style={styles.btn3Container}>
                    <Text style={styles.textallow}>CANCEL</Text>
                  </Ripple>
                  <Ripple style={styles.btn3Container} onPress={closePopover}>
                    <Text style={styles.textallow}>OK</Text>
                  </Ripple>
                </View>
              </Popover>
            </View>
          </View>
          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              data={ProductList}

              renderItem={({ item }) => <MyWalletitem item={item}
                onarrowiconPress={(WalletProductDetails) => {
                  navigation.navigate('MainCategory', { WalletProductDetails });
                }}
                onpressdelete={(walletCategoryId) => { DeleteWalletProduct(walletCategoryId) }}
              />}

              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>
        </View>
      </ScrollView>
      <Fabbutton />
      <Modal
        visible={visible1}
        onDismiss={hideModal}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modalheader}>
            <Text style={styles.modalheadertext}>Delete ?</Text>
          </View>
          <View style={styles.modaltext}>
            <Text style={styles.modaltexttext}>
              do you want to delete all category?
            </Text>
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
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  okbtn: {
    backgroundColor: Color.gray,
    marginHorizontal: 5,
    height: 30,
    width: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  canclebtn: {
    backgroundColor: Color.gray,
    marginHorizontal: 5,
    height: 30,
    width: 70,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textcolor: {
    color: Color.themeblack,
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    lineHeight: 19,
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
    marginTop: 15,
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
  // FILTER
  textallow: {
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    color: Color.themeblack,
    lineHeight: 15,
    marginLeft: 5,
  },
  subtext: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 18,
    marginLeft: 5,
  },
  filter: {
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: Color.themeblack,
    lineHeight: 20,
    marginLeft: 5,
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
    top: 10,
  },
  linktext: {
    fontSize: 18,
    fontFamily: 'Poppins-Mediam',
    marginVertical: 10,
    color: Color.black,
  },
  buttonContainer3: {
    marginHorizontal: 3,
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
  flex5: {
    borderTopColor: Color.gray,
    borderTopWidth: 0.5,
  },
  btn3Container: {
    marginHorizontal: 8,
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
    color: Color.themeblack,
  },
  radiobuttonitem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  //   FILTER
  headertext: {
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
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
    justifyContent: 'center',
    flexDirection: 'row',
  },
  SimilarData: {
    backgroundColor: Color.white,
  },
});

export default MyWallet;
