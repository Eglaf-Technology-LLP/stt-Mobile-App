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
  Pressable,
  Dimensions,
  Button,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { MyReminderItem } from '../../components/SavedProductItem';
import Fabbutton from '../../components/Fabbutton';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../../components/Button';
import { Checkbox } from '../../components/Checkbox';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
// import {Checkbox} from 'react-native-paper';
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, SIZES } from '../../constants/Constants';
const DEVICE_WIDTH = Dimensions.get(`window`).width;

const MyReminders = ({ navigation }) => {
  const backButtonClick = () => {
    navigation.goBack()
  }
  // CheckBox
  const [toggleCheckBox, setToggleCheckBox] = useState(false);
  // end CheckBox

  // BottomSheet
  const [visible, setVisible] = useState(false);
  function toggle() {
    setVisible(visible => !visible);
  }

  const [selectedCategoryList, setselectedCategoryList] = useState([]);
  const [SelectedAllCategory, setSelectedAllCategory] = useState(false);
  const [CategoryList, setCategoryList] = useState([]);
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  const onSelectClick = (itemselected) => {

    const filterListCopy = [...filterList]

    filterListCopy.forEach((item, index) => {

      if (item.id == itemselected.id) {

        if (item.isSelect) {
          item.isSelect = false
        }
        else {
          item.isSelect = true
        }

      }

    }

    );
    SetfilterList(filterListCopy)



  }


  //   search
  const searchHeaderRef = React.useRef(null);

  //   List
  const [ProductData, setProductData] = useState([
    {
      id: '1',
      name: 'TV',
      date: '25-Jan-2020',
      maincategory: 'Wife',
      subcategory: 'T-Shirt',
    },
    {
      id: '2',
      name: 'Scarf',
      date: '25-Jan-2020',
      maincategory: 'Wife',
      subcategory: 'T-Shirt',
    },
    {
      id: '3',
      name: 'Cap',
      maincategory: 'Wife',
      subcategory: 'T-Shirt',
    },
    {
      id: '4',
      name: 'TV',
      date: '25-Jan-2020',
      maincategory: 'Wife',
      subcategory: 'T-Shirt',
    },
    {
      id: '5',
      name: 'TV',
      date: '25-Jan-2020',
      maincategory: 'Wife',
      subcategory: 'T-Shirt',
    },
  ]);
  const [filterList, SetfilterList] = useState([

    {
      id: 1,
      name: 'Wife',
      isSelect: false,

    },
    {
      id: 2,
      name: 'Mama',
      isSelect: false,
    },
    {
      id: 3,
      name: 'My self',
      isSelect: false,
    },
    {
      id: 4,
      name: 'House',
      isSelect: false,
    },
  ])


  const CategorycheckBoxupdate = (item) => {


    let CategoryIds = [...selectedCategoryList];
    let AllCategorylist = [...filterList];
    AllCategorylist.map((items) => {
      if (items.id === item.id) {
        if (items.isSelect === true) {
          CategoryIds.pop(items._id);
          items.isSelect = false;
        } else {
          CategoryIds.push(items.id);
          items.isSelect = true;
        }
      }
    });
    setselectedCategoryList(CategoryIds);
    setCategoryList(AllCategorylist);
    if (AllCategorylist.length === CategoryIds.length) {
      setSelectedAllCategory(true);
    } else {
      setSelectedAllCategory(false);
    }
  }

  const setAllcategory = () => {

    let EmptyArray = [];
    let CategoryIds = [...selectedCategoryList];
    if (SelectedAllCategory === false) {
      setSelectedAllCategory(true);
      let AllCategorylist = [...CategoryList];
      AllCategorylist.map((items) => {
        CategoryIds.push(items.id);
        items.isSelect = true;
      });
      setselectedCategoryList(CategoryIds);
      setCategoryList(AllCategorylist);
    } else {
      setselectedCategoryList(EmptyArray);
      setSelectedAllCategory(false);
      let AllCategorylist = [...CategoryList]
      AllCategorylist.map((items) => {
        items.isSelect = false;
      });
      setCategoryList(AllCategorylist);
    }

  }
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <SearchHeader
        ref={searchHeaderRef}
        placeholder="Search..."
        placeholderColor="gray"
        pinnedSuggestions={[
          `react-native-search-header`,
          `react-native`,
          `javascript`,
        ]}
        onClear={() => {
          console.log(`Clearing input!`);
        }}
        onGetAutocompletions={async text => {
          if (text) {
            const response = await fetch(
              `http://suggestqueries.google.com/complete/search?client=firefox&q=${text}`,
              {
                method: `get`,
              },
            );
            const data = await response.json();
            return data[1];
          } else {
            return [];
          }
        }}
      />
      <ScrollView>
        <View>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View style={styles.icontext}>
              <Text style={styles.headertext}>My Reminders</Text>
            </View>
            <TouchableOpacity onPress={() => searchHeaderRef.current.show()}>
              <AntDesign name="search1" size={22} color={Color.black} />
            </TouchableOpacity>
          </View>
          <View style={styles.row5}>
            <View>
              <TouchableOpacity
                style={styles.alarmbtn}
                onPress={() => {
                  navigation.navigate('AddMyReminders', {});
                }}>
                <Ionicons name="alarm" size={18} color="white" />
                <Text style={styles.alarmtext}>Add</Text>
              </TouchableOpacity>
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
                <TouchableOpacity style={styles.alignItems}>
                  <MaterialCommunityIcons
                    name="sort"
                    size={20}
                    color={Color.themeblue}
                  />
                  <Text style={styles.filter1}>By Date</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.alignItems} onPress={() => { toggle(); closePopover(); }}>
                  <AntDesign name={'copy1'} size={20} color={Color.themeblack} />
                  <Text style={styles.filter1}>Category</Text>
                </TouchableOpacity>
              </Popover>
            </View>
            <BottomSheet
              visible={visible}
              onBackButtonPress={toggle}
              onBackdropPress={toggle}>
              <View style={styles.maincard}>
                <View style={styles.bottomsheet}>
                  <Text style={styles.complaintitletext}>Select Category</Text>

                  <Pressable style={styles.ButtonContainer}
                    onPress={() => setAllcategory()}
                  >
                    <View style={styles.checkboxcontainer}>
                      {<MaterialCommunityIcons style={{ paddingRight: 10 }} name={SelectedAllCategory ? "checkbox-marked" : 'checkbox-blank-outline'} color={SelectedAllCategory ? Color.themeColor : Color.black} size={23} />}
                      <Text style={[styles.buttonText, { color: Color.black }]}>Select All</Text>
                    </View>

                  </Pressable>
                </View>

                <View style={styles.card}>
                  <View style={styles.cardcontainer}>
                    <View style={styles.FlatListContainer}>

                      <FlatList
                        horizontal={false}
                        showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}
                        numColumns={2}
                        data={filterList}
                        renderItem={({ item }, index) =>
                          <Checkbox
                            item={item}
                            ismultiple
                            onSelectClick={() => CategorycheckBoxupdate(item)} />}
                        keyExtractor={({ item }, index) => index.toString()} />

                    </View>
                  </View>
                </View>
                <View style={styles.btnrow}>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      title={'Apply'}
                      color={Color.white}
                      backgroundColor={Color.themeColor}
                    />
                  </View>
                  <View style={styles.buttonContainer3}>
                    <LeftIconButton
                      title={'Discard'}
                      color={Color.white}
                      backgroundColor={Color.red}
                      onPress={toggle}
                    />
                  </View>
                </View>
              </View>
            </BottomSheet>
          </View>
          <View style={styles.SimilarData}>
            <FlatList
              keyboardDismissMode={'on-drag'}
              data={ProductData}
              renderItem={({ item }) => (
                <MyReminderItem
                  item={item}
                  onarrowiconPress={() => {
                    navigation.navigate('MainCategory', {});
                  }}
                  onPressEdit={() => {
                    navigation.navigate('EditReminders', {});
                  }}
                />
              )}
              keyExtractor={({ item }, index) => index.toString()}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  checkboxcontainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    marginVertical: 10,
  },


  ButtonContainer: {
    width: '100%',

  },
  buttonText: {
    fontWeight: '600',
    flex: 1,
    fontSize: 16,
  },
  alignItems: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  labelInput: {
    color: Color.black,
    fontSize: SIZES.font15,
    fontFamily: 'Poppins-Regular',
    marginTop: 5,
    marginBottom: 0,
    marginHorizontal: 10,
    alignContent: 'center',
  },
  // checkboxcontainer: {
  //   width: '90%',
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   marginHorizontal: 17,
  //   marginVertical: 5,
  // },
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
    marginBottom: 10,
    paddingHorizontal: 15,
  },
  alarmtext: {
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: Color.white,
    lineHeight: 20,
    marginLeft: 5,
  },
  alarmbtn: {
    backgroundColor: Color.themeColor,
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
  complaintitletext: {
    fontFamily: 'Poppins-Medium',
    lineHeight: 25,
    color: '#000',
    fontSize: SIZES.font18,
    marginLeft: 15,
    width: '50%',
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
    paddingRight: 14,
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
    paddingLeft: 14,
  },
  filter1: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 22,
    marginVertical: 5,
    marginLeft: 5,
  },
  content: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 120,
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
    paddingHorizontal: 15,
  },
});

export default MyReminders;
