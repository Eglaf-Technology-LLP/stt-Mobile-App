/* eslint-disable react-native/no-inline-styles */
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  RefreshControl
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import {SIZES, Color, Shadow} from '../constants/Constants';
// icon
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ripple from 'react-native-material-ripple';
// components
import {LeftIconButton} from '../components/Button';

import {Provider} from 'react-native-paper';
import { useSelector } from 'react-redux';
import { getDataSequrity } from '../app/Api/Setting/api';
import RNFetchBlob from 'rn-fetch-blob';
import RenderHtml from 'react-native-render-html';
const DataSecurity = ({route, navigation}) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  console.log("kjxkjgxlcvb=>", auth0Tokeninfo)
  const [viewLoading, setViewLoading] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [DataSequrityDetail, setDataSequrityDetail] = useState('');

  const backButtonClick = () => {
 navigation.goBack()
  }
  useEffect(() => {
    let isMounted = true;
    GetSequrity();
    const unsubscribe = navigation.addListener('focus', () => {
      GetSequrity();
    });
    return () => {
      unsubscribe;
      isMounted = false;
    }
  }, []);
  const GetSequrity = () => {
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      getDataSequrity(user?.id, 'DataSecurity', auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("Aboutus=>",res?.data)
          setDataSequrityDetail(res?.data);
          SetIsRefresh(false)
          setViewLoading(false);
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setDataSequrityDetail('');
          console.log("Aboutus=>", err.data)
        })
    }

  }
  const onRefresh = React.useCallback(() => {
    GetSequrity();
  }, []);
  return (
    <Provider>
      <SafeAreaView style={MainStyle.safeAreaView}>
        <ScrollView
        refreshControl={
          <RefreshControl
            // enabled={true}
            refreshing={isRefresh}
            onRefresh={onRefresh}
          />
        }>
          <View style={styles.header}>
            <Ripple
              style={styles.backarrow}
              onPress={backButtonClick}>
              <AntDesign name="arrowleft" size={21} color="black" />
            </Ripple>
            <View>
              <Text style={styles.icontext}>Data Security</Text>
            </View>
            <View style={styles.searchicons}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View style={styles.contentView}>
            <View style={styles.TitleView}>
              <View>
                {/* <Text style={styles.MainHeading}>Be Safe. Be Vilgilant</Text>
                <Text style={styles.MainSubHeading}>
                  Please do not share your Wallet password, Credit/Debit card
                  pin, other confidential information with anyone even if he/she
                  claims to be from STTAPP. We advise our customers to
                  completely ignore such communications & report to us at
                  <Text style={styles.MainHeading}> cybercell@STTAPP.com</Text>
                </Text> */}
                {DataSequrityDetail?._id !== null || DataSequrityDetail?._id !== undefined || DataSequrityDetail?._id !== "" ?
            <View>
              <RenderHtml
               source={{ html: DataSequrityDetail?.fullDescription }}
              />
             </View>
            : <></>}
              </View>
              <View>
                {/* <Text style={styles.MainHeading}>Disclaimers</Text>
                <Text style={styles.MainSubHeading}>
                  STTApp is a transparent and ethical application & expects that
                  its ethics and values are intentionally upheld all across.
                  STTApp is bound by the relevant law of the land.
                </Text> */}
              </View>
            </View>

            <View style={styles.MainBody}>
              <View style={styles.contentbox}>
                <View style={styles.width20}>
                  <Feather name="phone-call" size={35} color="#F32E63" />
                </View>

                <View style={styles.width80}>
                  <Text style={styles.ContentTitle}>
                    24X7 Help If we fall short of your expectations in any way,
                    let us know.
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.MainBody}>
              <View style={styles.contentbox}>
                <View style={styles.width20}>
                  <MaterialCommunityIcons
                    name="shield-star-outline"
                    size={40}
                    color="#F32E63"
                  />
                </View>

                <View style={styles.width80}>
                  <Text style={styles.ContentTitle}>
                    100% Assurance If you face any issue, your money is
                    immediately refunded. Sit back shop on.
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.MainBody}>
              <View style={styles.contentbox}>
                <View style={styles.width20}>
                  <MaterialIcons name="security" size={40} color="#F32E63" />
                </View>

                <View style={styles.width80}>
                  <Text style={styles.ContentTitle}>
                    Paytm Trust Your money is yours. All refunds come with no
                    question asked guarantee.
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Provider>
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
  },
  width20: {
    width: '12%',
    alignContent: 'center',
    justifyContent: 'center',
  },
  width80: {
    width: '80%',
    alignContent: 'center',
    justifyContent: 'center',
  },
  contentbox: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  ContentTitle: {
    fontSize: SIZES.font14,
    marginLeft: 13,
    marginVertical: 10,
  },
  //   TitleView: {
  //     // ...FONTS.rowTextCenter,
  //   },
  MainBody: {
    alignContent: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
    backgroundColor: 'white',
    paddingVertical: 8,
    ...Shadow,
    // elevation: 5,
    borderRadius: 5,
    marginBottom: 13,
    paddingHorizontal: 5,
  },
  MainHeading: {
    fontSize: SIZES.font16,
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 5,
    fontSize: SIZES.font14,
    marginLeft: 8,
    color: Color.black,
  },
  MainSubHeading: {
    fontSize: SIZES.font14,
    fontFamily: 'Poppins-Regular',
    marginHorizontal: 8,
    marginBottom: 15,
  },

  MainContainer: {
    backgroundColor: '#EDF5FF',
    paddingBottom: 0,
    flex: 1,
  },
  contentView: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginVertical: 10,
  },

  MainTitle: {
    fontSize: 18,
    marginTop: 7,
    marginBottom: 0,
    marginHorizontal: 19,
    alignContent: 'center',
    justifyContent: 'center',
    fontFamily: 'Poppins-Medium',
  },
});
export default DataSecurity;
