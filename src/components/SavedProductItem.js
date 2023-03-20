//import liraries
import React, { Component, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Divider, Badge } from 'react-native-paper';
import moment from 'moment';
import { Color, Shadow, SIZES } from '../constants/Constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Popover, usePopover } from 'react-native-modal-popover';
import Ripple from 'react-native-material-ripple';
import { useNavigation } from '@react-navigation/native';
import config from '../../config';
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../components/Button';
import { Item } from 'react-native-paper/lib/typescript/components/List/List';

// create a component

export const SavedProductItem = props => {
  const { item, onDeleteClick, onEditClick, onAlarmClick, onProductClick, OnHeartClick } = props;
  console.log('articaleProductlist', item)
  const [HeartActive, setHeartActive] = useState(true);
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  // const OnHeartClick = () => {
  //   if (HeartActive === true) {
  //     setHeartActive(false);
  //   } else {
  //     setHeartActive(true);
  //   }
  // };

  return (
    <Pressable style={styles.dataripple} onPress={() => { onProductClick(item?.articleProductID,item?.qrCodeContent,item?.oldScanURL) }}>
      <View style={styles.similarSubBox}>
        {item.imagePath !== null && item.imagePath !== undefined && item.imagePath !== "" ?
          <Image
            // source={item.image}
            source={{ uri: config.contentUrl.concat("", item.imagePath) }}
            resizeMode="contain"
            style={styles.similarmainimg}
          />
          : <Image
            source={require("../assets/Images/noproduct.jpg")}
            resizeMode="contain"
            style={styles.similarmainimg}
          />}
        <Text numberOfLines={2} style={styles.similarItemText}>
          {item?.name}
        </Text>
        <Text numberOfLines={1} style={styles.subcategorytext}>
          {item?.categoryName}/{item?.subCategoryName}
        </Text>
        <View style={styles.remarkbox}>
          {/* <Text style={styles.remarkTitle}>Remark Text</Text> */}
          <Text numberOfLines={3} style={styles.remarksubtitle}>{item.remarks}</Text>
        </View>
        <View style={styles.alarmicon}>
          <TouchableOpacity
            ref={touchableRef}
            onPress={openPopover}>
            <Entypo name="dots-three-vertical" size={20} color={Color.black} />
          </TouchableOpacity>
        </View>
        <Popover
          contentStyle={styles.content}
          arrowStyle={styles.arrow}
          placement="bottom"
          backgroundStyle={styles.background}
          visible={popoverVisible}
          onClose={closePopover}
          fromRect={popoverAnchorRect}
          supportedOrientations={['portrait', 'landscape']}>
             <View>
            <TouchableOpacity onPress={() => { onEditClick(item?.articleProductID, item?.qrCodeContent, item?.oldScanURL); closePopover(); }} style={styles.edit}>
              <MaterialIcons name="edit" size={19} color={Color.themeblue} />
              <Text style={styles.textfontsize}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View >
            <TouchableOpacity onPress={() => { onDeleteClick(item); closePopover(); }} style={styles.delete}>
              <FontAwesome name="trash" size={19} color={Color.red} />
              <Text style={styles.textfontsize}>Delete</Text>
            </TouchableOpacity>
          </View>
          {/* <View>
            <TouchableOpacity
              onPress={() => { onAlarmClick(item?._id); closePopover(); }}
              style={styles.alarm}>
              <Ionicons name="alarm" size={19} color={Color.themeColor} />
              <Text style={styles.textfontsize}>Alarm</Text>
            </TouchableOpacity>
          </View> */}
          {item?.isAlarmSet===true ?
          <View>
            <TouchableOpacity
              onPress={() => { onAlarmClick(item?.articleProductID,{"name":item.categoryName ,"_id":item.categoryID},{"name":item.subCategoryName ,"_id":item.subCategoryID}); closePopover(); }}
              style={styles.alarm}>
              <Ionicons name="alarm" size={19} color={Color.themeColor} />
              <Text style={styles.textfontsize}>Alarm</Text>
            </TouchableOpacity>
          </View>
          :<View>
          <TouchableOpacity
            onPress={() => { onAlarmClick(item?.articleProductID,{"name":item.categoryName ,"_id":item.categoryID},{"name":item.subCategoryName ,"_id":item.subCategoryID}); closePopover(); }}
            style={styles.alarm}>
            <Ionicons name="alarm" size={19} color={"gray"} />
            <Text style={styles.textfontsize}>Alarm</Text>
          </TouchableOpacity>
        </View>}
        </Popover>
        {/* <View style={styles.hearticon}>
          {item.isMyWishList === false ? (
            <TouchableOpacity onPress={() => { OnHeartClick(item) }}>
              <AntDesign name="hearto" size={20} color={Color.pink} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => { OnHeartClick(item) }}>
              <AntDesign name="heart" size={20} color={Color.pink} />
            </TouchableOpacity>
          )}
        </View> */}
      </View>
    </Pressable>
  );
};
export const MyStuffItem = props => {
  const { item, onDeleteClick, onimage1Press, onproEditClick, onqrEditClick, onimagePress, onAlarmClick, OnHeartClickMyStuffItem } = props;
  const [HeartActive, setHeartActive] = useState(true);
  console.log("IyemsArticalePics=>", item)
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  let FullPath = `${config.contentUrl + item.articlePics}`;
  return (
    <View style={styles.dataripple}>
      <View style={styles.similarSubBox}>
        {/* <Image
          source={item.image}
          resizeMode="contain"
          style={styles.similarmainimg}
        /> */}
        {(item.articlePics !== null && item.articlePics !== "" && item.articlePics !== undefined) ? (
          <Ripple onPress={() => { onimagePress(item._id) }}>
            <View>
              <Image
                source={{ uri: FullPath }}
                resizeMode="contain"
                style={styles.similarmainimg}
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = '../assets/Images/noproduct.jpg'
                }}
              />
            </View>
          </Ripple>
        ) : (

          <Ripple onPress={() => { onimagePress(item._id) }}>
            <View>
              <Image
                source={require("../assets/Images/noproduct.jpg")}
                resizeMode="contain"
                style={styles.similarmainimg}
              />
            </View>
          </Ripple>
          // <Ripple onPress={onimage1Press}>
          //   <View>
          //     <Image
          //       source={require("../assets/Images/noproduct.jpg")}
          //       resizeMode="contain"
          //       style={styles.similarmainimg}
          //     />
          //   </View>
          // </Ripple>
        )}
        <Text numberOfLines={2} style={styles.similarItemText}>
          {item.articleName}
        </Text>
        <Text numberOfLines={1} style={styles.subcategorytext}>
          {/* {item.category}/{item.subcategory} : {item.prodcolor} */}
          {item.categorydetail.name}/{item.subCategoryDetail.name}
        </Text>
        <View style={styles.remarkbox}>
          {/* <Text style={styles.remarkTitle}>Remark Text</Text> */}
          <Text numberOfLines={3} ellipsizeMode='tail' style={styles.remarksubtitle}>{item.remarks}</Text>
        </View>
        <View style={styles.alarmicon}>
          <TouchableOpacity
            ref={touchableRef}
            onPress={openPopover}>
            <Entypo name="dots-three-vertical" size={20} color={Color.black} />
          </TouchableOpacity>
        </View>
        <Popover
          contentStyle={styles.content}
          arrowStyle={styles.arrow}
          placement="bottom"
          backgroundStyle={styles.background}
          visible={popoverVisible}
          onClose={closePopover}
          fromRect={popoverAnchorRect}
          supportedOrientations={['portrait', 'landscape']}>
          <View>
            <TouchableOpacity onPress={() => { onproEditClick(item._id,item?.qrCodeContent,item?.oldScanURL); closePopover(); }} style={styles.edit}>
              <MaterialIcons name="edit" size={18} color={Color.themeblue} />
              <Text style={styles.textfontsize}>Edit</Text>
            </TouchableOpacity>
          </View>

          {/* {item.image ? (
            <View>
              <TouchableOpacity onPress={() => { onproEditClick(item._id); closePopover(); }} style={styles.edit}>
                <MaterialIcons name="edit" size={18} color={Color.themeblue} />
                <Text style={styles.textfontsize}>Edit</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <TouchableOpacity onPress={() => { onqrEditClick(item._id); closePopover(); }} style={styles.edit}>
                <MaterialIcons name="edit" size={18} color={Color.themeblue} />
                <Text style={styles.textfontsize}>Edit</Text>
              </TouchableOpacity>
            </View>
          )} */}
          <View >
            <TouchableOpacity onPress={() => { onDeleteClick(item); closePopover(); }} style={styles.delete}>
              <FontAwesome name="trash" size={19} color={Color.red} />
              <Text style={styles.textfontsize}>Delete</Text>
            </TouchableOpacity>
          </View>
          {item?.isAlarmSet === true ?
            <View>
              <TouchableOpacity
                onPress={() => { onAlarmClick(item?._id, item.categorydetail, item.subCategoryDetail); closePopover(); }}
                style={styles.alarm}>
                <Ionicons name="alarm" size={19} color={Color.themeColor} />
                <Text style={styles.textfontsize}>Alarm</Text>
              </TouchableOpacity>
            </View>
            : <View>
              <TouchableOpacity
                onPress={() => { onAlarmClick(item?._id, item.categorydetail, item.subCategoryDetail); closePopover(); }}
                style={styles.alarm}>
                <Ionicons name="alarm" size={19} color={"gray"} />
                <Text style={styles.textfontsize}>Alarm</Text>
              </TouchableOpacity>
            </View>}
        </Popover>
        {/* <View style={styles.hearticon}>
          {item.isMyWishList === false ? (
            <TouchableOpacity onPress={(e) => { OnHeartClickMyStuffItem(item) }}>
              <AntDesign name="hearto" size={20} color={Color.pink} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={(e) => { OnHeartClickMyStuffItem(item) }}>
              <AntDesign name="heart" size={20} color={Color.pink} />
            </TouchableOpacity>
          )}
        </View> */}


      </View>
    </View>
  );
};

