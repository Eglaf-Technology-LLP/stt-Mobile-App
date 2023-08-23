import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ToastAndroid,
  SafeAreaView,
  SearchBar,
  Platform,
  Alert,
  RefreshControl
} from 'react-native';
import Toast from 'react-native-root-toast';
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
import { Color, mobileView, Shadow, SIZES } from '../../constants/Constants';

import { getWalletProductList, deleteWalletProduct } from '../../app/Api/MyWardrobApi/api'
import config from '../../../config';
// import { set } from 'lodash';
import { useSelector } from 'react-redux';
import Loader from '../../components/Loader';
import { Badge, Snackbar } from 'react-native-paper';

import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';

const MyWallet = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [snackbar, setsnackbar] = React.useState(false);

  const onToggleSnackBar = () => setsnackbar(!snackbar);
  const onDismissSnackBar = () => setsnackbar(false)
  const [SnackbarMessage, setSnackbarMessage] = useState('');
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // console.log("user=>", auth0Tokeninfo?.accessToken)
  const [isRefresh, SetIsRefresh] = useState(false)
  const [viewLoading, setViewLoading] = useState(false);
  const [SortColumnType, setSortColumnType] = useState('Desc');
  const [SortColumn, setSortColumn] = useState('addeddate');
  const [deletevisible, setdeletevisible] = React.useState(false);
  const [WalletDeleteItem, setWalletDeleteItem] = React.useState("");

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
  const [value, setValue] = React.useState('Alphabet');
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  const [filteredData, setFilteredData] = useState([]);
  const handleClick = () => {
    closePopover();
    let ProductDataTempobj = [...filteredData]
    let ProductDataobj = [...ProductList]
    console.log("value", value)
    if (value === "Alphabet") {
      if (ProductDataTempobj.length > 0) {
        // let Data = ProductDataTempobj?.sort((a, b) => a?.name.localeCompare(b?.name))
        setProductList(ProductDataTempobj)
      }
    }
    else if (value === "Date") {
      if (ProductDataTempobj.length > 0) {
        console.log("ProductDataobj=>,", ProductDataTempobj)
        let Data = ProductDataTempobj?.sort((a, b) => a?.updatedDate.localeCompare(b?.updatedDate))
        console.log("ProductDataobj2=>,", Data)
        setProductList(Data)
      }
    }
    else {
      setProductList(ProductDataobj)
    }

    // closePopover()
    return;

  }
  const [ProductList, setProductList] = useState([]);
  const GetProductList = async () => {
    setProductList([]);
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      getWalletProductList(user?.id, auth0Tokeninfo?.accessToken,)
        .then((res) => {
          console.log("Responce===>", res.data)
          SetIsRefresh(false)
          setViewLoading(false);
          setProductList(res.data);
          setFilteredData(res.data)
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
  const showModalDelete = (Items) => {
    setWalletDeleteItem(Items)
    setTimeout(
      () => {
        setdeletevisible(true)
      },
      Platform.OS === 'ios' ? 300 : 0,
    );
    // setdeletevisible(true)
  }
  const hideModalDelete = () => {
    setdeletevisible(false)
    setWalletDeleteItem(null)
  }
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
    width: mobileView ? '90%' : 400,
    alignSelf: 'center',
  };
  const DeleteWalletProduct = (walletCategoryId) => {
    if (walletCategoryId?._id != null && walletCategoryId?._id != "") {
      if (user !== null && user !== "" && user !== undefined) {
        setViewLoading(true);
        deleteWalletProduct(user?.id, walletCategoryId?._id, auth0Tokeninfo?.accessToken)
          .then((res) => {
            console.log("res.data=>", res.data)
            setViewLoading(false);
            if (res?.data?.responseType === "Success") {
              GetProductList();
              // setSnackbarMessage("Your Product is Delete ");
              // setsnackbar(true);
              "ios" === Platform.OS ? Toast.show('Your Product is Delete', Toast.LONG) : ToastAndroid.show('Your Product is Delete', ToastAndroid.LONG);
            }
          })
          .catch((err) => {
            setViewLoading(false);
            console.log(err)
          })
      }
    }
  }
  const onRefresh = React.useCallback(() => {
    // SetIsRefresh(true)
    setValue('Alphabet')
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
                      <RadioButton value="Alphabet" />
                      <Text style={styles.subtext}>Alphabet</Text>
                    </View>
                    <View style={styles.flexrow}>
                      {/* <FontAwesome
                        name="sort-amount-asc"
                        size={16}
                        color="grey"
                        style={styles.iconmargin}
                      /> */}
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
                      {/* <FontAwesome
                        name="sort-amount-desc"
                        size={16}
                        color="grey"
                        style={styles.iconmargin}
                      /> */}
                    </View>
                  </View>
                </RadioButton.Group>
                <View style={styles.flex5}></View>
                <View style={styles.flex1}>
                  <Ripple style={styles.btn3Container} onPress={closePopover}>
                    <Text style={styles.textallow}>CANCEL</Text>
                  </Ripple>
                  <Ripple style={styles.btn3Container} onPress={() => { handleClick(); }}>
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
                  navigation.push('MainCategory', { WalletProductDetails });
                }}
                onpressdelete={(walletCategoryId) => { showModalDelete(walletCategoryId) }}
              />}

              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={deletevisible}
        onDismiss={hideModalDelete}
        contentContainerStyle={containerStyle}>
        <View>
          <View style={styles.modalheader}>
            <Text style={styles.modalheadertext}>Delete {WalletDeleteItem?.name} ?</Text>
          </View>
          <View style={styles.modaltext}>
            <Text style={styles.modaltexttext}>do you want to delete {WalletDeleteItem?.name} ?</Text>
            <View style={styles.flexbutton}>
              <Ripple style={styles.canclebtn} onPress={hideModalDelete}>
                <Text style={styles.textcolor}>Cancel</Text>
              </Ripple>
              <Ripple style={styles.okbtn} onPress={() => { DeleteWalletProduct(WalletDeleteItem), hideModalDelete() }}
              >
                <Text style={styles.textcolor}>OK</Text>
              </Ripple>
            </View>
          </View>
        </View>
      </Modal>
      <Fabbutton />
      <Height height={50} />
      <MainTabScreen active='wallet' />
      <Snackbar
        visible={snackbar}
        onDismiss={onDismissSnackBar}
        action={{
          label: 'Undo',
          onPress: () => {
            // Do something
          },
        }}>
        {SnackbarMessage}
      </Snackbar>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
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
    ...Shadow,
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
    height: 30,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  flex1: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    // marginHorizontal: 20,
    marginTop: 6,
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
    ...Shadow,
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
  modaltext: {
    padding: 15,
  },
  modalheader: {
    backgroundColor: 'red',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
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
    marginTop: 20,
  },
  canclebtn: {
    backgroundColor: Color.gray,
    marginHorizontal: 5,
    height: 35,
    paddingHorizontal: 10,
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okbtn: {
    backgroundColor: Color.gray,
    marginHorizontal: 5,
    height: 35,
    paddingHorizontal: 10,
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textcolor: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Medium',
    lineHeight: 22,
  },
});

export default MyWallet;
