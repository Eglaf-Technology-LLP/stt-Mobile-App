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
import { Color, SIZES } from '../constants/Constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Popover, usePopover } from 'react-native-modal-popover';
import Ripple from 'react-native-material-ripple';
import { useNavigation } from '@react-navigation/native';
import config from '../../config';
import moment from "moment";
// components
import {
  LeftIconButton,
  TextButton,
  RoundIconButton,
} from '../components/Button';

// create a component
export const OnlineProductItem = props => {
  const navigation = useNavigation();
  const { item, onPressProduct } = props;

  //   const backButtonClick = () => {
  //         navigation.goBack()
  //     }

  return (
    <View style={styles.container}>
      <Pressable onPress={onPressProduct}>
        <View style={styles.dataripple}>
          <View style={styles.similarSubBox}>
            <View style={styles.imageView}>
              <Image
                source={item.image}
                resizeMode="cover"
                style={styles.similarmainimg}
              />
            </View>
            <Text style={styles.similarItemText}>{item.Title}</Text>
            <View style={styles.OldPriceTag}>
              <Text style={styles.OldPrice}>{item.OldPrice}</Text>
              <Text style={styles.similarItemPrice}>{item.Price}</Text>
            </View>
            <Text style={styles.similarItemDiscount}>{item.Discount} Off</Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
};
export const ProductItem = props => {
  const navigation = useNavigation();
  const { item, onPressProduct } = props;

  //   const backButtonClick = () => {
  //         navigation.goBack()
  //     }

  return (
    <View style={styles.container2}>
      <Pressable onPress={() => { onPressProduct(item.relatedproductID) }}>
        <View style={styles.dataripple2}>
          <View style={styles.similarSubBox2}>
            <View style={styles.imageView}>
              <Image
                // source={item.image}
                source={{ uri: config.contentUrl.concat("", item.relatedproductImage) }}
                resizeMode="cover"
                style={styles.similarmainimg}
              />
            </View>
            <Text style={styles.similarItemText}>{item.relatedproductName}</Text>
            <View style={styles.OldPriceTag}>
              <Text style={styles.OldPrice}>{item.relatedproductRegularPrice} {item.currencySymbol}</Text>
              <Text style={styles.similarItemPrice}>{item.relatedproductSellPrice} {item.currencySymbol}</Text>
            </View>
            {/* <Text style={styles.similarItemDiscount}>{item.Discount} Off</Text> */}
          </View>
        </View>
      </Pressable>
    </View>
  );
};
export const Qrcodeitem = props => {
  // const navigation = useNavigation();
  const { item, onPressQRcode, index } = props;

  return (
    <View style={styles.qrcodemaincontainer}>
      <View style={styles.qrcodecontainer}>
        <View style={styles.qrcodecodesrnumber}>
          <Text style={styles.qrtext}>{index + 1}</Text>
        </View>
        <View style={styles.qrcodecodetext}>
          <Text style={styles.qrtext}>{item?.name}</Text>
        </View>
        <View style={styles.qrcodecodetype}>
          <Text style={styles.qrtext}>{item?.qrCodeType}</Text>
        </View>
        <View style={styles.qrcodecodetext}>
          <Text style={styles.qrtext}>{moment(item?.createdDate).format('DD-MM-YYYY')}</Text>
        </View>
        {
          (item?.codeString !== null && item?.codeString !== "" && item.codeString !== undefined) ?
            <Pressable onPress={(e) => { onPressQRcode(item) }} style={styles.qrcodeimgcontainer}>
              <Image
                // source={item.Qrcode}
                //source={require('../../assets/Images/QRcode.png')}
                source={require('./../assets/Images/QRcode.png')}
                resizeMode="cover"
                style={styles.qrcodeimg}
              />
            </Pressable>
            : <Pressable style={styles.qrcodeimgcontainer}>
              <Image
                source={require('./../assets/Images/QRcode.png')}
                resizeMode="cover"
                style={styles.qrcodeimg}
              />

            </Pressable>
        }

      </View>
    </View >
  );
};
export const MyWalletitem = props => {
  const navigation = useNavigation();
  const { item, onarrowiconPress, onpressdelete, onPresswalletitem } = props;
  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  return (
    item?.articleProductList.length > 0 ?
      // <Pressable
      //   style={({ pressed }) => [
      //     {
      //       backgroundColor: pressed
      //         ? 'rgba(0, 0, 0,0.2)'
      //         : 'white'
      //     },
      //     styles.qrcodemaincontainer
      //   ]} onPress={onPresswalletitem}>
        <View style={styles.row}>
          <View style={styles.row1}>
            <View style={[styles.Wbg2, { backgroundColor: item.backgroundColor ? item.backgroundColor : '#89CA00' }]}>
              <Text style={styles.Wtext}>{(item.name.charAt(0))}</Text>
            </View>
            <View style={styles.Width5}>
              <Text style={styles.title}>{item?.name}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {/* <Text style={styles.subtitle}>{item?.name}</Text> */}
                <Badge size={18} style={{ backgroundColor: Color.gray }}>
                  {item?.articleProductList.length}
                </Badge>
              </View>
            </View>

            <View style={styles.view}>
              <ScrollView
                horizontal={true}
                contentContainerStyle={{ alignItems: 'center' }}
                showsHorizontalScrollIndicator={false}>
                {item.articleProductList !== null && item.articleProductList !== undefined && item.articleProductList !== "" ?
                  item?.articleProductList.map((Itemobg, key) => (
                    <View style={[(key === 0 ? styles.whiteborder1 : styles.whiteborder)]}>
                      <Image style={styles.image1}
                        // source={item.img1}
                        source={{ uri: config.contentUrl.concat("", Itemobg.articlePics) }} />
                    </View>
                  )) : <></>}
                {/* <View style={styles.whiteborder}>
                <Image style={styles.image} source={item.img2} />
              </View>
              <View style={styles.whiteborder}>
                <Image style={styles.image} source={item.img3} />
              </View>
              <View style={styles.whiteborder}>
                <Image style={styles.image} source={item.img4} />
              </View>
              <View style={styles.whiteborder}>
                <Image style={styles.image} source={item.img5} />
              </View> */}
              </ScrollView>

            </View>



            {/* <View style={styles.Width1}>
            <Ripple
              style={styles.backarrow}
              onPress={onarrowiconPress}>
              <AntDesign name="arrowright" size={18} color="black" />
            </Ripple>
          </View> */}
            < Ripple
              style={styles.Width2}
              ref={touchableRef}
              onPress={openPopover} >
              <Entypo name="dots-three-vertical" size={20} color="black" />
            </Ripple>
            <View>
              <Popover
                contentStyle={styles.content}
                arrowStyle={styles.arrow}
                placement="bottom"
                backgroundStyle={styles.background}
                visible={popoverVisible}
                onClose={closePopover}
                fromRect={popoverAnchorRect}
                supportedOrientations={['portrait', 'landscape']}>
                <View style={styles.flex5}>

                  <TouchableOpacity style={styles.iconcontainer}
                    onPress={() => {
                      closePopover();
                      onarrowiconPress(item);
                    }}>
                    <Entypo name="forward" size={18} color={Color.themeblue} />

                    <Text style={styles.text}>Explore</Text>

                  </TouchableOpacity>
                  <Divider />
                  <TouchableOpacity style={styles.iconcontainer}
                    onPress={() => {
                      closePopover();
                      onpressdelete(item);
                    }}
                  >
                    <FontAwesome name="trash" size={18} color={Color.red} />

                    <Text style={styles.text}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </Popover>
            </View>
          </View>
        </View>
      // </Pressable >
      : <></>
  );
};


export const Subcategory = props => {
  const [hidePass, setHidePass] = useState(true);
  const { item, SubCategoryOnPress, SubCategoryOnPress1 } = props;
  console.log("item35=>",item)
  let lucky = item?.ProductList.filter(data => data?.subCategoryID == item?._id);
  return (
    <Ripple
      style={[styles.complainbtn1, { backgroundColor: item.backgroundColor ? item.backgroundColor : 'lightblue' }, { opacity: hidePass ? item.activeopacity ? item.activeopacity : 1 : item.opacity ? item.opacity : 0.5 }]}
      onPress={() => hidePass ? (setHidePass(!hidePass), SubCategoryOnPress(item?._id)) : (setHidePass(!hidePass), SubCategoryOnPress1())}>
      <Text style={[styles.complaintext, { color: hidePass ? item.textstyle : item.activetext }]}>{item.name}</Text>
      <Badge style={styles.bgwhite}>{lucky.length}</Badge>
    </Ripple>
  );
};
// define your styles
const styles = StyleSheet.create({
  bgwhite: {
    backgroundColor: 'white',
    marginLeft: 5,
  },
  complaintext: {
    color: '#fff',
    fontSize: SIZES.font14,
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
  },
  complainbtn1: {
    paddingVertical: 9,
    paddingHorizontal: 5,
    marginRight: 5,
    marginLeft: 2,
    borderRadius: 8,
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
    elevation: 2,
    marginBottom: 5,
  },
  qrtext: {
    fontSize: 14,
    color: Color.themeblack,
    fontFamily: 'Poppins-Medium',
    lineHeight: 20,
  },
  text: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: Color.themeblack,
    lineHeight: 15,
    marginLeft: 5,
  },

  iconcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  content: {
    paddingHorizontal: 5,
    paddingVertical: 8,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 100,
  },

  backarrow: {
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    marginLeft: 10,
    borderRadius: 8,
    marginRight: 5,
    height: 38,
    width: 38,
  },
  margin: {
    margin: 3,
  },
  whiteborder: {
    height: 50,
    width: 50,
    borderRadius: 50,
    marginLeft: -16,
    backgroundColor: Color.gray,
    borderWidth: 3,
    borderColor: 'white',
  },
  whiteborder1: {
    height: 50,
    width: 50,
    borderRadius: 50,
    // marginLeft: -16,
    backgroundColor: Color.gray,
    borderWidth: 3,
    borderColor: 'white',
  },
  image: {
    height: 44,
    width: 44,
    borderRadius: 50,
  },
  image1: {
    height: 44,
    width: 44,
    borderRadius: 50,
  },
  dealImage: {
    height: 50,
    width: 50,
    borderRadius: 100,
  },
  title: {
    fontSize: SIZES.font,
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
  },
  subtitle: {
    fontSize: SIZES.font12,
    color: 'black',
    marginRight: 5,
    lineHeight: 12,
  },
  Wtext: {
    fontSize: 18,
    color: 'white',
  },
  Wbg2: {
    height: 37,
    width: 37,
    // backgroundColor: '#89CA00',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  menu1: {
    width: 190,
  },
  Width2: {
    width: '12%',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    // paddingLeft: 9,
    borderRadius: 50,
  },

  Width5: {
    width: '37%',
  },
  view: {
    width: '40%',
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    overflow: 'hidden',
  },
  row2: {
    flexDirection: 'row',

    justifyContent: 'space-between',
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    padding: 10,
    paddingHorizontal:15,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: Color.gray,
    borderBottomWidth: 0.5,
    justifyContent: 'space-between',
  },
  qrcodecodetype: {
    width: '20%',
  },
  qrcodecodesrnumber: {
    width: '5%',
  },
  qrcodeimg: {
    height: 50,
    width: 50,
  },
  qrcodeimgcontainer: {
    width: '15%',
  },
  qrcodemaincontainer: {
    marginHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 100,
  },
  qrcodecodetext: {
    color: Color.black,
    width: '25%',
  },
  qrcodecontainer: {
    backgroundColor: Color.white,
    paddingHorizontal: 10,
    paddingVertical: 5,
    height: 60,
    borderRadius: 4,
    shadowColor: Color.blackO,
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 1 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 10 : 4,
    elevation: Platform.OS === 'android' ? 5 : 0,
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 4,
  },
  dataripple2: {
    backgroundColor: 'white',
    marginVertical: 10,
    marginRight: 8,
    borderRadius: 10,
    paddingTop: 10,
    paddingBottom: 5,
    width: 140,

    alignItems: 'flex-start',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },

  container: {
    marginBottom: 15,
    width: '45.5%',
    marginRight: 10,
    marginLeft: 5,
  },
  dataripple: {
    backgroundColor: 'white',
    borderRadius: 10,
    paddingTop: 10,
    paddingBottom: 5,
    elevation: 4,
  },
  similarSubBox2: {
    marginHorizontal: 0,
    marginVertical: 10,
  },
  similarSubBox: {
    marginHorizontal: 0,
    borderRadius: 10,
  },
  similarmainimg: {
    width: 100,
    marginHorizontal: 13,
    borderRadius: 5,
    height: 120,
    marginBottom: 5,
    resizeMode: 'contain'
  },
  similarItemText: {
    marginHorizontal: 10,
    marginBottom: 0,
    justifyContent: 'center',
    fontWeight: '600',
    color: Color.black,
    fontSize: 15,
  },
  OldPrice: {
    marginLeft: 10,
    fontFamily: 'Poppins-SemiBold',
    marginRight: 0,
    color: Color.lightGray,
    textDecorationLine: 'line-through',
    fontSize: 15,
  },
  OldPriceTag: {
    flexDirection: 'row',
  },
  similarItemPrice: {
    marginHorizontal: 10,
    color: Color.lightGray,
    fontSize: 15,
  },
  similarItemDiscount: {
    marginHorizontal: 12,
    paddingVertical: 0,
  },
});
