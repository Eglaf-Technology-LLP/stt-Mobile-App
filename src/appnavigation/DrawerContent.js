import React, { useState, useEffect } from 'react';

import { View, StyleSheet, Text } from 'react-native';
import {
  Avatar, Drawer,
  Title,
} from 'react-native-paper';
import { List, Badge, Card, Divider, Caption, } from 'react-native-paper';
// Navigator
import { useSelector } from 'react-redux';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { DrawerActions } from '@react-navigation/native';

// icons
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { isReadMessegeCount } from '../app/Api/ChatApi/api';
// Constants
import { Color } from '../constants/Constants';
import { useNavigation } from '@react-navigation/native';
import { contentUrl } from '../../config';
const DrawerContent = ({ props, route, }) => {
  const navigation = useNavigation();
  const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
  // console.log('User;lfjdog===>', user)
  // const {CItem , Subitem} = props;
  // const {CItem , Subitem} = null;
  const [CItem, setCItem] = useState(null)
  const [unreadMessege, setUnreadMessege] = useState(null)
  const [Subitem, setSubitem] = useState(null)
  const [interval, setintervalobj] = React.useState(null);
  useEffect(() => {
    IsUnreadMessageCount()
    const unsubscribe = navigation.addListener('focus', () => {
      const interval1 = setInterval(() => {
        // IsUnreadMessageCount()
      }, 1000);
      setintervalobj(interval1)
    });
    return () => clearInterval(interval);
    // return unsubscribe;
  }, [navigation])
  const IsUnreadMessageCount = async () => {
    if (user !== null && user !== "" && user !== undefined) {
      await isReadMessegeCount(user?.id, auth0Tokeninfo?.accessToken)
        .then((res) => {
          // console.log("resProductchatdataDrower", res.data)
          setUnreadMessege(res.data?.unReadMessageCount)
        })
        .catch((err) => { })
    }
  }

  // Pageslink

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
        <View style={styles.drawerContent}>
          <View style={styles.userInfoSection}>
            {/* <Avatar.Image
              size={50}
              // source={require('../assets/Images/profile-1.jpg')}
              source={{ uri: contentUrl + user?.profilePicture }}
            /> */}
            {
              user?.profilePicture ?
                <Avatar.Image
                  size={50}
                  // source={require('../assets/Images/profile-1.jpg')}
                  source={{ uri: contentUrl + user?.profilePicture }}
                />
                : <Avatar.Image
                  size={50}
                  // source={require('../assets/Images/profile-1.jpg')}
                  source={require('../assets/Images/Profile.png')}
                />

            }

            <View style={styles.rightSectionProfile}>
              <Title numberOfLines={1}>{user?.name}{user?.lastName}</Title>
              <Caption numberOfLines={1}>{user?.email}</Caption>
            </View>
          </View>
          <Divider />
          {/* <List.Section style={styles.ml10}>
            <List.Item
              title="Membership"
              titleStyle={styles.NewTitle}
              left={props => (
                // <List.Icon {...props} icon="home-circle" color={Color.themeblue} />
                // <FontAwesome5 {...props} icon={<Icon name="info" color="#ff0000" />} color={Color.themeblue} />
                <List.Icon {...props} icon={() => <FontAwesome5 name="crown" color="#fb9e2a" />} color={Color.themeblue} />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('Membership');
              }}
            /> 
          </List.Section>
          <Divider />*/}
          <List.Section style={styles.ml10}>
            <List.Item
              title="In App Purchase"
              titleStyle={styles.NewTitle}
              left={props => (
                // <List.Icon {...props} icon="home-circle" color={Color.themeblue} />
                // <FontAwesome5 {...props} icon={<Icon name="info" color="#ff0000" />} color={Color.themeblue} />
                <List.Icon {...props} icon={() => <FontAwesome5 name="crown" color="#fb9e2a" />} color={Color.themeblue} />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('InAppPurchase');
              }}
            />
          </List.Section>
          <Divider />
          <List.Section style={styles.ml10}>
            <List.Item
              title="My Home"
              titleStyle={styles.NewTitle}
              left={props => (
                <List.Icon {...props} icon="home-circle" color={Color.themeblue} />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('MyStuff');
              }}
            />
          </List.Section>
          <Divider />
          <List.Section style={styles.ml10}>
            <List.Item
              title="Add New"
              titleStyle={styles.NewTitle}
              left={props => (
                <List.Icon {...props} icon="plus-circle" color={Color.greenbtn} />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('AddNew', { CItem, Subitem });
                //props.navigation.push('AddNew');
              }}
            />
          </List.Section>
          <Divider />
          <List.Section style={styles.ml10}>
            <List.Item
              title="My Wallet"
              titleStyle={styles.NewTitle}
              left={props => (
                <List.Icon {...props} icon="wallet" color={Color.themeColor} />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('MyWallet');
              }}
            />
          </List.Section>
          <Divider />
          <List.Section style={styles.ml10}>
            <List.Item
              title="My Categories"
              titleStyle={styles.NewTitle}
              left={props => (
                <List.Icon {...props} icon={() => <AntDesign name={'copy1'} size={20} color={Color.themeblack} />} />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('MyCategory');
              }}
            />
          </List.Section>
          <Divider />
          {/* <List.Section style={styles.ml10}>
            <List.Item
              title="My Wishlist"
              titleStyle={styles.NewTitle}
              left={props => (
                <List.Icon {...props} icon="heart" color={Color.pink} />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.push('MyWishList');
              }}
            />
          </List.Section>
          <Divider /> */}
          <List.Section style={styles.ml10}>
            <List.Item
              title="History"
              titleStyle={styles.NewTitle}
              left={props => (
                <List.Icon {...props} icon="history" color="gray" />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('OfflineScanHistory');
              }}
            />
          </List.Section>
          <Divider />

          {/* <List.Section style={styles.ml10}>
            <List.Item
              title="History"
              titleStyle={styles.NewTitle}
              left={props => (
                <List.Icon {...props} icon="history" color="gray" />
              )}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.push('ScanHistory');
              }}
            />
          </List.Section>
          <Divider /> */}

          <List.Section style={styles.ml10}>
            <List.Item
              title="My Reminders"
              titleStyle={styles.NewTitle}
              left={props => (
                <List.Icon {...props} icon="alarm" color="red" />
              )}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('MyReminders');
              }}
              style={styles.sidebarItem}
            />
          </List.Section>
          <Divider />
          <List.Section style={styles.ml10}>
            <List.Item
              title="My Inbox"
              titleStyle={styles.NewTitle}
              left={props => (
                <View>
                  <List.Icon {...props} icon="email" color="#0085F8" />
                  {unreadMessege !== 0 && unreadMessege !== null && unreadMessege !== undefined && unreadMessege !== "" ?
                    <Badge style={styles.badge} size={16}>{unreadMessege}</Badge>
                    : <></>}
                </View>
              )}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('Chatlist');
              }}
              style={styles.sidebarItem}
            />
          </List.Section>
          {/* <List.Section style={styles.ml10}>
            <List.Item
              title="My Chat"
              titleStyle={styles.NewTitle}
              left={props => (
                <View>
                  <List.Icon {...props} icon="email" color="#0085F8" />
                  <Badge style={styles.badge} size={16}>3</Badge>
                </View>
              )}
              onPress={() => {
                navigation.push('Chat');
              }}
              style={styles.sidebarItem}
            />
          </List.Section> */}
          <Divider />
          <List.Section style={styles.ml10}>
            <List.Item
              title="QR Code"
              titleStyle={styles.NewTitle}
              left={props => <List.Icon {...props} icon="qrcode-scan" color={Color.purple} />}
              style={styles.sidebarItem}
              onPress={() => {
                navigation.dispatch(DrawerActions.toggleDrawer());
                navigation.push('MyQRCode');
              }}
            />
          </List.Section>
          {/* <Divider />
          <List.Section>
            <List.Accordion
              title="QR Code"
              titleStyle={styles.MainTitle}
              left={props => <List.Icon {...props} icon="qrcode-scan" color={Color.purple} />}
              style={styles.codeItem}

            >
              <Divider />
              <List.Item
                title="My QR Code"
                titleStyle={styles.SubTitle1}
                // left={props => <List.Icon {...props} icon="qrcode-edit" size={10}/>}
                left={props => (
                  <MaterialCommunityIcons
                    {...props}
                    size={22}
                    color={Color.black}
                    name="qrcode-edit"
                    style={styles.icon}
                  />
                )}
                style={styles.sidebarItemicon}
                onPress={() => {
                  navigation.dispatch(DrawerActions.toggleDrawer());
                  navigation.push('MyQRCode');
                }}
              />
              <Divider />
              <Divider />
              <List.Item
                onPress={() => {
                  navigation.dispatch(DrawerActions.toggleDrawer());
                  navigation.push('CreateQrCode');
                }}
                title="Create QR code"
                titleStyle={styles.SubTitle1}
                // left={props => <List.Icon {...props} icon="qrcode-plus" />}
                left={props => (
                  <MaterialCommunityIcons
                    {...props}
                    color={Color.black}
                    size={22}
                    name="qrcode-plus"
                    style={styles.icon}
                  />
                )}
                // style={styles.sidebarItem1}
                style={styles.sidebarItemicon}
              />

            </List.Accordion>
          </List.Section> */}
          <Divider />
          <List.Section>
            <List.Accordion
              title="Setting"
              titleStyle={styles.MainTitle}
              left={props => (
                <List.Icon {...props} icon="cog-outline" color="#05A473" />
              )}
              // style={styles.sidebarItem}
              style={styles.wallet}


            >
              <List.Item
                title="My Setting"
                titleStyle={styles.SubTitle1}
                left={props => <List.Icon {...props} icon="cog-outline" color={Color.themeblack} />}
                style={styles.sidebarItem1}
                onPress={() => {
                  navigation.dispatch(DrawerActions.toggleDrawer());
                  navigation.push('Settings');
                }}

              />
              <Divider />
              <List.Item
                title="Data Security"
                titleStyle={styles.SubTitle1}
                left={props => <List.Icon {...props}
                  icon="shield-lock-outline"
                  color="#FABC11" />}
                style={styles.sidebarItem1}
                onPress={() => {
                  navigation.dispatch(DrawerActions.toggleDrawer());
                  navigation.push('DataSecurity');
                }}

              />
              <Divider />
              <List.Item
                title="My Profile"
                titleStyle={styles.SubTitle1}
                left={props => <List.Icon {...props}
                  icon="account-circle" />}
                style={styles.sidebarItem1}
                onPress={() => {
                  navigation.dispatch(DrawerActions.toggleDrawer());
                  navigation.push('Profile');
                }}

              />
              <Divider />
              <List.Item
                title="Delete Account"
                titleStyle={styles.SubTitle1}
                left={props => <List.Icon {...props} icon="delete" color={Color.red} />}
                style={styles.sidebarItem1}
                onPress={() => {
                  navigation.dispatch(DrawerActions.toggleDrawer());
                  navigation.push('DeleteAccount');
                }}

              />
            </List.Accordion>
          </List.Section>
          <Divider />
          {/* <List.Section>
            <List.Item
              title="Register"
              left={props => <List.Icon {...props} icon="file-document-edit-outline" />}

              onPress={() => {
                navigation.push('Registration');
              }}
              style={[styles.sidebarItem, styles.ml10]}
            />
          </List.Section> */}
          <Divider />

          <List.Section>
            <List.Item
              title="Logout"
              left={props => <List.Icon {...props} icon="logout" />}

              onPress={() => {
                // navigation.closeDrawer();
                navigation.push('LogOut');
              }}
              style={[styles.sidebarItem, styles.ml10]}
            />
          </List.Section>
          <Divider />
        </View>
      </DrawerContentScrollView >
    </View >
  );
};

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: 17,
    top: 4,
    backgroundColor: 'red'
  },
  icon: {
    marginTop: 4,
    marginRight: 28,
  },
  wallet: {
    height: 40,
    // paddingVertical:0,
    marginLeft: 2,
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  codeItem: {
    height: 40,
    // paddingVertical:0,
    marginLeft: 2,
    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  mainSubTitle: {
    padding: 0,
    paddingVertical: 3,
  },
  ml10: {
    marginLeft: 10,
  },

  // MainTitle: {
  //   color: '#1A1A1A',
  //   fontFamily: 'Poppins-SemiBold',
  // },
  SubTitle: {
    color: '#1A1A1A',
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
  },
  SubTitle3: {
    color: '#1A1A1A',
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    height: 20,
    padding: 0,
  },
  SubTitle1: {
    color: '#1A1A1A',
    fontSize: 15,
    marginLeft: -8,
    fontFamily: 'Poppins-Regular',
  },
  sidebarItem: {
    height: 40,

    alignContent: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  NewTitle: {
    marginLeft: 3,
  },
  //   },
  sidebarItem2: {
    backgroundColor: 'white',
    marginTop: -5,
    // paddingLeft: 20,
    height: 40,
    alignContent: 'center',
    justifyContent: 'center',
  },
  sidebarItem3: {
    backgroundColor: 'white',
    marginTop: -5,
    paddingLeft: 20,
    height: 45,
    alignContent: 'center',
    justifyContent: 'center',
    borderTopWidth: 0.7,
    borderTopColor: '#F2F2F2',
  },
  sidebarItemicon: {
    backgroundColor: 'white',
    // marginTop: -5,
    marginLeft: 32,
    height: 50,
    alignContent: 'center',
    justifyContent: 'center',
  },
  sidebarItem1: {
    backgroundColor: 'white',
    // marginTop: -5,
    marginLeft: 20,
    height: 50,
    alignContent: 'center',
    justifyContent: 'center',
  },
  sidebarItem4: {
    backgroundColor: 'white',
    paddingTop: 10,
    marginLeft: 20,
    height: 35,
    alignContent: 'center',
    justifyContent: 'center',
  },


  rightSectionProfile: {
    textAlign: 'center',
    marginHorizontal: 15,
    justifyContent: 'center',
    marginTop: -6,
  },
  userInfoSection: {
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 5,
    flexDirection: 'row',
    // backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    alignContent: 'center',
    justifyContent: 'center',
  },
  MainTitle: {
    color: '#1A1A1A',
    marginLeft: 13,
  },
  bgwhite: {
    backgroundColor: 'white',
  },
});
export default DrawerContent;