export const MyReminderItem = props => {
  const { item, onPressEdit, onPressRemove, onAlarmClick,onPressImage } = props;
  console.log('PraveenReminderItem', item)

  return (
    <View style={{}}>
      <View style={styles.bgwhite}>
        <Pressable style={{ width: "22%" }} onPress={()=>{onPressImage(item?.articleProductDetail?._id)}}>
          {item?.articleProductDetail.articlePics !== null && item?.articleProductDetail.articlePics !== undefined && item?.articleProductDetail.articlePics !== "" ?
            <Image
              // source={require('../assets/Images/Product/prod-1.png')}
              source={{ uri: config.contentUrl.concat("", item?.articleProductDetail.articlePics) }}
              style={styles.dealImage}
            />
            : <Image
              source={require("../assets/Images/noproduct.jpg")}
              // resizeMode="contain"
              style={styles.dealImage}
            />}
        </Pressable>
        <View style={{ width: "75%", marginLeft: 20 }}>
          <Text style={styles.subtitle1}>{item?.articleProductDetail?.articleName}</Text>
          <Text style={styles.subtitletext}>{item?.articleProductDetail.categorydetail.name}/{item?.articleProductDetail.subCategoryDetail.name}</Text>
          <View style={styles.titlebg}>
            <Text style={[styles.subtitle1,{color:Color.white}]}>{item?.name}</Text>
          </View>
          <Text style={styles.subtitle1}>Date :
            <Text style={styles.subtitletext}> {moment(item.alarmDate).format('DD-MM-YYYY')}</Text>
          </Text>
          <Text style={styles.subtitle1}>Time :
            <Text style={styles.subtitletext}>{moment(item?.alarmTime).format('hh:mm A')}</Text>
          </Text>
          {/* <Text style={styles.subtitle1}> */}

          {/* </Text> */}
          <View style={styles.flexrow}>
            <TouchableOpacity style={styles.editbtn} onPress={() => { onPressEdit(item?._id) }}>
              <MaterialIcons name="edit" size={18} color={Color.white} />
              <Text style={styles.edittext}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.removebtn} onPress={() => { onPressRemove(item) }}>
              <FontAwesome name="trash" size={19} color={Color.red} />
              <Text style={styles.removetext}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};
