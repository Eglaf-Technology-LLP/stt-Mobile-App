import React, { useState,useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  RefreshControl
} from 'react-native';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
// Constants
import { Color, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import CheckBox from '@react-native-community/checkbox';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import Loader from '../../components/Loader';
import { useSelector } from 'react-redux';
import { getAboutUs } from '../../app/Api/Setting/api';
import HtmlText from 'react-native-html-to-text'
import RNFetchBlob from 'rn-fetch-blob';
const Aboutus = ({ navigation }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
   console.log("kjxkjgxlcvb=>",auth0Tokeninfo)
  const [viewLoading, setViewLoading] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [AbouUsData, setAbouUsData] = useState('');
  // console.log("kjxkjgxlcvb=>",AbouUsData?.fullDescription)
  const backButtonClick = () => {
    navigation.goBack()
  }
  useEffect(() => {
    let isMounted = true;
    GetAboutUs();
    const unsubscribe = navigation.addListener('focus', () => {
      GetAboutUs();
    });
    return()=>{
      unsubscribe;
      isMounted = false;
    }
  }, []);
  const GetAboutUs = () => {
    setAbouUsData('');
    if (user !== null && user !== "" && user !== undefined) {
      setViewLoading(true);
      getAboutUs(user?.id, 'Aboutus', auth0Tokeninfo?.accessToken)
        .then((res) => {
           setAbouUsData(res?.data);
          SetIsRefresh(false)
          setViewLoading(false);
        })
        .catch((err) => {
          setViewLoading(false);
          SetIsRefresh(false)
          setAbouUsData('');
          console.log("Aboutus=>", err.data)
        })
    }

  }
  const onRefresh = React.useCallback(() => {
    GetAboutUs();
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
        <View style={styles.header}>
          <Ripple
            style={styles.backarrow}
            onPress={backButtonClick}>
            <AntDesign name="arrowleft" size={21} color={Color.black} />
          </Ripple>
          <View>
            <Text style={styles.icontext}>About us</Text>
          </View>
          <View style={styles.searchicons}>
            <TouchableOpacity></TouchableOpacity>
          </View>
        </View>
        <View style={{ marginHorizontal: 26 }}>
          <Text style={styles.title}>STT</Text>
          <Text style={styles.text}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged.
          </Text>
          {/* {AbouUsData?._id!==null||AbouUsData?._id!==undefined||AbouUsData?._id!==""?
          <View>
          <HtmlText style={styles.text} html={AbouUsData?.fullDescription}></HtmlText>
          <Text style={styles.text} >{AbouUsData?.fullDescription}</Text>
          </View>
        :<></>} */}
          <Text style={styles.text}>
            It was popularised in the 1960s with the release of Letraset sheets
            containing Lorem Ipsum passages, and more recently with desktop
            publishing software like Aldus PageMaker including versions of Lorem
            Ipsum.
          </Text>
        </View>
      </ScrollView>
      <Text style={{ textAlign: 'center', marginVertical: 10, color: 'gray' }}>Copyright © 2021, STT.com, Inc.</Text>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  text: {
    fontSize: 15,
    color: Color.black,
    lineHeight: 22,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: Color.black,
  },
  ColInput: {
    marginTop: 0,
    marginBottom: 5,
    marginHorizontal: 10,
    alignContent: 'center',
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
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
  },
});

export default Aboutus;
