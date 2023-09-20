import React, { useState } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  StyleSheet,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  Platform,
  ToastAndroid,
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
// components
import { LeftIconButton } from '../../components/Button';
import { Button, Menu, Divider, Provider, Modal, List, Snackbar } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
// Constants
import { Color, mobileView, Shadow, SIZES } from '../../constants/Constants';
import _ from 'lodash';
import config from '../../../config';
import Loader from '../../components/Loader';
import { deleteCategory, updateCategory } from '../../app/Api/CategoryApi/api';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';


const EditCategory = ({ route }) => {
  const navigation = useNavigation();

  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const [CategoryItem, setCategoryItem] = useState(route.params.CategoryItem);
  const [subCategoriesList, setSubCategoryList] = useState(route.params.CategoryItem.subCategoryModelList)
  const [isSubcategoryMaltiple, setisSubcategoryMaltiple] = useState(false);
  const [subcategorylistnew, setsubcategorylistnew] = useState([]);
  const [viewLoading, setViewLoading] = useState(false);
  const [SubCategoryAddtimeError, setSubCategoryAddtimeError] = useState('');
  const [categoryName, setScategoryName] = useState(CategoryItem?.name)
  const [deletevisible, setdeletevisible] = React.useState(false);

  const [Issnackbar, setIssnackbar] = React.useState(false);
  const onToggleSnackBar = () => setIssnackbar(!Issnackbar);
  const onDismissSnackBar = () => setIssnackbar(false);
  const [SnackbarMessage, setSnackbarMessage] = useState('');
  const [isRefresh, SetIsRefresh] = useState(false)
  const createSubCategoryUI = () => {
    return subcategorylistnew.map((el, i) =>
      <View style={styles.row1} key={i}>
        <TextInput
          placeholder="Enter new sub category"
          style={[styles.Textbox1, styles.Textbox]}
          onChange={SubCategoryhandleChange(i)}
        />
        <TouchableOpacity onPress={(e) => { SubCategoryremoveClick(i) }}>
          <AntDesign name="close" size={20} color="black" />
        </TouchableOpacity>
      </View>
    )
  }
  const backButtonClick = () => {
    navigation.goBack()
  }
  const showModalDelete = () => {
    setTimeout(
      () => {
        setdeletevisible(true)
      },
      Platform.OS === 'ios' ? 300 : 0,
    );

  }
  const hideModalDelete = () => {
    setdeletevisible(false)
  }
  const containerStyle = {
    backgroundColor: 'white',
    marginHorizontal: 30,
    borderRadius: 10,
    width: mobileView ? '90%' : 400,
    alignSelf: 'center',
  };
  const onChangeMaincategory = (event) => {
    setScategoryName(event);
  }
  const onChangeSubcategory = (event, id) => {
    console.log("event=>", event)
    console.log("event=>", id)
    let subcategorylistListUpdate = [...subCategoriesList];
    subcategorylistListUpdate.map((item, index) => {
      console.log("item=>dif", item)
      if (item._id === id) {
        item.name = event
      }
      setSubCategoryList(subcategorylistListUpdate)
    })
  }
  const RemovedSubCategory = (i) => {
    let CategoryItemObj = CategoryItem;
    if (CategoryItemObj != null) {
      CategoryItemObj.subCategoryModelList.splice(i, 1);
      setCategoryItem(n => {
        return {
          ...n,
          subCategoryModelList: CategoryItemObj.subCategoryModelList
        };
      });
    }
  }

  const SubCategoryaddClick = (e) => {
    setsubcategorylistnew(n => [...n, ""]);
  }

  const SubCategoryremoveClick = (i) => {
    let subcategorylistnewTemp = [...subcategorylistnew];
    subcategorylistnewTemp.splice(i, 1);
    setsubcategorylistnew(subcategorylistnewTemp);
  }
  const SubCategoryhandleChange = i => event => {
    setSubCategoryAddtimeError('');
    let subcategorylistnewTemp = [...subcategorylistnew];
    subcategorylistnewTemp[i] = event.nativeEvent.text;
    setsubcategorylistnew(subcategorylistnewTemp);
    const unique = [...new Set(subcategorylistnewTemp)];

    if (subcategorylistnewTemp.length === unique.length) {
      setisSubcategoryMaltiple(false);
      let CategoryItemObj = CategoryItem;
      if (CategoryItemObj != null) {
        const uniqueOldCheck = CategoryItemObj.subCategoryModelList.find(data => data.name === event.nativeEvent.text);
        if (uniqueOldCheck != null) {
          setisSubcategoryMaltiple(true);
        }

      }

    }
    else {
      setisSubcategoryMaltiple(true);

    }

  }

  const UpdateCategory = () => {
    setViewLoading(true);
    let retval = true;
    let CategoryItemObj = CategoryItem;
    let subcategorylistnewTemp = [...subcategorylistnew];
    if (CategoryItemObj.subCategoryModelList.length === 0) {
      if (CategoryItem.subCategoryModelList.length === 0 && subcategorylistnew.length === 0) {
        setSubCategoryAddtimeError('sub Category name must be filled out')
        retval = false;
      }
      else {
        if (subcategorylistnew.length > 0) {
          const found = subcategorylistnew.find(element => element === "" || element === '' || element === null);
          if (found != undefined) {
            setSubCategoryAddtimeError('Sub Category Name must be filled out')
            retval = false;
          }
          const unique = [...new Set(subcategorylistnewTemp)];
          if (subcategorylistnewTemp.length === unique.length) {
            setisSubcategoryMaltiple(false);
          }
          else {
            setisSubcategoryMaltiple(true);
            retval = false;
          }

        }
      }
    }
    else {
      if (subcategorylistnew.length > 0) {
        const found = subcategorylistnew.find(element => element === "" || element === '' || element === null);
        if (found != undefined) {
          setSubCategoryAddtimeError('Sub Category Name must be filled out')
          retval = false;
        }
        if (isSubcategoryMaltiple === true) {
          retval = false;
        }
      }

    }
    let SubCategoryListtemp = [];
    if (CategoryItemObj.subCategoryModelList != null && CategoryItemObj.subCategoryModelList.length > 0) {
      for (let index = 0; index < CategoryItemObj.subCategoryModelList.length; index++) {
        let SubcategoryDetlis = {
          _id: CategoryItemObj.subCategoryModelList[index]._id,
          name: CategoryItemObj.subCategoryModelList[index].name
        };
        SubCategoryListtemp.push(SubcategoryDetlis);
      }
    }
    if (subcategorylistnew != null && subcategorylistnew.length > 0) {
      for (let index = 0; index < subcategorylistnew.length; index++) {
        let SubcategoryDetlis = {
          _id: "",
          name: subcategorylistnew[index]
        };
        SubCategoryListtemp.push(SubcategoryDetlis);
      }
    }
    if (retval === true) {
      if (user !== null && user !== "" && user !== undefined) {

        let CategoryModel = {
          "_id": CategoryItem._id,
          "Name": categoryName,
          "subCategoryModelList": SubCategoryListtemp,
          "UserCompanyID": user?.id,
          "ParentID": '0',
        }
        setViewLoading(false);
        console.log("CategoryModel=>", CategoryModel)
        updateCategory(CategoryModel, user?.id, CategoryItem?._id, auth0Tokeninfo?.accessToken)
          .then((res) => {
            SetIsRefresh(false)
            setViewLoading(false);
            console.log("create Category Res =>", res.data)
            if (res?.data?._id !== null && res?.data?._id !== "" && res?.data?._id !== undefined) {
              // backButtonClick();
              onCancelCategory()
            }
          })
          .catch((err) => {
            setViewLoading(false);
            SetIsRefresh(false)
            Alert.alert(err)
            console.log("=====>", err)
          })
      }
      else {
        setViewLoading(false);
        SetIsRefresh(false)
      }
      // AsyncStorage.getItem("UserId")
      //   .then((value) => {
      //     value = "620202488a12a21da0b536fe";
      //     if (value !== "" && value != undefined && value != null) {
      //       var data = {
      //         _id: CategoryItem._id,
      //         Name: CategoryItem.name,
      //         subCategoryModelList: SubCategoryListtemp,
      //         UserCompanyID: value,
      //         ParentID: '0',
      //       }
      //       debugger;
      //       fetch(config.apiUrl + "Category/UpdateCategory?id=" + CategoryItem._id,
      //         {
      //           method: "PUT",
      //           headers: {
      //             'Content-Type': 'application/json',
      //             "userCompanyID": value,
      //           },
      //           body: JSON.stringify(data)
      //         }).then((result1) => {
      //           debugger;
      //           result1.json().then((resp) => {
      //             setViewLoading(false);
      //             if (resp != null) {
      //               onCancelCategory();
      //             }
      //           })
      //         })
      //         .catch((error) => {
      //           console.error('There was an error!', error);
      //           setViewLoading(false);
      //         })
      //     }
      //     else {
      //       setViewLoading(false);
      //     }
      //   })
      // setViewLoading(false);
    }
    else {
      setViewLoading(false);
    }
  }

  const onClearCategory = () => {
    setisSubcategoryMaltiple(false);
    setsubcategorylistnew([]);
    setSubCategoryAddtimeError('')
    setViewLoading(false);
  }
  const onCancelCategory = () => {
    setisSubcategoryMaltiple(false);
    setsubcategorylistnew([]);
    setSubCategoryAddtimeError('')
    setViewLoading(false);
    navigation.push('MyCategory');

  }
  const onDeleteCategory = () => {
    let CategoryID = CategoryItem?._id;
    console.log('CategoryItem', CategoryItem)
    if (CategoryID !== null && CategoryID !== "", CategoryID !== undefined) {
      // setViewLoading(false);
      if (user !== null && user !== "" && user !== undefined) {
        // setViewLoading(false);
        console.log("user=>", user?.id)
        setViewLoading(true),
          deleteCategory(user?.id, CategoryID, auth0Tokeninfo?.accessToken)
            .then((res) => {
              setViewLoading(false);
              console.log("res.data Delete Category =", res.data)
              if (res.data) {
                onCancelCategory()
                // setSnackbarMessage('Deleted Successfilly')
                // setIssnackbar(true);
                "ios" === Platform.OS ? Toast.show('Deleted Successfilly', Toast.LONG) : ToastAndroid.show('Deleted Successfilly', ToastAndroid.LONG);
              }
              else {
                // setSnackbarMessage('File Not Deleted')
                // setIssnackbar(true);
                "ios" === Platform.OS ? Toast.show('File Not Deleted', Toast.LONG) : ToastAndroid.show('File Not Deleted', ToastAndroid.LONG);
              }

            })
            .catch((err) => {
              console.log(err)
              setViewLoading(false);
            })
      }
      else {
        setViewLoading(false);
      }
      // AsyncStorage.getItem("UserId")
      //   .then((value) => {
      //     value = "620202488a12a21da0b536fe";
      //     if (value !== "" && value != undefined && value != null) {
      //       fetch(config.apiUrl + "Category/Delete?id=" + CategoryID,
      //         {
      //           method: "Delete",
      //           headers: {
      //             'Content-Type': 'application/json',
      //             "userCompanyID": value,
      //           },
      //         })
      //         .then((resp) => {
      //           resp.json().then((result) => {
      //             setViewLoading(false);
      //             if (result === true) {
      //               setSnackbarMessage("Your Caregory is Delete ");
      //               setIssnackbar(true);
      //               onCancelCategory();
      //             }
      //             else {
      //               setViewLoading(false);
      //               setSnackbarMessage(" Your Caregory is Safe ");
      //             }
      //           });
      //         }).catch((error) => {
      //           setViewLoading(false);
      //           setSnackbarMessage(" Your Caregory is Safe ");
      //         });

      //     }
      //     else {
      //       setViewLoading(false);
      //     }

      //   })
    }
    else {

      navigation.push('MyCategory');
    }

  }

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{ paddingBottom: getBottomSpace() }}>
        <Loader visible={viewLoading} />
        <ScrollView>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color="black" />
            </Ripple>
            <View>
              <Text style={styles.icontext}>Edit category</Text>
            </View>
            <View style={styles.searchicons}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View style={styles.subContainer}>

            <View style={styles.row}>
              <View style={styles.row1}>
                <View style={styles.Wbg}>
                  <Text style={styles.Wtext}>{categoryName.charAt(0).toUpperCase()}</Text>
                </View>
                <TextInput style={styles.Wifetext}
                  multiline={true}
                  value={categoryName}
                  onChangeText={(e) => { onChangeMaincategory(e) }}
                />
              </View>
              <TouchableOpacity style={styles.addmancategory} onPress={(e) => { SubCategoryaddClick(e) }}>
                <AntDesign name="pluscircle" size={21} color="green" />
              </TouchableOpacity>
            </View>
            {
              subCategoriesList != null ?
                subCategoriesList.map((item, index) => (
                  <View style={styles.row3} key={item._id}>
                    <View style={styles.row1}>
                      <TextInput
                        multiline={true}
                        style={styles.WifeSubtext}
                        value={item.name}
                        onChangeText={(e) => { onChangeSubcategory(e, item._id) }} />
                      {/* {item.name}</Text> */}
                    </View>
                    <TouchableOpacity style={styles.addmancategory} onPress={(e) => { RemovedSubCategory(index) }}>
                      <AntDesign name="minuscircle" size={21} color="red" />
                    </TouchableOpacity>
                  </View>
                ))

                : <></>

            }
            <View>
              {createSubCategoryUI()}
              {
                isSubcategoryMaltiple === true ?
                  <Text style={{ color: 'red', marginLeft: 6 }}>{'Sub Category name dublicate'}</Text>
                  : <></>
              }
              {SubCategoryAddtimeError.length > 0 &&
                <Text style={{ color: 'red', marginLeft: 6 }}>{SubCategoryAddtimeError}</Text>}
            </View>
          </View>
          <View style={styles.btnrow}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Update'}
                color={Color.white}
                backgroundColor={Color.themeColor}
                onPress={(e) => { UpdateCategory() }}

              />
            </View>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Cancel'}
                color={Color.themeColor}
                backgroundColor={Color.white}
                onPress={(e) => { onCancelCategory() }}
              />
            </View>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Delete'}
                color={Color.white}
                backgroundColor={Color.red}
                onPress={(e) => { showModalDelete() }}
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
              <Text style={styles.modalheadertext}>Delete {CategoryItem?.name} ?</Text>
            </View>
            <View style={styles.modaltext}>
              <Text style={styles.modaltexttext}>do you want to delete {CategoryItem?.name} ?</Text>
              <View style={styles.flexbutton}>
                <Ripple style={styles.canclebtn} onPress={hideModalDelete}>
                  <Text style={styles.textcolor}>Cancel</Text>
                </Ripple>
                <Ripple style={styles.okbtn} onPress={() => { onDeleteCategory(), hideModalDelete() }}
                >
                  <Text style={styles.textcolor}>OK</Text>
                </Ripple>
              </View>
            </View>
          </View>
        </Modal>
      </KeyboardAwareScrollView>
      <Height height={50} />
      <MainTabScreen active='home' />
      <Snackbar
        visible={Issnackbar}
        onDismiss={onDismissSnackBar}
        action={{
          //label: 'Undo',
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
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },
  btnrow: {
    flexDirection: 'row',
    marginTop: 40,
    justifyContent: 'center',

  },
  buttonContainer: {
    width: '25%',
    marginHorizontal: 7,
  },
  delettext: {
    color: '#1A1A1A',
    fontSize: SIZES.font15,
  },
  sidebarItem: {
    paddingVertical: 0,
    marginTop: 0,
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  mainWrapper: {
    height: '100%',
    width: '100%',
    backgroundColor: Color.white,
    paddingBottom: 60,
  },
  container: {
    backgroundColor: Color.white,
    height: '100%',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  MainTitle: {
    color: '#1A1A1A',
    fontSize: 16,
  },
  SubTitle: {
    color: '#1A1A1A',
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
  },

  filter1: {
    paddingHorizontal: 17,
    paddingTop: 15,
    paddingBottom: 8,
  },
  content: {
    padding: 0,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 150,
  },
  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  Textbox1: {
    borderBottomWidth: 0.5,
    marginVertical: Platform.OS === 'android' ? 20 : 0,
    paddingVertical: Platform.OS === 'android' ? 5 : 15,
  },
  addmancategory1: {
    width: '20%',
  },
  Textbox: {
    marginHorizontal: 15,
    width: '75%',
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
  },
  ColInput: {
    flexDirection: 'row',
  },
  WifeSubtext: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    lineHeight: 22,
    color: Color.themeblack,
    marginLeft: 20,
    width: '80%',
  },
  Wifetext: {
    fontSize: SIZES.font20,
    // paddingVertical: Platform.OS === 'android' ? 15 :15,
    color: Color.green,
    marginLeft: 10,
    width: '65%',
  },
  addmancategory: {
    backgroundColor: '#C0C0C0',
    alignItems: 'center',
    justifyContent: 'center',
    height: 35,
    width: 35,
    ...Shadow,
    borderRadius: 4,
  },
  subContainer: {
    backgroundColor: Color.white,
  },
  row3: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    // paddingVertical: Platform.OS === 'android' ? 7 :15,
    borderBottomColor: Color.black,
    borderBottomWidth: 0.5,
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Platform.OS === 'android' ? 5 : 20,
  },
  row: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: Color.black,
    borderBottomWidth: 0.5,
    justifyContent: 'space-between',
  },
  textcolor: {
    color: Color.black,
    fontSize: SIZES.font12,
  },
  canclebtn: {
    borderWidth: 0.5,
    borderColor: 'black',
    marginTop: 20,
    padding: 0,
    marginRight: 10,
    color: 'black',
  },
  okbtn: {
    borderWidth: 0.5,
    backgroundColor: Color.gray,
    marginTop: 20,
    paddingVertical: 0,
  },
  modaltexttext: {
    fontSize: 12,
    color: 'black',
  },

  modalheadertext: {
    fontSize: 14,
    color: Color.white,
  },
  flexbutton: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modaltext: {
    padding: 10,
  },
  modalheader: {
    backgroundColor: 'red',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  margin: {
    marginHorizontal: 9,
  },
  icon: {
    flexDirection: 'row',
  },
  Wtext: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    lineHeight: 22,
    color: Color.white,
  },

  Wbg: {
    height: 37,
    width: 37,
    backgroundColor: '#F2CF18',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    backgroundColor: Color.white,
    height: '100%',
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

export default EditCategory;