// define your styles
const styles = StyleSheet.create({
  titlebg: {
    backgroundColor: Color.green,
    padding:5,
    alignSelf:'flex-start',
    borderRadius:2, 
    marginVertical:2,
  },
  textfontsize: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 18,
    marginLeft: 6,
  },
  alarm: {
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 5,
  },
  edit: {
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'flex-start',

  },
  delete: {
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 5,
    marginTop: 5,

  },
  arrow: {
    borderTopColor: 'white',
  },
  background: {
    backgroundColor: 'rgba(0, 0, 0, 0.41)',
  },
  content: {
    padding: 10,
    paddingVertical: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 90,
  },
  removetext: {
    color: Color.red,
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 4,
  },
  editbtn: {
    backgroundColor: Color.themeblue,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow,
    height: 30,
    paddingHorizontal: 8,
    marginHorizontal: 5,
    borderRadius: 6,
  },
  removebtn: {
    backgroundColor: Color.white,
    flexDirection: "row",
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow,
    height: 30,
    paddingHorizontal: 8,
    marginHorizontal: 5,
    borderRadius: 6,
  },
  flexrow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  subtitletext: {
    flex: 1,
    fontSize: SIZES.font14,
    fontFamily: 'Poppins-Regular',
    color: '#898686',
    flexWrap: 'wrap'
  },
  subtitle1: {

    fontSize: SIZES.font14,
    fontFamily: 'Poppins-SemiBold',
    color: Color.themeblack,
    lineHeight: 20,

  },
  title: {
    fontSize: SIZES.font14,
    fontFamily: 'Poppins-Bold',
    color: Color.themeblack,
    lineHeight: 17,
  },
  edittext: {
    color: Color.white,
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
    lineHeight: 18,
    marginLeft: 4,
  },
  dealImage: {
    height: 90,
    width: 80,
  },
  bgwhite: {
    backgroundColor: Color.white,
    flexDirection: 'row',

    marginBottom: 9,
    borderRadius: 10,
    padding: 10,
    shadowColor: 'black',

    marginHorizontal: 2,
    ...Shadow,
  },
  // component
  remarksubtitle: {
    color: 'gray',
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    marginBottom: 0,
    marginTop: 4,
    numberOfLines: 2
  },
  remarkbox: {
    backgroundColor: 'white',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#cacaca',
    height: 70,
    width: 160,
    marginBottom: 6,
    marginTop: 5,
  },
  alarmicon: {
    backgroundColor: 'white',
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    height: 35,
    width: 35,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    position: 'absolute',
    top: 0,
    right: 5,
    zIndex: 1000,
    alignItems: 'center',
  },
  hearticon: {
    backgroundColor: 'white',
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    ...Shadow,
    height: 35,
    width: 35,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    position: 'absolute',
    top: 0,
    left: 5,
    alignItems: 'center',
  },
  subcategorytext: {
    color: Color.black,
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    // fontSize:SIZES.base,
    marginBottom: 0,
  },
  remarkTitle: {
    color: Color.black,
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    marginBottom: 0,
  },
  similarItemText: {
    color: Color.black,
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    lineHeight: 18,
    marginBottom: 0,
    marginTop: 4,
    paddingVertical: 5,
  },
  similarmainimg: {
    width: 140,
    marginHorizontal: 13,
    // borderRadius: 5,
    height: 140,
    marginBottom: 5,
  },
  dataripple: {
    backgroundColor: 'white',
    width: '48%',
    marginBottom: 10,
    borderRadius: 8,
    paddingTop: 10,
    paddingBottom: 5,
    paddingHorizontal: 5,
    marginHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
    // elevation: 1,
    borderColor: '#CACACA',
    borderWidth: 0.5,
    height: 320

  },
  similarSubBox: {
    marginHorizontal: 0,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  SimilarData2: {},
});
