/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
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

import { ScrollView } from 'react-native-gesture-handler';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import { SIZES, Color } from '../constants/Constants';
// icon
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Button, Menu, Divider, Modal, List } from 'react-native-paper';
import { Switch } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Dropdown } from 'react-native-element-dropdown';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { baseURL } from "../../config";
import { useSelector, useDispatch } from 'react-redux';
import { updatePushNotification, updateIsScanURL, updateUponFistPage, updateUponScan, getCoustomerSetting } from '../app/Api/Setting/api';
// components
import {
  LeftIconButton,
  RoundButton,
  RoundIconButton,
} from '../components/Button';

import { Provider } from 'react-native-paper';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Loader from '../components/Loader';

const wait = timeout => {
  return new Promise(resolve => setTimeout(resolve, timeout));
};

const Settings = ({ route, navigation }) => {
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // console.log('user?.id=>fdgf',auth0Tokeninfo)
  const backButtonClick = () => {
    navigation.goBack()
  }
  const dispatch = useDispatch()
  const [viewLoading, setViewLoading] = useState(false);
  const [isRefresh, SetIsRefresh] = useState(false)
  const [text, setText] = React.useState('');
  const [selectedValue, setSelectedValue] = useState('');
  // const [selectedValue1, setSelectedValue1] = useState('');
  console.log('setSelectedValue', selectedValue)
  const [selectedValueUponScan, setSelectedValueUponScan] = useState('');
  // console.log('setSelectedValueUponScan',selectedValueUponScan)
  const [isSwitchOn, setIsSwitchOn] = React.useState('');
  const [isSwitchOnHome, setIsSwitchOnHome] = React.useState(false);
  const [isSwitchOnTouch, setIsSwitchOnTouch] = React.useState(false);
  const [isSwitchOnCamera, setIsSwitchOnCamera] = React.useState(false);
  const [isSwitchOnMute, setIsSwitchOnMute] = React.useState(false);
  const [isSwitchOnWeep, setIsSwitchOnWeep] = React.useState(false);
  const [isSwitchOnVibrate, setIsSwitchOnVibrate] = React.useState(false);
  const [isSwitchOnurl, setIsSwitchOnurl] = React.useState(false);
  console.log('setIsSwitchOnurl', isSwitchOnurl)
  const [isSwitchOnnotification, setIsSwitchOnnotification] = React.useState('');
  console.log('setIsSwitchOnnotification', isSwitchOnnotification)
  const [visible, setVisible] = React.useState(false);
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);
  const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
  const onToggleSwitchCamera = () => {
    setIsSwitchOnTouch(false)
    setIsSwitchOnHome(false);
    setSelectedValue('camera');
    UpdateUponFistPage("camera");
  }
  const onToggleSwitchHome = () => {
    setIsSwitchOnTouch(false);
    setIsSwitchOnCamera(false)
    setSelectedValue('myhome');
    UpdateUponFistPage('myhome');
  }
  const onToggleSwitchTouch = () => {
    setIsSwitchOnHome(false);
    setIsSwitchOnCamera(false)
    setSelectedValue('touch');
    UpdateUponFistPage('touch');
  }
  const onToggleSwitchMute = () => {
    setIsSwitchOnWeep(false)
    setIsSwitchOnVibrate(false)
    setSelectedValueUponScan('mute')
    UpdateUponScan('mute');
  }
  const onToggleSwitchWeep = () => {
    setIsSwitchOnMute(false);
    setIsSwitchOnVibrate(false);
    setSelectedValueUponScan('beep');
    UpdateUponScan('beep');
  }
  const onToggleSwitchVibrate = () => {
    setIsSwitchOnWeep(false)
    setIsSwitchOnMute(false);
    setSelectedValueUponScan('vibrate');
    UpdateUponScan('vibrate');
  }
  const onToggleSwitchurl = () => setIsSwitchOnurl(!isSwitchOnurl);
  const onToggleSwitchnotification = () => setIsSwitchOnnotification(!isSwitchOnnotification);
  const [refreshing, setRefreshing] = React.useState(false);
  const handlePressTShirt = () => {
    navigation.navigate('EditCategory');
  };
  const mapDispatchToProps = (value) => {
    dispatch({ type: 'update_redux', payload: value });
  };
  useEffect(() => {
    GetCoustomerSetting();
    const unsubscribe = navigation.addListener('focus', () => {
      GetCoustomerSetting();
    });
    return unsubscribe;
  }, []);
  // useEffect(() => {
  //   UpdatePushNotification();
  //  }, [isSwitchOnnotification]);
  //  useEffect(() => {
  //   UpdateIsScanURL();
  //  }, [isSwitchOnurl]);
  //  useEffect(() => {
  //   UpdateUponFistPage();
  //  }, [selectedValue]);
  //  useEffect(() => {
  //   UpdateUponScan();
  //  }, [selectedValueUponScan]);

  const UpdatePushNotification = (SwitchOnnotification) => {
    setIsSwitchOnnotification(!isSwitchOnnotification)
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      setViewLoading(true);
      updatePushNotification(user?.id, SwitchOnnotification, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("UpdateNotificationResponse", res?.data)
          setViewLoading(false);
          if (res?.data?.responseType === "Success") {
            // setIsSwitchOnnotification(!isSwitchOnnotification)
            GetCoustomerSetting()
            setViewLoading(false);
          }
        })
        .catch((error) => {
          console.log("UpdateNotificationError=>", error)
          setViewLoading(false);
        })
    }
  }
  const UpdateIsScanURL = (SwitchOnurl) => {
    setIsSwitchOnurl(!isSwitchOnurl)
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      setViewLoading(true);
      updateIsScanURL(user?.id, SwitchOnurl, auth0Tokeninfo?.accessToken)
        .then((res) => {
          console.log("UpdateResponseUrl", res?.data)
          setViewLoading(false);
          if (res?.data?.responseType === "Success") {
            // setIsSwitchOnurl(!isSwitchOnurl)
            GetCoustomerSetting()
            setViewLoading(false);
          }
        })
        .catch((error) => {
          console.log("UpdateResponseUrlError=>", error)
          setViewLoading(false);
        })
    }
  }
  const UpdateUponFistPage = (selectedValue) => {
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      setViewLoading(true);
      updateUponFistPage(user?.id, selectedValue, auth0Tokeninfo?.accessToken)
        .then(async (res) => {
          console.log("UpdateFirstPageResponse=>", res?.data)
          if (res?.data?.responseType === "Success") {
            GetCoustomerSetting()
         }
        })
        .catch((error) => {
          console.log("UpdateFirstPageError=>", error)
          setViewLoading(false);
        })
    }
  }
  const UpdateUponScan = (selectedValueUponScan) => {
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      setViewLoading(true);
      updateUponScan(user?.id, selectedValueUponScan, auth0Tokeninfo?.accessToken)
        .then(async (res) => {
          console.log("UpdateUponScanResposnce=>", res?.data)
          if (res?.data?.responseType === "Success") {
            GetCoustomerSetting()
          }
        })
        .catch((error) => {
          console.log("UpdateUponScanError=>", error)
          setViewLoading(false);
        })
    }
  }
  const GetCoustomerSetting = () => {
    if (user?.id !== null && user?.id !== undefined && user?.id !== "") {
      console.log('user?.id=>', user?.id)
      setViewLoading(true);
      getCoustomerSetting(user?.id, auth0Tokeninfo?.accessToken)
        .then(async(res) => {
          setViewLoading(false);
          await mapDispatchToProps({ coustomerSetting: res?.data })
          console.log("UpdateResponseUrlGetMethod", res?.data)
          setIsSwitchOnnotification(res?.data?.isAllowPushNotification)
          setIsSwitchOnurl(res?.data?.isScanUrlOpen)
          setSelectedValue(res?.data?.openingAPPNextPage)
          setSelectedValueUponScan(res?.data?.qrCodeScanAction)
          await mapDispatchToProps({ openFirstPage: res?.data?.openingAPPNextPage })
        })
        .catch((error) => {
          console.log("UpdateResponseUrlGetMethodError=>", error?.data)
          setViewLoading(false);
        })
    }
    else {
      setViewLoading(false);
    }
  }
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    wait(1500).then(() => setRefreshing(false));
  }, []);
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <Loader visible={viewLoading} />
      <ScrollView
        refreshControl={
          <RefreshControl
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
                {isSwitchOnnotification === true ?
                  <Switch
                    value={isSwitchOnnotification}
                    onValueChange={() => { UpdatePushNotification(false) }}
                    color={Color.themeblue}
                  />
                  :
                  <Switch
                    value={isSwitchOnnotification}
                    onValueChange={() => { UpdatePushNotification(true) }}
                    color={Color.themeblue}
                  />
                }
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
                {isSwitchOnurl !== null && isSwitchOnurl !== undefined && isSwitchOnurl !== "" ?
                  isSwitchOnurl === true ?
                    <Switch
                      value={isSwitchOnurl}
                      onValueChange={() => { UpdateIsScanURL(false) }}
                      color={Color.themeblue}
                    />
                    : <Switch
                      value={isSwitchOnurl}
                      onValueChange={() => { UpdateIsScanURL(true) }}
                      color={Color.themeblue}
                    />
                  : <Switch
                    value={isSwitchOnurl}
                    onValueChange={() => { UpdateIsScanURL() }}
                    color={Color.themeblue}
                  />
                }
              </View>
            </View>
          </View>
          <List.Section style={{ marginTop: 0 }}>
            <List.Accordion
              left={props => (
                <MaterialCommunityIcons
                  {...props}
                  size={23}
                  name="open-in-app"
                  color={Color.themeblue}
                  style={{ marginLeft: 7 }}
                />
              )}
              title="Upon App opening go to"
              titleStyle={styles.MainTitle}
              style={styles.Bgwhite1}>
              <View>
                {
                  selectedValue === 'touch' ?
                    <View>
                      <View style={styles.row2}>
                        <View style={styles.row}>
                          <Text style={styles.BtnText}>Touch to scan</Text>
                        </View>
                        <View>
                          <Switch
                            value={!isSwitchOnTouch}
                            onValueChange={() => { onToggleSwitchTouch() }}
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
                            value={isSwitchOnCamera}
                            onValueChange={() => { onToggleSwitchCamera() }}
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
                            value={isSwitchOnHome}
                            onValueChange={() => { onToggleSwitchHome() }}
                            color={Color.themeblue}
                          />
                        </View>
                      </View>
                    </View>
                    : selectedValue === 'camera' ?
                      <View>
                        <View style={styles.row2}>
                          <View style={styles.row}>
                            <Text style={styles.BtnText}>Touch to scan</Text>
                          </View>
                          <View>
                            <Switch
                              value={isSwitchOnTouch}
                              onValueChange={() => { onToggleSwitchTouch() }}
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
                              value={!isSwitchOnCamera}
                              onValueChange={() => { onToggleSwitchCamera() }}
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
                              value={isSwitchOnHome}
                              onValueChange={() => { onToggleSwitchHome() }}
                              color={Color.themeblue}
                            />
                          </View>
                        </View>
                      </View>
                      : selectedValue === 'myhome' ?
                        <View>
                          <View style={styles.row2}>
                            <View style={styles.row}>
                              <Text style={styles.BtnText}>Touch to scan</Text>
                            </View>
                            <View>
                              <Switch
                                value={isSwitchOnTouch}
                                onValueChange={() => { onToggleSwitchTouch() }}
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
                                value={isSwitchOnCamera}
                                onValueChange={() => { onToggleSwitchCamera() }}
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
                                value={!isSwitchOnHome}
                                onValueChange={() => { onToggleSwitchHome() }}
                                color={Color.themeblue}
                              />
                            </View>
                          </View>
                        </View>
                        :
                        <View>
                          <View style={styles.row2}>
                            <View style={styles.row}>
                              <Text style={styles.BtnText}>Touch to scan</Text>
                            </View>
                            <View>
                              <Switch
                                value={isSwitchOnTouch}
                                onValueChange={() => { onToggleSwitchTouch() }}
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
                                value={isSwitchOnCamera}
                                onValueChange={() => { onToggleSwitchCamera() }}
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
                                value={isSwitchOnHome}
                                onValueChange={() => { onToggleSwitchHome() }}
                                color={Color.themeblue}
                              />
                            </View>
                          </View>
                        </View>
                }
              </View>
            </List.Accordion>
          </List.Section>
          <List.Section style={{ marginTop: 0 }}>
            <List.Accordion
              left={props => (
                <Ionicons
                  {...props}
                  size={20}
                  name="ios-scan-sharp"
                  style={{ marginLeft: 7 }}
                  color={Color.themeColor}
                />
              )}
              title="Upon scan..."
              titleStyle={styles.MainTitle}
              style={styles.Bgwhite1}>
              {selectedValueUponScan === "mute" ?
                <View>
                  <View style={styles.row2}>
                    <View style={styles.row}>
                      <Text style={styles.BtnText}>Mute</Text>
                    </View>
                    <View>
                      <Switch
                        value={!isSwitchOnMute}
                        onValueChange={onToggleSwitchMute}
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
                        value={isSwitchOnWeep}
                        onValueChange={onToggleSwitchWeep}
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
                        value={isSwitchOnVibrate}
                        onValueChange={onToggleSwitchVibrate}
                        color={Color.themeblue}
                      />
                    </View>
                  </View>
                </View>
                : selectedValueUponScan === "beep" ?
                  <View>
                    <View style={styles.row2}>
                      <View style={styles.row}>
                        <Text style={styles.BtnText}>Mute</Text>
                      </View>
                      <View>
                        <Switch
                          value={isSwitchOnMute}
                          onValueChange={onToggleSwitchMute}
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
                          value={!isSwitchOnWeep}
                          onValueChange={onToggleSwitchWeep}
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
                          value={isSwitchOnVibrate}
                          onValueChange={onToggleSwitchVibrate}
                          color={Color.themeblue}
                        />
                      </View>
                    </View>
                  </View>
                  : selectedValueUponScan === "vibrate" ?
                    <View>
                      <View style={styles.row2}>
                        <View style={styles.row}>
                          <Text style={styles.BtnText}>Mute</Text>
                        </View>
                        <View>
                          <Switch
                            value={isSwitchOnMute}
                            onValueChange={onToggleSwitchMute}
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
                            value={isSwitchOnWeep}
                            onValueChange={onToggleSwitchWeep}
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
                            value={!isSwitchOnVibrate}
                            onValueChange={onToggleSwitchVibrate}
                            color={Color.themeblue}
                          />
                        </View>
                      </View>
                    </View>
                    :
                    <View>
                      <View style={styles.row2}>
                        <View style={styles.row}>
                          <Text style={styles.BtnText}>Mute</Text>
                        </View>
                        <View>
                          <Switch
                            value={isSwitchOnMute}
                            onValueChange={onToggleSwitchMute}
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
                            value={isSwitchOnWeep}
                            onValueChange={onToggleSwitchWeep}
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
                            value={isSwitchOnVibrate}
                            onValueChange={onToggleSwitchVibrate}
                            color={Color.themeblue}
                          />
                        </View>
                      </View>
                    </View>
              }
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
    </SafeAreaView >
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
