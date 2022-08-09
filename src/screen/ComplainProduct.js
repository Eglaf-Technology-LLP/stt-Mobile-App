
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Color, SIZES } from '../constants/Constants';
import { ScrollView } from 'react-native-gesture-handler';
import Ripple from 'react-native-material-ripple';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { LeftIconButton } from '../components/Button';
import config from '../../config';
const ComplainProduct = ({ route, navigation }) => {
  console.log("ComplainProduct", route?.params)
  const { ProductDetails } = route?.params
  const backButtonClick = () => {
    navigation.goBack()
  }
  const Complaintheproduct = () => {
    navigation.navigate('ComplainProduct');
  };
  return (
    <View style={styles.mainWrapper}>
      <ScrollView>
        <View style={styles.dealsListWrapper}>

          <View style={styles.header}>
            <Ripple
              onPress={backButtonClick}
              style={styles.backarrow}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View>
              <View style={styles.icontext}>
                <Text style={styles.text}>Right about the product</Text>
              </View>
            </View>
            <View style={styles.searchicons}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View>
            <View style={styles.productbg}>
              <Text style={styles.producttext}>{ProductDetails?.articleName}</Text>
              <View style={styles.imgcontainer}>
                {/* <Image
                  source={require('../assets/Images/Product/prod-1.png')}
                  style={styles.dealImage}
                /> */}
                {
                  ProductDetails != null ?
                    <Image
                      source={{ uri: config.contentUrl.concat("", ProductDetails?.articleImage[0].filePath) }}
                      style={styles.dealImage}
                    />
                    : <></>
                }
              </View>
            </View>
          </View>
          <View>
            <View style={styles.textAreaContainer}>
              <TextInput
                multiline={true}
                numberOfLines={15}
                style={styles.textArea}
                underlineColorAndroid="transparent"
                placeholder="Type something"
                placeholderTextColor="grey"
              />
            </View>
          </View>
          <View style={styles.alignSpace2}>
            <View style={styles.buttonContainer}>
              <LeftIconButton
                showLoader={false}
                title={'Send '}
                color={Color.white}
                backgroundColor={Color.themeColor}
                onPress={Complaintheproduct}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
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
    elevation: 6,
    paddingLeft: 10,
    paddingRight: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  icontext: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 27,
  },
  imgcontainer: {
    width: '30%',
    alignItems: 'center',
  },
  buttonContainer: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    width: '30%',
  },
  alignSpace2: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 0,
  },
  sendcontainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  btn3Container: {
    marginBottom: 13,
    marginTop: 10,
    width: 100,
    alignContent: 'center',
    justifyContent: 'center',
    marginHorizontal: 15,
    backgroundColor: '#05A473',
    borderRadius: 4,
    paddingLeft: 12,
    paddingRight: 12,
    paddingTop: 5,
    paddingBottom: 5,
    elevation: 3,
  },

  textallow: {
    color: Color.white,
    fontSize: 17,
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
  },
  textAreaContainer: {
    // borderColor: "#BABABA",
    // borderWidth: 0.5,
    // padding: 5,
  },
  textArea: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginHorizontal: 17,
    paddingHorizontal: 10,
    fontSize: SIZES.h4,
    alignItems: 'flex-start',
    textAlignVertical: 'top',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  textinputcss: {
    marginHorizontal: 15,
  },
  producttext: {
    fontSize: 16,
    width: '65%',
    textAlign: 'left',
    color: Color.black,
  },
  dealImage: {
    height: 110,
    width: 80,
  },
  productbg: {
    marginTop: 10,
    marginBottom: 8,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginHorizontal: 19,
    borderRadius: 10,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  complaintext: {
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    color: 'black',
  },
  backbtncontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  bgqrbox: {
    backgroundColor: 'white',
    marginLeft: 15,
    marginRight: 40,

    marginVertical: 5,
    height: 39,
    width: 39,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  mainWrapper: {
    height: '100%',
    width: '100%',
    backgroundColor: '#F2F2F2',
  },
});
export default ComplainProduct;
