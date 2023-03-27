import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
// styles
import MainStyle from '../../Style/Styles';
// iconsList
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
// components
import Ripple from 'react-native-material-ripple';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
// Constants
// import { Color, SIZES } from '../../constants/Constants';
import { Color, Shadow, SIZES } from '../../constants/Constants';

const CreateQrCode = ({ navigation }) => {
  const [items, setitems] = useState(null)
  const backButtonClick = () => {
    navigation.goBack()
  }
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
            <Text style={styles.icontext}>Create dynamic QR Code</Text>
          </View>
          <View style={styles.searchicons}>
            {/* <TouchableOpacity
              style={styles.filterbtn}
              onPress={() => { navigation.push('CreateQrCode'); }}
            >
              <MaterialCommunityIcons name="qrcode-plus" size={30} color={Color.black} />
            </TouchableOpacity> */}
          </View>
        </View>
        <View style={styles.LinksWrapper}>
          <View style={styles.RowBox}>
            <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('Url', { items });
              }}>
              <View>
                <Entypo name="link" size={30} color="#3DB2FF" />
              </View>
              <Text style={styles.SubTitle}>URL</Text>
            </Ripple>
            <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('TextPage', { items });
              }}>
              <View>
                <Feather name="file-text" size={30} color="#F43B86" />
              </View>
              <Text style={styles.SubTitle}>Text</Text>
            </Ripple>
            {/* <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('Contact', {items});
              }}>
              <View>
                <AntDesign name="contacts" size={30} color="#512D6D" />
              </View>
              <Text style={styles.SubTitle}>Contact</Text>
            </Ripple> */}
            <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('Email', { items });
              }}>
              <View>
                <MaterialIcons name="email" size={30} color="#185ADB" />
              </View>
              <Text style={styles.SubTitle}>Email</Text>
            </Ripple>
            <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('Phone', { items });
              }}>
              <View>
                <Feather name="phone-call" size={30} color="#04009A" />
              </View>
              <Text style={styles.SubTitle}>Phone</Text>
            </Ripple>
            <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('Sms', {});
              }}>
              <View>
                <FontAwesome5 name="sms" size={30} color="#39A2DB" />
              </View>
              <Text style={styles.SubTitle}>SMS</Text>
            </Ripple>
            <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('Calendar', { items });
              }}>
              <View>
                <AntDesign name="calendar" size={30} color="#A3A847" />
              </View>
              <Text style={styles.SubTitle}>Calendar</Text>
            </Ripple>
            {/* <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('Geo', { items });
              }}>
              <View>
                <Ionicons name="location-sharp" size={30} color="#005A8D" />
              </View>
              <Text style={styles.SubTitle}>Geo</Text>
            </Ripple> */}
            {/* <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('SmartApp', { items });
              }}>
              <View>
                <AntDesign name="mobile1" size={30} color="#E93B81" />
              </View>
              <Text style={styles.SubTitle}>Smart App</Text>
            </Ripple> */}
            <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('Wifi', { items });
              }}>
              <View>
                <Feather name="wifi" size={30} color="#F7A440" />
              </View>
              <Text style={styles.SubTitle}>Wifi</Text>
            </Ripple>
            <Ripple
              style={styles.WhiteBox}
              onPress={() => {
                navigation.push('MyQr', { items });
              }}>
              <View>
                <Ionicons name="qr-code-outline" size={30} color="#325288" />
              </View>
              <Text style={styles.SubTitle}>My QR</Text>
            </Ripple>
          </View>
        </View>
      </ScrollView>
      <Height height={50} />
      <MainTabScreen active='home' />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  ImageIcon: {
    height: 43,
    width: 43,
    resizeMode: 'cover',
  },
  Center1: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  MainTitle: {
    color: Color.purple,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
  },
  SubTitle: {
    color: Color.black,
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    marginTop: 8,
  },
  RowBox: {
    alignContent: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  WhiteBox: {
    alignItems: 'center',
    height: 86,
    width: '46%',
    backgroundColor: 'white',
    borderRadius: 7,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 4,
    marginBottom: 10,
    padding: 11,
    marginRight: 8,
  },
  LinksWrapper: {
    marginLeft: 22,
    marginRight: 0,
    marginTop: 10,
    marginBottom: 10,
  },
  BottomBar: {
    height: 60,
    display: 'flex',
    position: 'absolute',
    padding: 10,
    width: '100%',
    bottom: 0,
    backgroundColor: Color.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    elevation: 10,
  },
  BottomBarCenter: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  BottombarTitle: {
    color: Color.primary,
  },

  container: {
    backgroundColor: '#F2F2F2',
  },
  mainWrapper: {
    height: '100%',
    width: '100%',
    backgroundColor: '#F2F2F2',
    paddingBottom: 60,
  },
  linkText: {
    color: Color.purple,
    fontFamily: 'Poppins-Medium',
    fontSize: 20,
  },
  TopContent: {
    marginTop: SIZES.radius,
    marginHorizontal: 10,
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
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    lineHeight: 25,
    textAlign: 'center',
    color: Color.black,
  },
});

export default CreateQrCode;
