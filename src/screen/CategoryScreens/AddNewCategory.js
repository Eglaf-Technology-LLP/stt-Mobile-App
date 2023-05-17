import React, { useState } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import AntDesign from 'react-native-vector-icons/AntDesign';
// components
import { LeftIconButton } from '../../components/Button';

import Ripple from 'react-native-material-ripple';
import { Color, Shadow, SIZES } from '../../constants/Constants';
import config from '../../../config';
import Loader from '../../components/Loader';
import { useSelector } from 'react-redux';
import { checktegory, createCategory } from '../../app/Api/CategoryApi/api';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import { getBottomSpace } from 'react-native-iphone-x-helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const AddNewCategory = ({ route }) => {
  const navigation = useNavigation();

  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [subcategory, setSubCategory] = React.useState('');
  const [MainCategory, setMainCategory] = useState('');
  const [MainCategoryError, setMainCategoryError] = useState('');
  const [isSubcategoryMaltiple, setisSubcategoryMaltiple] = useState(false);
  const [SubCategoryAddtimeError, setSubCategoryAddtimeError] = useState('');
  const [subcategorylistnew, setsubcategorylistnew] = useState(['']);
  const [viewLoading, setViewLoading] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)

  const onChangeMaincategory = (event) => {
    console.log('evenet,', event.length)
    // if (event.length >= 30) {
    //   setMainCategoryError('Can not write more than 30 words');
    // }
    // else {
    setMainCategoryError('');
    setMainCategory(event);
    // }
  }
  const SubCategoryremoveClick = (i) => {
    let subcategorylistnewTemp = [...subcategorylistnew];
    subcategorylistnewTemp.splice(i, 1);
    setsubcategorylistnew(subcategorylistnewTemp);
  }
  const SubCategoryhandleChange = i => event => {
    // console.log("subcategoryEvent=>", event.nativeEvent.text)
    // if (event.nativeEvent.text.length >= 30) {
    //   setSubCategoryAddtimeError('Can not write more than 30 words');
    // }
    // else {
    setSubCategoryAddtimeError('');
    let subcategorylistnewTemp = [...subcategorylistnew];
    subcategorylistnewTemp[i] = event.nativeEvent.text;
    setsubcategorylistnew(subcategorylistnewTemp);
    const unique = [...new Set(subcategorylistnewTemp)];
    if (subcategorylistnewTemp.length === unique.length) {
      setisSubcategoryMaltiple(false);
    }
    else {
      setisSubcategoryMaltiple(true);
    }
    // }
  }
  const createSubCategoryUI = () => {
    return subcategorylistnew.map((el, i) =>
      <View style={styles.row1}>
        <View style={styles.inputwidth}>
          <TextInput
            maxLength={30}
            placeholder="Sub Category"
            value={el || ''}
            style={styles.categorytextbox}
            placeholderTextColor={Color.gray}
            onChange={SubCategoryhandleChange(i)}
          />
          <Text style={{ textAlign: "right", marginRight: 10, color: Color.red, fontSize: 11, fontFamily: 'Poppins-Medium' }}>{el.length}/30</Text>
        </View>
        {
          i > 0 ?
            <View style={styles.iconcontainer}>
              <TouchableOpacity style={styles.addmancategory} onPress={(e) => { SubCategoryremoveClick(i) }}>
                <FontAwesome name="trash" size={25} color="red" />
              </TouchableOpacity>
            </View>
            : <View style={styles.iconcontainer}>
            </View>
        }

      </View>
    )
  }
  const SubCategoryaddClick = (e) => {
    setsubcategorylistnew(n => [...n, ""]);
  }
  const createCategoryvalid = () => {
    setViewLoading(true);
    let retval = true;
    if (MainCategory === null || MainCategory === '' || MainCategory === undefined) {
      retval = false;
      setMainCategoryError("Category name must be filled out ")
    }
    if (subcategorylistnew.length === 0) {
      setSubCategoryAddtimeError('sub Category name must be filled out')
    }
    else {
      const found = subcategorylistnew.find(element => element === "" || element === '' || element === null);
      if (found != undefined) {
        setSubCategoryAddtimeError('Sub Category Name must be filled out')
        retval = false;
      }

      const unique = [...new Set(subcategorylistnew)];
      if (subcategorylistnew.length !== unique.length) {
        retval = false;
      }
    }
    if (retval === true) {
      checkCategoryName()
      // AsyncStorage.getItem("UserId")
      //   .then((value) => {
      //     value = "620202488a12a21da0b536fe";
      //     if (value !== "" && value != undefined && value != null) {
      //       fetch(config.apiUrl + "Category/CheckCategory?id=" + '' + '&categoryName=' + MainCategory, {
      //         method: "GET",
      //         headers: {
      //           "Content-Type": "application/json",
      //           "userCompanyID": value,
      //         },
      //       }).then((resp1) => {
      //         resp1.json().then((result) => {
      //           if (result === false) {
      //             var data = {
      //               Name: MainCategory,
      //               SubCategoryList: subcategorylistnew,
      //               UserCompanyID: value,
      //               ParentID: '0',
      //             }
      //             fetch(config.apiUrl + "Category/CreateCategory",
      //               {
      //                 method: "POST",
      //                 headers: {
      //                   'Content-Type': 'application/json',
      //                   "userCompanyID": value,
      //                 },
      //                 body: JSON.stringify(data)
      //               }).then((result1) => {
      //                 result1.json().then((resp) => {
      //                   setViewLoading(false);
      //                   if (resp != null) {
      //                     CategoryClere();
      //                     navigation.push('MyCategory');
      //                   }
      //                 })
      //               })
      //               .catch((error) => {
      //                 console.error('There was an error!', error);
      //                 setViewLoading(false);
      //               })
      //           }
      //           else {
      //             setViewLoading(false);
      //             console.error('There was an error!');
      //           }

      //         });
      //       });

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
  const CreateCategory = () => {
    if (user !== null && user !== "" && user !== undefined) {

      let CategoryModel = {
        "Name": MainCategory,
        "SubCategoryList": subcategorylistnew,
        "UserCompanyID": user?.id,
        "ParentID": '0',
      }
      setViewLoading(true);
      console.log("user=>", user?.id)
      createCategory(CategoryModel, user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          SetIsRefresh(false)
          setViewLoading(false);
          console.log("create Category Res =>", res.data)
          if (res?.data?._id !== null && res?.data?._id !== "" && res?.data?._id !== undefined) {
            // backButtonClick();
            GoToCategory()
          }
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          console.log("=====>", err)
        })
    }
    else {
      setViewLoading(false);
      SetIsRefresh(false)
    }
  }
  const checkCategoryName = () => {
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      console.log("user=>", user?.id)
      checktegory(user?.id, MainCategory, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("checkCategoryName Rea= ", res.data)
          if (res.data === false) {
            CreateCategory()
          }
          else if (res.data === true) {
            Alert.alert("Category  already exists ")
          }
          else {
            console.log("Error", res.data)
            Alert.alert("Error", res.data)
          }
          SetIsRefresh(false)
          setViewLoading(false);
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          console.log("My Stuff=>", err)
        })
    }
    else {
      setViewLoading(false);
      SetIsRefresh(false)
    }
  }

  const GoToCategory = () => {
    CategoryClere();
    // navigation.push('MyCategory');
    navigation.goBack()
  }
  const CategoryClere = () => {
    setMainCategory("")
    setMainCategoryError("");
    setSubCategory("");
    setisSubcategoryMaltiple(false);
    //setsubcategorylistnew('');
  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={{ paddingBottom: getBottomSpace() }}>
        <ScrollView>
          <View>
            <View style={styles.header}>
              <Ripple
                style={styles.backarrow}
                onPress={backButtonClick}>
                <AntDesign name="arrowleft" size={21} color="black" />
              </Ripple>
              <View>
                <Text style={styles.icontext}>Add new category</Text>
              </View>
              <View style={styles.searchicons}>
                <TouchableOpacity></TouchableOpacity>
              </View>
            </View>
            <View style={styles.SubContainer}>
              <View styles={styles.ColInput}>

                <View style={styles.rowtextinput}>
                  <TextInput
                    maxLength={30}
                    placeholder="Main Category"
                    style={styles.categorytextbox}
                    placeholderTextColor={Color.gray}
                    value={MainCategory}
                    onChangeText={(e) => { onChangeMaincategory(e) }}
                    onPress={MainCategoryError => setMainCategoryError("")}
                  />
                  <Text style={{ textAlign: "right", marginRight: 10, color: Color.red, fontSize: 11, fontFamily: 'Poppins-Medium' }}>{MainCategory.length}/30</Text>
                  {MainCategoryError.length > 0 &&
                    <Text style={{ color: 'red', marginLeft: 6, fontSize: 11, position: 'absolute', bottom: 2 }}>{MainCategoryError}</Text>}

                </View>
              </View>
              <View styles={styles.ColInput}>
                <View style={styles.row}>
                  <Text style={styles.labelInput}>Sub Category</Text>
                  <TouchableOpacity style={styles.addmancategory} onPress={(e) => { SubCategoryaddClick(e) }}>
                    <AntDesign name="pluscircle" size={21} color="green" />
                  </TouchableOpacity>
                </View>
                <View>
                  {createSubCategoryUI()}
                  {
                    isSubcategoryMaltiple === true ?
                      <Text style={{ color: 'red', marginLeft: 6 }}>{'Sub Category name dublicate'}</Text>
                      : <></>
                  }
                  {SubCategoryAddtimeError.length > 0 &&
                    <Text style={{ color: 'red', marginLeft: 6, fontSize: 11, position: 'absolute', bottom: 2 }}>{SubCategoryAddtimeError}</Text>}
                </View>

              </View>
            </View>
          </View>
          <View style={styles.btnrow}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={viewLoading}
                title={'Save'}
                color={Color.white}
                backgroundColor={Color.themeColor}
                onPress={(e) => { createCategoryvalid() }}
              />
            </View>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Cancel'}
                color={Color.themeColor}
                backgroundColor={Color.white}
                onPress={(e) => { GoToCategory() }}
              />
            </View>
          </View>
        </ScrollView>
        <Height height={50} />
      </KeyboardAwareScrollView>
      <MainTabScreen active='home' />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  erorcontainer: {
  },
  categorytextbox: {
    marginVertical: 5,
    backgroundColor: Color.white,
    borderRadius: 10,
    ...Shadow,
    paddingHorizontal: 10,
    fontSize: 14,
    lineHeight: 20,
    paddingVertical: Platform.OS === 'android' ? 10 : 15,
    fontFamily: 'Poppins-Medium',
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
  iconcontainer: {
    width: '15%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  inputwidth: {
    width: '85%',
  },
  Cancelbtntext: {
    color: Color.red,
  },
  btntext: {
    color: Color.white,
  },
  BtnCancel: {
    width: '30%',
    alignContent: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
    backgroundColor: Color.white,
    borderRadius: 6,
    paddingTop: 3,
    paddingBottom: 3,
    elevation: 3,
  },
  BtnSave: {
    width: '30%',
    alignContent: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
    backgroundColor: '#05A473',
    borderRadius: 6,
    paddingTop: 3,
    paddingBottom: 3,
    elevation: 3,
  },
  height: {
    marginBottom: 10,
  },
  flex: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
  Textbox1: {
    width: '80%',
    fontSize: SIZES.font14,
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  addmancategory: {
    backgroundColor: '#C0C0C0',
    alignItems: 'center',
    justifyContent: 'center',
    height: 35,
    width: 35,
    ...Shadow,
    borderRadius: 4,
    marginBottom: 20,
  },

  labelInput: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    lineHeight: 22,
    color: Color.themeblack,
  },
  SubContainer: {
    marginHorizontal: 15,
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
    ...Shadow,
  },
  icontext: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },
  searchicons: {
    marginHorizontal: 7,
  },
});

export default AddNewCategory;
