/* eslint-disable react-native/no-inline-styles */
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  RefreshControl,
} from 'react-native';
import moment from 'moment';

import {ScrollView} from 'react-native-gesture-handler';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import {SIZES, Color} from '../constants/Constants';
// icon
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Button, Menu, Divider, Modal, List} from 'react-native-paper';
import {Switch} from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import {Dropdown} from 'react-native-element-dropdown';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { baseURL } from "../../config";
import { useSelector } from 'react-redux';
// components
import {
  LeftIconButton,
  RoundButton,
  RoundIconButton,
} from '../components/Button';

import {Provider} from 'react-native-paper';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';

const wait = timeout => {
  return new Promise(resolve => setTimeout(resolve, timeout));
};

const Settings = ({route, navigation}) => {
  const { user } = useSelector(state => state.userReducer);
  console.log("user=>",user.id)
  const backButtonClick = () => {
    navigation.goBack()
  }
  const [text, setText] = React.useState('');
  const [selectedValue, setSelectedValue] = useState('Select');
  const [isSwitchOn, setIsSwitchOn] = React.useState(false);
  const [isSwitchOnurl, setIsSwitchOnurl] = React.useState(false);
  const [isSwitchOnnotification, setIsSwitchOnnotification] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);
  const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
  const onToggleSwitchurl = () => setIsSwitchOnurl(!isSwitchOnurl);
  const onToggleSwitchnotification = () => setIsSwitchOnnotification(!isSwitchOnnotification);

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    wait(1500).then(() => setRefreshing(false));
  }, []);
  const handlePressTShirt = () => {
    navigation.navigate('EditCategory');
  };

  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} />}>
        <View style={styles.header}>
          <Ripple
            style={styles.backarrow}
            onPress={backButtonClick}>
            <AntDesign name="arrowleft" size={21} color="black" />
          </Ripple>
          <View>
            <Text style={styles.icontext}>Setting</Text>
          </View>
          <View>
            <TouchableOpacity></TouchableOpacity>
          </View>
        </View>
        <View style={styles.contentView}>
          <Ripple style={styles.MainHeader}>
            <View style={styles.UploadProfile}>
              <View style={styles.row}>
                <Image
                  // source={require('../assets/Images/profile-1.jpg')}
                  source={{ uri: baseURL + user?.profilePicture }}
                  style={styles.ProfileImg}
                />
                <View style={styles.bgupload}>
                  <Text style={styles.MainTitle}>{user?.name}</Text>
                  <Text style={styles.TextTitle}>{user?.email}</Text>
                </View>
              </View>
            </View>
          </Ripple>

          <View style={styles.HeaderTitle}>
            <Text style={styles.LabelText}>Account Settings</Text>
          </View>
          <Ripple
            style={styles.Bgwhite}
            onPress={() => {
              navigation.navigate('ChangePassword', {});
            }}>
            <View style={styles.spacebetween}>
              <View style={styles.row}>
                <Feather name="refresh-ccw" size={24} color="#ECAC5D" />
                <Text style={styles.BtnText}>Change password</Text>
              </View>
              <View>
                <Feather name="chevron-right" size={24} color="black" />
              </View>
            </View>
          </Ripple>
          <Ripple
            style={styles.Bgwhite}
            onPress={() => {
              navigation.navigate('PaymentMethod', {});
            }}>
            <View style={styles.spacebetween}>
              <View style={styles.row}>
                <MaterialIcons name="payment" size={26} color="#FF0075" />
                <Text style={styles.BtnText}>Add a payment method</Text>
              </View>
              <View>
                <Feather name="chevron-right" size={24} color="black" />
              </View>
            </View>
          </Ripple>
          <View style={styles.Bgwhite}>
            <View style={styles.spacebetween}>
              <View style={styles.row}>
                <MaterialIcons name="notifications" size={24} color="#4B3869" />
                <Text style={styles.BtnText}>Push notifications</Text>
              </View>
              <View>
                <Switch
                  value={isSwitchOnnotification}
                  onValueChange={onToggleSwitchnotification}
                  color={Color.themeblue}
                />
              </View>
            </View>
          </View>
          <View style={styles.Bgwhite}>
            <View style={styles.spacebetween}>
              <View style={styles.row}>
                <MaterialIcons name="insert-link" size={24} color={Color.black} />
                <Text style={styles.BtnText}>Open url automatically</Text>
              </View>
              <View>
                <Switch
                  value={isSwitchOnurl}
                  onValueChange={onToggleSwitchurl}
                  color={Color.themeblue}
                />
              </View>
            </View>
          </View>
          <List.Section style={{marginTop: 0}}>
            <List.Accordion
              left={props => (
                <MaterialCommunityIcons
                  {...props}
                  size={23}
                  name="open-in-app"
                  color={Color.themeblue}
                  style={{marginLeft: 7}}
                />
              )}
              title="Upon App opening go to"
              titleStyle={styles.MainTitle}
              style={styles.Bgwhite1}>
              <View style={styles.row2}>
                <View style={styles.row}>
                  <Text style={styles.BtnText}>Touch to scan</Text>
                </View>
                <View>
                  <Switch
                    value={isSwitchOn}
                    onValueChange={onToggleSwitch}
                    color={Color.themeblue}
                  />
                </View>
              </View>
              <View style={styles.row2}>
                <View style={styles.row}>
                  <Text style={styles.BtnText}>Camera to scan</Text>
                </View>
                <View>
                  <Switch
                    value={isSwitchOn}
                    onValueChange={onToggleSwitch}
                    color={Color.themeblue}
                  />
                </View>
              </View>
              <View style={styles.row2}>
                <View style={styles.row}>
                  <Text style={styles.BtnText}>My home</Text>
                </View>
                <View>
                  <Switch
                    value={isSwitchOn}
                    onValueChange={onToggleSwitch}
                    color={Color.themeblue}
                  />
                </View>
              </View>
            </List.Accordion>
          </List.Section>
          <List.Section style={{marginTop: 0}}>
            <List.Accordion
              left={props => (
                <Ionicons
                  {...props}
                  size={20}
                  name="ios-scan-sharp"
                  style={{marginLeft: 7}}
                  color={Color.themeColor}
                />
              )}
              title="Upon scan..."
              titleStyle={styles.MainTitle}
              style={styles.Bgwhite1}>
              <View style={styles.row2}>
                <View style={styles.row}>
                  <Text style={styles.BtnText}>Mute</Text>
                </View>
                <View>
                  <Switch
                    value={isSwitchOn}
                    onValueChange={onToggleSwitch}
                    color={Color.themeblue}
                  />
                </View>
              </View>
              <View style={styles.row2}>
                <View style={styles.row}>
                  <Text style={styles.BtnText}>Beep</Text>
                </View>
                <View>
                  <Switch
                    value={isSwitchOn}
                    onValueChange={onToggleSwitch}
                    color={Color.themeblue}
                  />
                </View>
              </View>
              <View style={styles.row2}>
                <View style={styles.row}>
                  <Text style={styles.BtnText}>Vibrate</Text>
                </View>
                <View>
                  <Switch
                    value={isSwitchOn}
                    onValueChange={onToggleSwitch}
                    color={Color.themeblue}
                  />
                </View>
              </View>
            </List.Accordion>
          </List.Section>

          <View style={styles.HeaderTitle}>
            <Text style={styles.LabelText}>More Settings</Text>
          </View>
          <Ripple
            style={styles.Bgwhite}
            onPress={() => {
              navigation.navigate('Aboutus', {});
            }}>
            <View style={styles.spacebetween}>
              <View style={styles.row}>
                <Ionicons name="ios-globe-outline" size={24} color="#2D46B9" />
                <Text style={styles.BtnText}>About us</Text>
              </View>
              <View>
                <Feather name="chevron-right" size={24} color="black" />
              </View>
            </View>
          </Ripple>
          <Ripple
            style={styles.Bgwhite}
            onPress={() => {
              navigation.navigate('ContactandHelp', {});
            }}>
            <View style={styles.spacebetween}>
              <View style={styles.row}>
                <SimpleLineIcons name="call-out" size={24} color="#5F7A61" />
                <Text style={styles.BtnText}>Content and Help</Text>
              </View>
              <View>
                <Feather name="chevron-right" size={24} color="black" />
              </View>
            </View>
          </Ripple>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  row2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  spacebetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  HeaderTitle: {
    color: 'gray',
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 0,
    marginBottom: 0,
  },
  LabelText: {
    color: 'gray',
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    marginHorizontal: 4,
    marginBottom: 10,
  },
  Bgwhite1: {
    backgroundColor: 'white',
    borderRadius: 9,
    paddingTop: 0,
    paddingBottom: 0,
    // elevation: 2,
  },
  Bgwhite: {
    backgroundColor: 'white',
    borderRadius: 9,
    paddingLeft: 15,
    paddingRight: 15,
    paddingTop: 9,
    paddingBottom: 9,
    marginBottom: 9,
    // elevation: 2,
    marginHorizontal: 3,
  },
  MainHeader: {
    marginHorizontal: 3,
    backgroundColor: 'white',
    borderRadius: 9,
    paddingLeft: 15,
    paddingRight: 15,
    paddingTop: 15,
    paddingBottom: 15,
    marginBottom: 12,
    elevation: 5,
  },
  ProfileImg: {
    height: 65,
    width: 65,
    borderRadius: 80,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  TextTitle: {
    color: '#05A473',
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 8,
    marginTop: -3,
  },

  justifyCenter: {
    justifyContent: 'center',
  },

  DeleteBtn: {
    alignContent: 'center',
    justifyContent: 'center',
    marginHorizontal: 3,
    backgroundColor: '#F32E63',
    borderRadius: 5,
    paddingLeft: 22,
    paddingRight: 22,
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: 'row',
    marginBottom: 20,
    width: 110,
    elevation: 5,
  },

  BtnText: {
    color: Color.black,
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    marginLeft: 14,
    marginTop: 2,
    paddingBottom: 1,
  },

  alignCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },

  MainContainer: {
    backgroundColor: '#f0f2f5',
    paddingBottom: 0,
    flex: 1,
  },
  contentView: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginVertical: 0,
  },

  MainTitle: {
    marginTop: 7,
    marginBottom: 0,
    marginHorizontal: 7,
    color: Color.black,
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    marginTop: 2,
    paddingBottom: 1,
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
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 28,
  },
});
export default Settings;
