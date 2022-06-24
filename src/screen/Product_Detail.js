import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  RefreshControl,
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Pressable,
  Linking,
  Share,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
// icons
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Popover, usePopover } from 'react-native-modal-popover';
import Ripple from 'react-native-material-ripple';
import Swiper from 'react-native-swiper';
import { Dropdown } from 'react-native-element-dropdown';
import Modal from 'react-native-modal';
import { List, Surface, Card } from 'react-native-paper';
import YoutubePlayer from 'react-native-youtube-iframe';
// Styles
import MainStyle from '../Style/Styles';
// Constants
import { SIZES, Color } from '../constants/Constants';
// components
import {
  LeftIconButton,
  TextButton,
  HorizontalButton,
  RoundIconButton,
  RoundButton,
} from '../components/Button';
import { ProductItem } from '../components/Items';
import { VideoPlayerModal } from '../components/VideoPlayerModal';


const colordata = [
  { label: 'Red', value: '1' },
  { label: 'Orange', value: '2' },
  { label: 'Yellow', value: '3' },
  { label: 'Green', value: '4' },
  { label: 'Blue', value: '5' },
  { label: 'Indigo ', value: '6' },
  { label: 'Violet ', value: '7' },
];
const sizedata = [
  { label: 'S', value: '1' },
  { label: 'M', value: '2' },
  { label: 'L', value: '3' },
  { label: 'XL', value: '4' },
  { label: 'XXL', value: '5' },

];



const Product_Detail = ({ navigation }) => {
  const [iscertificate, setcertificate] = useState(false);
  const opencertificate = () => {
    setcertificate(!iscertificate);
  };
  const onChangeSearch = query => setSearchQuery(query);
  const [ProductData, setProductData] = useState([
    {
      id: '1',
      image: require('../assets/Images/Product/prod-1.png'),
      Title: 'Full Sleeve Printed T-Shirt',
      OldPrice: '$ 99',
      Price: '$ 299',
      Discount: '20%',
    },
    {
      id: '2',
      image: require('../assets/Images/Product/prod-2.png'),
      Title: 'Half sleeve Rib T-shirt(TJL)',
      Price: '259',
      OldPrice: '$ 99',
      Discount: '13%',
    },
    {
      id: '3',
      image: require('../assets/Images/Product/prod-3.png'),
      Title: 'Half sleeve Rib T-shirt(TJL)',
      OldPrice: '$ 99',
      Price: '259',
      Discount: '13%',
    },
    {
      id: '3',
      image: require('../assets/Images/Product/prod-4.png'),
      Title: 'Half sleeve Rib T-shirt(TJL)',
      OldPrice: '$ 99',
      Price: '259',
      Discount: '13%',
    },
    {
      id: '4',
      image: require('../assets/Images/Product/prod-1.png'),
      Title: 'Full sleeve New Febric T-shirt',
      OldPrice: '$ 150',
      Price: '200',
      Discount: '15%',
    },
  ]);
  const onCardClick = () => {
    navigation.navigate('Product_Detail');
  };
  const [HeartActive, setHeartActive] = useState(true);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [sharehidePass, setshareHidePass] = useState(true);
  const [wallethidePass, setwalletHidePass] = useState(true);
  const [hearthidePass, setheartHidePass] = useState(true);
  const [hidePass2, setHidePass2] = useState(true);
  const [webhidePass, setwebHidePass] = useState(true);

  const {
    openPopover,
    closePopover,
    popoverVisible,
    touchableRef,
    popoverAnchorRect,
  } = usePopover();
  // Modal
  const [sizeModalVisible, setsizeModalVisible] = useState(false);
  // YoutubePlayer
  const [playing, setPlaying] = useState(false);
  const [isbioCottonnnModal, setbioCottonnnModal] = useState(false);
  const [istextilesModal, settextilesModal] = useState(false);
  const [isGreenWashesModal, setGreenWashesModal] = useState(false);
  const onToggleSnackBar = () => setVisible(!visible);

  const onStateChange = useCallback(state => {
    if (state === 'ended') {
      setPlaying(false);
      Alert.alert('video has finished playing!');
    }
  }, []);

  const togglePlaying = useCallback(() => {
    setPlaying(prev => !prev);
  }, []);

  const bioCottonnn = () => {
    setbioCottonnnModal(!isbioCottonnnModal);
  };
  const textilesModal = () => {
    settextilesModal(!istextilesModal);
  };
  const GreenWashesModal = () => {
    setGreenWashesModal(!isGreenWashesModal);
  };
  const Complaintheproduct = () => {
    navigation.navigate('ComplainProduct');
  };


  const onShare = async () => {
    try {
      const result = await Share.share({
        message: 'Share STT App ',
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
  };
  const toggleModal = () => {
    setsizeModalVisible(!sizeModalVisible);
  };
  const backButtonClick = () => {
    navigation.goBack()
  }

  const [isColor, setIsColor] = useState(false);
  const [isSize, setIsSize] = useState(false);
  const [color, setColor] = useState(null);
  const [Size, setSize] = useState(null);
  const renderItem = (item) => {
    return (
      <View style={styles.item}>
        <Text style={styles.textItem}>{item.label}</Text>
      </View>
    );
  };
  return (
    <SafeAreaView style={MainStyle.safeAreaView}>
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.header}>
            <Ripple
            onPress={backButtonClick}
              style={styles.backarrow}>
              <AntDesign name="arrowleft" size={21} color={Color.black} />
            </Ripple>
            <View>
              <View style={styles.icontext}>
                <Text style={styles.text}> Product information</Text>
              </View>
            </View>
            <View style={styles.searchicons}>
              <TouchableOpacity></TouchableOpacity>
            </View>
          </View>
          <View style={styles.mainContainer}>
            <View style={styles.dealsListWrapper}>
              <Swiper
                style={styles.wrapper}
                index={0}
                showsPagination={true}
                activeDotColor="#FFC833"
                automaticallyAdjustContentInsets={true}
                scrollsToTop={true}
                dotStyle={{
                  borderRadius: 15,
                  marginHorizontal: 15,
                  padding: 0,
                  margin: 0,
                }}>
                <View style={styles.slide1}>
                  <Image
                    source={require('../assets/Images/Product/prod-1.png')}
                    style={styles.dealImage}
                  />
                </View>
                <View style={styles.slide2}>
                  <Image
                    source={require('../assets/Images/Product/prod-2.png')}
                    style={styles.dealImage}
                  />
                </View>
                <View style={styles.slide3}>
                  <Image
                    source={require('../assets/Images/Product/prod-3.png')}
                    style={styles.dealImage}
                  />
                </View>
              </Swiper>
              <View style={styles.pos4}>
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

                <View style={styles.editiconbtn}>
                  <TouchableOpacity
                    onPress={onShare}>
                    <MaterialCommunityIcons name="share-variant" size={20} color={Color.black} />
                  </TouchableOpacity>
                </View>
                <View style={styles.editiconbtn}>
                  <TouchableOpacity
                    onPress={() => setHidePass2(!hidePass2)}>
                    <MaterialCommunityIcons
                      name={hidePass2 ? 'heart' : 'heart-outline'}
                      size={20}
                      color={Color.pink} />
                  </TouchableOpacity>
                </View>
                <View style={styles.editiconbtn}>
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('SaveProduct', {});
                    }}
                  >
                    <MaterialCommunityIcons name="wallet" size={20} color={Color.themeColor} />
                  </TouchableOpacity>
                </View>
                <View style={styles.editiconbtn}>
                  <TouchableOpacity
                    onPress={() => console.log("Pressed")}>
                    <MaterialCommunityIcons name="qrcode" size={20} color={Color.greybtn} />
                  </TouchableOpacity>
                </View>
                <View style={styles.editiconbtn}>
                  <TouchableOpacity
                    onPress={() => { toggleModal(); closePopover(); }}
                  >
                    <Image
                      source={require('../assets/Images/size-chart-icon.jpg')}
                      style={styles.tableicon}
                    />
                  </TouchableOpacity>
                </View>

              </Popover>

            </View>
            <View style={styles.TopContent}>
              <View style={styles.row}>
                <View style={styles.maintitlecontainer}>
                  <Text style={styles.maintitle}>
                    Plus Yellow Printed Below Knee Dress
                  </Text>
                  <Text style={styles.pricevalue}>₹ 299</Text>
                </View>

                <View style={styles.logoWrapper}>
                  <Image
                    source={require('../assets/Images/complogo.jpg')}
                    style={styles.compLogoImg}
                  />
                </View>
              </View>

              <View style={styles.textboxvontainer}>
                <View style={{ width: '48%' }}>
                  <Text style={styles.sizeText}>Select Color</Text>
                  <Dropdown
                    style={styles.Textbox}
                    containerStyle={styles.containerStyle}
                    // style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    data={colordata}
                    search={false}
                    maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder={!isColor ? 'Select item' : '...'}
                    searchPlaceholder="Search..."
                    value={color}
                    onFocus={() => setIsColor(true)}
                    onBlur={() => setIsColor(false)}
                    renderItem={renderItem}
                    onChange={item => {
                      setColor(item.value);
                      setIsColor(false);
                    }}
                  />
                </View>
                <View style={{ width: '48%' }}>
                  <View style={styles.alignSpace}>
                    <Text style={styles.sizeText}>Select Size</Text>
                  </View>
                  <Dropdown
                    style={styles.Textbox}
                    containerStyle={styles.containerStyle}
                    renderItem={renderItem}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    data={sizedata}
                    search={false}
                    maxHeight={200}
                    labelField="label"
                    valueField="value"
                    placeholder={!isSize ? 'Select item' : '...'}
                    searchPlaceholder="Search..."
                    value={Size}
                    onFocus={() => setIsSize(true)}
                    onBlur={() => setIsSize(false)}
                    onChange={item => {
                      setSize(item.value);
                      setIsSize(false);
                    }}
                  />
                </View>
              </View>



              <View style={styles.flex1}>
                <Modal isVisible={sizeModalVisible}>
                  <View style={styles.bgModal}>
                    <TouchableOpacity
                      style={styles.posclose}
                      onPress={toggleModal}>
                      <AntDesign
                        name="closecircle"
                        size={24}
                        color={Color.black}
                      />
                    </TouchableOpacity>
                    <Text style={styles.ModalTitle}>Size Table</Text>
                    <Image
                      source={require('../assets/Images/TshirtSize.png')}
                      style={styles.tshirtsize}
                    />
                    <View>
                      <View style={styles.TableRow}>
                        <Text style={styles.HeadTitle}>SIZE</Text>
                        <Text style={styles.HeadTitle1}>SHOULDER</Text>
                        <Text style={styles.HeadTitle}>CHEST</Text>
                        <Text style={styles.HeadTitle}>LENGTH</Text>
                      </View>
                      <View style={styles.TableBody}>
                        <Text style={styles.BodyTitle}>S</Text>
                        <Text style={styles.BodyTitle1}>18”</Text>
                        <Text style={styles.BodyTitle}>38” </Text>
                        <Text style={styles.BodyTitle}>27” </Text>
                      </View>
                      <View style={[styles.TableBody, styles.bgTable]}>
                        <Text style={styles.BodyTitle}>M</Text>
                        <Text style={styles.BodyTitle1}>20”</Text>
                        <Text style={styles.BodyTitle}>25” </Text>
                        <Text style={styles.BodyTitle}>35” </Text>
                      </View>
                      <View style={styles.TableBody}>
                        <Text style={styles.BodyTitle}>L</Text>
                        <Text style={styles.BodyTitle1}>11”</Text>
                        <Text style={styles.BodyTitle}>25” </Text>
                        <Text style={styles.BodyTitle}>11” </Text>
                      </View>
                      <View style={[styles.TableBody, styles.bgTable]}>
                        <Text style={styles.BodyTitle}>XL</Text>
                        <Text style={styles.BodyTitle1}>20”</Text>
                        <Text style={styles.BodyTitle}>28” </Text>
                        <Text style={styles.BodyTitle}>21” </Text>
                      </View>
                      <View style={styles.TableBody}>
                        <Text style={styles.BodyTitle}>XXL</Text>
                        <Text style={styles.BodyTitle1}>15”</Text>
                        <Text style={styles.BodyTitle}>17” </Text>
                        <Text style={styles.BodyTitle}>05” </Text>
                      </View>
                    </View>
                  </View>
                </Modal>
              </View>
            </View>

            <View style={styles.btnMaincontainer}>
              <View style={styles.btncontainer}>
                <HorizontalButton
                  title={'Wishlist'}
                  height={85}
                  icon={hearthidePass ? 'heart-outline' : 'heart'}
                  backgroundColor={hearthidePass ? Color.white : Color.pink}
                  color={hearthidePass ? Color.pink : Color.white}
                  onPress={() => setheartHidePass(!hearthidePass)}
                />
              </View>
              <View style={styles.btncontainer}>
                <HorizontalButton
                  title={'Add to Wardrobe'}
                  height={85}
                  icon={wallethidePass ? 'wallet' : 'wallet'}
                  backgroundColor={wallethidePass ? Color.white : Color.themeColor}
                  color={wallethidePass ? Color.themeColor : Color.white}
                  onPress={() => setwalletHidePass(!wallethidePass)}
                />
              </View>
              <View style={styles.btncontainer}>
                <HorizontalButton
                  title={'Share'}
                  height={85}
                  icon={sharehidePass ? 'share-variant' : 'share-variant'}
                  backgroundColor={sharehidePass ? Color.white : Color.greybtn}
                  color={sharehidePass ? Color.greybtn : Color.white}
                  onPress={onShare}
                />
              </View>
              <View style={styles.btncontainer}>
                <HorizontalButton
                  title={'Visit to website'}
                  height={85}
                  icon={webhidePass ? 'web' : 'web'}
                  backgroundColor={webhidePass ? Color.white : Color.themeblue}
                  color={webhidePass ? Color.themeblue : Color.white}
                  onPress={() => setwebHidePass(!webhidePass)}
                />
              </View>
            </View>

            <View>
              <Surface style={styles.surface}>
                <List.Section style={styles.bgExpandBox}>
                  <View>
                    <List.Accordion
                      title="Details"
                      style={[styles.ExpandBox, styles.mb10]}
                      titleStyle={styles.ExpandTitle}>
                      <View style={styles.center1}>
                        <Swiper
                          style={styles.wrapper1}
                          index={0}
                          showsPagination={true}
                          activeDotColor="yellow"
                          automaticallyAdjustContentInsets={true}
                          scrollsToTop={true}
                          dotStyle={{
                            width: 10,
                            height: 10,
                            borderRadius: 15,
                            marginHorizontal: 10,
                            padding: 0,
                            margin: 0,
                          }}>
                          <View style={styles.slide1}>
                            <Image
                              source={require('../assets/Images/Product/prod-1.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                          <View style={styles.slide2}>
                            <Image
                              source={require('../assets/Images/Product/prod-2.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                          <View style={styles.slide3}>
                            <Image
                              source={require('../assets/Images/Product/prod-3.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                        </Swiper>
                      </View>
                      <View style={styles.DescWrapper}>
                        <Text style={styles.DetailParagraph}>
                          The Nike Air Max 270 React ENG combines a full-length
                          React foam midsole with a 270 Max Air unit for
                          unrivaled comfort and a striking visual experience.The
                          Nike Air Max 270 React ENG combines a full-length
                          React foam midsole with a 270 Max Air unit for
                          unrivaled comfort and a striking visual experience.
                        </Text>
                      </View>
                      <View style={{ paddingBottom: 10 }}>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Know more"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.KnowMoreWraper}>
                              <View style={styles.KnowMoreRow}>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know3.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Bio Cottonnn
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know2.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Sustainable Textiles
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know1.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Green Washes
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                              </View>
                            </View>
                          </List.Accordion>
                        </View>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Read further"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.ExploreWraper}>
                              <View style={styles.KnowMoreRow}>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/pdf.png')}
                                    style={styles.ReadMoreimg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Organic CottonBlog
                                  </Text>
                                </View>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/pdf.png')}
                                    style={styles.ReadMoreimg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Sustainability report
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </List.Accordion>
                        </View>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Explore further"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.AllLinksWrapper}>
                              <View style={styles.Link}>
                                <Pressable
                                  onPress={() =>
                                    Linking.openURL('https://www.biocotton.com')
                                  }>
                                  <Text style={styles.LinkCopy}>
                                    www.biocotton.com
                                  </Text>
                                </Pressable>
                                <TouchableOpacity
                                  onPress={onToggleSnackBar}
                                  style={styles.CopiedIcon}>
                                  <MaterialIcons
                                    name="content-copy"
                                    size={22}
                                    color={Color.white}
                                  />
                                </TouchableOpacity>
                              </View>
                              <View style={styles.Link}>
                                <Pressable
                                  onPress={() =>
                                    Linking.openURL(
                                      'https://www.oeko-tex.com/en/',
                                    )
                                  }>
                                  <Text style={styles.LinkCopy}>
                                    www.okotex.com
                                  </Text>
                                </Pressable>
                                <Card
                                  onPress={onToggleSnackBar}
                                  style={styles.CopiedIcon}>
                                  <MaterialIcons
                                    name="content-copy"
                                    size={22}
                                    color={Color.white}
                                  />
                                </Card>
                              </View>
                            </View>
                          </List.Accordion>
                        </View>

                      </View>
                    </List.Accordion>
                    <List.Accordion
                      title="Material"
                      style={[styles.ExpandBox, styles.mb10]}
                      titleStyle={styles.ExpandTitle}>
                      <View style={styles.center1}>
                        <Swiper
                          style={styles.wrapper1}
                          index={0}
                          showsPagination={true}
                          activeDotColor="yellow"
                          automaticallyAdjustContentInsets={true}
                          scrollsToTop={true}
                          dotStyle={{
                            width: 10,
                            height: 10,
                            borderRadius: 15,
                            marginHorizontal: 10,
                            padding: 0,
                            margin: 0,
                          }}>
                          <View style={styles.slide1}>
                            <Image
                              source={require('../assets/Images/Product/prod-1.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                          <View style={styles.slide2}>
                            <Image
                              source={require('../assets/Images/Product/prod-2.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                          <View style={styles.slide3}>
                            <Image
                              source={require('../assets/Images/Product/prod-3.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                        </Swiper>
                      </View>
                      <View style={styles.DescWrapper}>
                        <Text style={styles.DetailParagraph}>
                          The Nike Air Max 270 React ENG combines a full-length
                          React foam midsole with a 270 Max Air unit for
                          unrivaled comfort and a striking visual experience.The
                          Nike Air Max 270 React ENG combines a full-length
                          React foam midsole with a 270 Max Air unit for
                          unrivaled comfort and a striking visual experience.
                        </Text>
                      </View>
                      <View style={{ paddingBottom: 10 }}>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Know more"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.KnowMoreWraper}>
                              <View style={styles.KnowMoreRow}>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know3.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Bio Cottonnn
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know2.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Sustainable Textiles
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know1.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Green Washes
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                              </View>
                            </View>
                          </List.Accordion>
                        </View>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Read further"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.ExploreWraper}>
                              <View style={styles.KnowMoreRow}>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/pdf.png')}
                                    style={styles.ReadMoreimg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Organic CottonBlog
                                  </Text>
                                </View>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/pdf.png')}
                                    style={styles.ReadMoreimg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Sustainability report
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </List.Accordion>
                        </View>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Explore further"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.AllLinksWrapper}>
                              <View style={styles.Link}>
                                <Pressable
                                  onPress={() =>
                                    Linking.openURL('https://www.biocotton.com')
                                  }>
                                  <Text style={styles.LinkCopy}>
                                    www.biocotton.com
                                  </Text>
                                </Pressable>
                                <TouchableOpacity
                                  onPress={onToggleSnackBar}
                                  style={styles.CopiedIcon}>
                                  <MaterialIcons
                                    name="content-copy"
                                    size={22}
                                    color={Color.white}
                                  />
                                </TouchableOpacity>
                              </View>
                              <View style={styles.Link}>
                                <Pressable
                                  onPress={() =>
                                    Linking.openURL(
                                      'https://www.oeko-tex.com/en/',
                                    )
                                  }>
                                  <Text style={styles.LinkCopy}>
                                    www.okotex.com
                                  </Text>
                                </Pressable>
                                <Card
                                  onPress={onToggleSnackBar}
                                  style={styles.CopiedIcon}>
                                  <MaterialIcons
                                    name="content-copy"
                                    size={22}
                                    color={Color.white}
                                  />
                                </Card>
                              </View>
                            </View>
                          </List.Accordion>
                        </View>


                      </View>
                    </List.Accordion>
                    <List.Accordion
                      title="Sustainability"
                      style={[styles.ExpandBox, styles.mb10]}
                      titleStyle={styles.ExpandTitle}>
                      <View style={styles.center1}>
                        <Swiper
                          style={styles.wrapper1}
                          index={0}
                          showsPagination={true}
                          activeDotColor="yellow"
                          automaticallyAdjustContentInsets={true}
                          scrollsToTop={true}
                          dotStyle={{
                            width: 10,
                            height: 10,
                            borderRadius: 15,
                            marginHorizontal: 10,
                            padding: 0,
                            margin: 0,
                          }}>
                          <View style={styles.slide1}>
                            <Image
                              source={require('../assets/Images/Product/prod-1.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                          <View style={styles.slide2}>
                            <Image
                              source={require('../assets/Images/Product/prod-2.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                          <View style={styles.slide3}>
                            <Image
                              source={require('../assets/Images/Product/prod-3.png')}
                              style={styles.dealImage1}
                            />
                          </View>
                        </Swiper>
                      </View>
                      <View style={styles.DescWrapper}>
                        <Text style={styles.DetailParagraph}>
                          The Nike Air Max 270 React ENG combines a full-length
                          React foam midsole with a 270 Max Air unit for
                          unrivaled comfort and a striking visual experience.The
                          Nike Air Max 270 React ENG combines a full-length
                          React foam midsole with a 270 Max Air unit for
                          unrivaled comfort and a striking visual experience.
                        </Text>
                      </View>
                      <View style={{ paddingBottom: 10 }}>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Know more"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.KnowMoreWraper}>
                              <View style={styles.KnowMoreRow}>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know3.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Bio Cottonnn
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know2.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Sustainable Textiles
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/Know1.png')}
                                    style={styles.KnowMoreImg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Green Washes
                                  </Text>
                                  <TouchableOpacity
                                    style={styles.YoutubeModal}
                                    onPress={GreenWashesModal}>
                                    <Ionicons
                                      name="ios-logo-youtube"
                                      size={35}
                                      color="#FF0000"
                                    />
                                  </TouchableOpacity>
                                </View>
                                <VideoPlayerModal
                                  visible={isGreenWashesModal}
                                  onPressclose={GreenWashesModal}
                                  videoId={'iee2TATGMyI'}
                                  play={playing}
                                  onChangeState={onStateChange}
                                />
                              </View>
                            </View>
                          </List.Accordion>
                        </View>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Read further"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.ExploreWraper}>
                              <View style={styles.KnowMoreRow}>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/pdf.png')}
                                    style={styles.ReadMoreimg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Organic CottonBlog
                                  </Text>
                                </View>
                                <View style={styles.width50}>
                                  <Image
                                    source={require('../assets/Images/pdf.png')}
                                    style={styles.ReadMoreimg}
                                  />
                                  <Text style={styles.KnowMoreTitle}>
                                    Sustainability report
                                  </Text>
                                </View>
                              </View>
                            </View>
                          </List.Accordion>
                        </View>
                        <View style={styles.mb10}>
                          <List.Accordion
                            title="Explore further"
                            style={styles.ExpandSubBox}
                            titleStyle={styles.ExpandSubTitle}>
                            <View style={styles.AllLinksWrapper}>
                              <View style={styles.Link}>
                                <Pressable
                                  onPress={() =>
                                    Linking.openURL('https://www.biocotton.com')
                                  }>
                                  <Text style={styles.LinkCopy}>
                                    www.biocotton.com
                                  </Text>
                                </Pressable>
                                <TouchableOpacity
                                  onPress={onToggleSnackBar}
                                  style={styles.CopiedIcon}>
                                  <MaterialIcons
                                    name="content-copy"
                                    size={22}
                                    color={Color.white}
                                  />
                                </TouchableOpacity>
                              </View>
                              <View style={styles.Link}>
                                <Pressable
                                  onPress={() =>
                                    Linking.openURL(
                                      'https://www.oeko-tex.com/en/',
                                    )
                                  }>
                                  <Text style={styles.LinkCopy}>
                                    www.okotex.com
                                  </Text>
                                </Pressable>
                                <Card
                                  onPress={onToggleSnackBar}
                                  style={styles.CopiedIcon}>
                                  <MaterialIcons
                                    name="content-copy"
                                    size={22}
                                    color={Color.white}
                                  />
                                </Card>
                              </View>
                            </View>
                          </List.Accordion>
                        </View>


                      </View>
                    </List.Accordion>
                  </View>
                  <View>
                    <View style={styles.mb10}>
                      <List.Accordion
                        title="Certificates"
                        style={styles.ExpandBox}
                        titleStyle={styles.ExpandTitle}>
                        <View style={styles.CertyWraper}>
                          <View style={styles.CertyRow}>
                            <Ripple
                              rippleContainerBorderRadius={15}
                              style={styles.CertyImgBox}
                              onPress={() => { opencertificate(); }}
                            >
                              <Image
                                source={require('../assets/Images/C1.png')}
                                style={styles.CertyImg}
                              />
                            </Ripple>
                            <Ripple
                              onPress={() => { opencertificate(); }}
                              rippleContainerBorderRadius={15}
                              style={styles.CertyImgBox}>
                              <Image
                                source={require('../assets/Images/C2.png')}
                                style={styles.CertyImg}
                              />
                            </Ripple>
                          </View>
                          <View style={styles.CertyRow}>
                            <Ripple
                              onPress={() => { opencertificate(); }}
                              rippleContainerBorderRadius={15}
                              style={styles.CertyImgBox}>
                              <Image
                                source={require('../assets/Images/C3.png')}
                                style={styles.CertyImg}
                              />
                            </Ripple>
                          </View>
                        </View>
                        <Modal isVisible={iscertificate}>
                          <View style={styles.certificatemodal}>
                            <TouchableOpacity
                              style={styles.posclose}
                              onPress={opencertificate}>
                              <AntDesign
                                name="closecircle"
                                size={24}
                                color={Color.black}
                              />
                            </TouchableOpacity>
                            <View>
                              <Image
                                source={require('../assets/Images/C3.png')}
                                style={styles.CertyImg}
                              />
                            </View>
                            <View style={styles.btnrow}>
                              <View style={styles.modalbtn}>
                                <LeftIconButton
                                  title={'View The Document'}
                                  icon2={'file-document'}
                                  color={Color.white}
                                  backgroundColor={Color.themeblue}
                                />
                              </View>
                              <View style={styles.modalbtn}>
                                <LeftIconButton
                                  title={'The Visit Certificate'}
                                  icon2={'earth'}
                                  color={Color.white}
                                  backgroundColor={Color.themepink}
                                />
                              </View>

                            </View>
                          </View>
                        </Modal>
                      </List.Accordion>
                    </View>
                    <View style={styles.mb10}>
                      <List.Accordion
                        title="Made in"
                        style={styles.ExpandBox}
                        titleStyle={styles.ExpandTitle}>
                        <View style={styles.MadeInWraper}>
                          <View style={styles.madeRow}>
                            <View style={styles.flexStart}>
                              <Text
                                style={{
                                  fontSize: 14,
                                }}>
                                Made in :
                              </Text>
                            </View>
                            <View style={styles.flexEnd}>
                              <View style={styles.flagRow}>
                                <Image
                                  source={require('../assets/Images/china.png')}
                                  style={styles.FlagImg}
                                />
                                <Text
                                  style={{
                                    fontSize: 14,
                                  }}>
                                  China
                                </Text>
                              </View>
                            </View>
                          </View>

                          <View style={styles.SecondBox}>
                            <View style={styles.flexStart}>
                              <Text
                                style={{
                                  fontSize: 14,
                                }}>
                                Distance Travell
                              </Text>
                            </View>
                            <View style={styles.CenterFlags}>
                              <Image
                                source={require('../assets/Images/china.png')}
                                style={styles.CenterFlagLeft}
                              />
                              <FontAwesome
                                name="arrows-h"
                                size={20}
                                color="black"
                                style={styles.IconFlags}
                              />
                              <Image
                                source={require('../assets/Images/canada.png')}
                                style={styles.CenterFlagRight}
                              />
                            </View>
                            <View style={styles.flexEnd}>
                              <View style={styles.flagRow}>
                                <Text
                                  style={{
                                    fontSize: 14,
                                  }}>
                                  300 km
                                </Text>
                              </View>
                            </View>
                          </View>
                        </View>
                      </List.Accordion>
                    </View>
                    
                  </View>
                </List.Section>
              </Surface>
            </View>
            <View style={styles.similarItemWrapper}>
              <View style={styles.alignSpace}>
                <Text style={styles.sizeText}>Related Products</Text>
                <TouchableOpacity>
                  <Text style={styles.linkText}>See More</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.SimilarData}>
                <FlatList
                  horizontal={true}
                  showsVerticalScrollIndicator={true}
                  showsHorizontalScrollIndicator={true}
                  keyboardDismissMode={'on-drag'}
                  data={ProductData}
                  renderItem={({ item }) => (
                    <ProductItem item={item} onPressProduct={onCardClick} />
                  )}
                  keyExtractor={({ item }, index) => index.toString()}
                />
              </View>
            </View>
            <View style={styles.alignSpace2}>
              <View style={styles.buttonContainer}>
                <LeftIconButton
                  title={'Contact the company'}
                  color={Color.white}
                  backgroundColor={Color.themeColor}
                  onPress={Complaintheproduct}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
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
    alignItems:'center',
  },
  text: {
    fontSize: 20,
    fontFamily: 'Poppins-Medium',
    color: Color.black,
    lineHeight: 27,
  },
  certificatemodal: {
    backgroundColor: Color.white,
    padding: 10,
    borderRadius: 15,
    alignItems: 'center',
  },
  tableicon: {
    height: 30,
    width: 25,
    borderRadius: 50,
  },
  editiconbtn: {
    height: 40,
    width: 40,
    borderRadius: 50,
    backgroundColor: Color.white,
    marginVertical: 5,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  btncontainer: {
    marginBottom: 6,
    marginTop: 6,
  },
  arrow: {
    borderTopColor: 'transparent',
  },
  content: {
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pos4: {
    position: 'absolute',
    top: 10,
    right: 20,
    backgroundColor: 'white',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
  },
  containerStyle: {
    marginTop: 5,
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  item: {
    borderBottomColor: Color.greybtn,
    borderBottomWidth: 0.5,
  },
  textItem: {
    fontSize: 16,
    marginVertical: 12,
    paddingHorizontal: 10,
  },

  selectedTextStyle: {
    color: Color.black,
  },

  textboxvontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  Textbox: {
    marginTop: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    color: Color.black,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 20,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    paddingTop: 4,
    paddingBottom: 4,
    // width: '48%',
    color: Color.black,
  },
  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    width: '80%',
  },
  alignSpace2: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 0,
  },
  CertyImg: {
    height: 100,
    borderRadius: 5,
    width: 100,
    marginTop: 3,
    resizeMode: 'contain',
    marginRight: 5,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  CertyImgBox: {
    width: '45%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.white,
    borderRadius: 15,
    marginBottom: 15,
    marginRight: 12,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  CertyWraper: {
    marginHorizontal: 25,
    marginTop: 15,
  },
  CertyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',

  },
  detergentimg: {
    height: 136,
    width: 242,
  },
  youtubeicon: {
    position: 'absolute',
    top: '30%',
    left: '45%',
    opacity: 0.6,
  },
  detergenttext: {
    fontSize: SIZES.font16,
    color: Color.black,
    textAlign: 'center',
    marginTop: 10,
  },
  aboutcontainer: {
    backgroundColor: Color.white,
    // marginHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    alignItems: 'center',
    elevation: 3,
  },
  laundryicon: {
    position: 'absolute',
    top: 25,
    left: 25,
    opacity: 0.6,
  },
  laundryRow: {
    flexDirection: 'row',
    marginTop: 0,
    justifyContent: 'space-between',
  },
  SecondBox: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 7,
    elevation: 2,
  },
  MadeInWraper: {
    marginHorizontal: 25,
    marginTop: 10,
    marginBottom: 3,
  },
  madeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 7,
    elevation: 2,
    marginBottom: 2,
  },
  CenterFlagLeft: {
    height: 25,
    borderRadius: 5,
    width: 25,
    marginTop: 3,
    resizeMode: 'cover',
  },
  CenterFlagRight: {
    height: 33,
    borderRadius: 5,
    width: 33,
    marginTop: 3,
    resizeMode: 'contain',
    marginHorizontal: 10,
  },
  CenterFlags: {
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  laundryimgBox: {
    width: '48%',
    height: 120,
    textAlign: 'center',
    paddingVertical: 17,
    alignItems: 'center',
    backgroundColor: Color.white,
    borderRadius: 7,
    elevation: 3,
    marginBottom: 13,
  },
  laundryimg: {
    height: 85,
    borderRadius: 5,
    width: 85,
    marginTop: 3,
    resizeMode: 'contain',
    // marginRight: 5,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  laundrytext: {
    fontSize: 18,
    marginBottom: 3,
    paddingHorizontal: 5,
  },
  homelaundrycontainer: {
    paddingHorizontal: 25,
    marginTop: 15,
  },
  flagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  flexEnd: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ExpandTitle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: Color.black,
  },
  FlagImg: {
    height: 25,
    borderRadius: 5,
    width: 25,
    marginTop: 3,
    resizeMode: 'cover',
    marginRight: 10,
  },
  ExpandSubBox: {
    backgroundColor: '#fdfdfd',
    borderRadius: 10,
    marginHorizontal: 20,

    paddingVertical: 0,
    shadowColor: Color.black,
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 1 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 10 : 4,
    elevation: Platform.OS === 'android' ? 1 : 0,
  },
  posclose1: {
    position: 'absolute',
    bottom: '60%',
    right: 10,
    zIndex: 100,
  },
  ExploreWraper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 15,
    marginVertical: 20,
  },
  ReadMoreimg: {
    height: 80,
    borderRadius: 5,
    width: 84,
    marginTop: 3,
    resizeMode: 'contain',
    marginRight: 5,
    marginBottom: 10,
  },
  CopiedIcon: {
    backgroundColor: '#05A473',
    height: 40,
    borderRadius: 50,
    padding: 9,
    width: 40,
  },
  LinkCopy: {
    fontSize: SIZES.font16,
    color: Color.link,
    marginRight: 15,
    marginLeft: 18,
    textDecorationLine: 'underline',
    marginTop: 5,
    // width: 275,
  },
  KnowMoreWraper: {
    marginRight: 10,
    marginLeft: 15,
    marginTop: 0,
    marginBottom: 10,
  },
  width50: {
    width: '46%',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  KnowMoreImg: {
    height: 130,
    borderRadius: 5,
    width: 160,
    marginTop: 3,
    resizeMode: 'contain',
    marginRight: 5,
    marginBottom: 0,
  },
  KnowMoreTitle: {
    fontSize: SIZES.font14,
    color: Color.black,
    marginVertical: 0,
  },
  YoutubeModal: {
    position: 'absolute',
    top: 50,
    left: '38%',
  },
  AllLinksWrapper: {
    marginHorizontal: 20,
    marginBottom: 0,
    marginTop: 18,
  },
  Link: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 13,
  },
  KnowMoreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  ExpandSubTitle: {
    color: Color.black,
    fontSize: SIZES.font14,
  },
  DetailParagraph: {
    fontSize: SIZES.font14,
    color: Color.black,
  },
  DescWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 15,
    marginVertical: 15,
  },
  dealImage1: {
    width: '100%',
    height: 230,
    marginTop: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    resizeMode: 'contain',
    borderRadius: 5,
  },
  wrapper1: {
    marginTop: 4,
    height: 240,
  },
  surface: {
    marginTop: 0,
    backgroundColor: '#F2F2F2',
  },
  center1: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  ExpandTitle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: Color.black,
  },
  mb10: {
    marginBottom: 8,
  },
  ExpandBox: {
    backgroundColor: Color.white,
    borderRadius: 10,
    marginHorizontal: 15,
    padding: 3,
    color: Color.black,
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
  similarItemWrapper: {
    marginTop: 0,
    marginHorizontal: 10,
  },
  btnMaincontainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 10,
    marginBottom: 10,
  },
  btncontainer: {
    width: '21%',
    marginHorizontal: 8,
  },
  compLogoImg: {
    height: 80,
    width: 80,
    borderRadius: 15,
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
  },
  logoWrapper: {
    borderRadius: 20,
    width: '30%',
    marginTop: 0,
    marginHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
  },
  maintitlecontainer: {
    width: '75%',
  },
  pricevalue: {
    color: '#BE0000',
    fontSize: SIZES.font20,
    fontFamily: 'Poppins-Bold',
  },
  maintitle: {
    color: Color.black,
    fontSize: 16,
    width: '95%',
    fontFamily: 'Poppins-Medium',
  },
  TopContent: {
    marginTop: SIZES.namemargin,
    marginHorizontal: 10,
  },
  pagemargin: {
    paddingHorizontal: 15,
  },
  // Modal
  posclose: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  HeadTitle: {
    color: Color.white,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    marginBottom: 0,
    width: 83,
    textAlign: 'center',
  },
  BodyTitle: {
    color: Color.black,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    marginBottom: 0,
    width: 83,
    textAlign: 'center',
    paddingVertical: 7,
    alignContent: 'center',
    justifyContent: 'center',
  },
  BodyTitle1: {
    width: 95,
    color: Color.black,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    marginBottom: 0,
    textAlign: 'center',
    paddingVertical: 7,
    alignContent: 'center',
    justifyContent: 'center',
  },
  HeadTitle1: {
    width: 95,
    color: Color.white,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    marginBottom: 0,
    textAlign: 'center',
  },
  TableRow: {
    flexDirection: 'row',
    marginTop: 15,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: 4,
  },
  TableBody: {
    flexDirection: 'row',
    marginTop: 8,
    textAlign: 'center',
    paddingVertical: 3,
  },
  tshirtsize: {
    width: 210,
    height: 210,
    resizeMode: 'contain',
  },
  ModalTitle: {
    color: Color.black,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    marginBottom: 20,
  },
  bgModal: {
    backgroundColor: 'white',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 10,
    height: 620,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  // end Modal
  alignSpace: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
  },
  roundBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.white,

    height: 46,
    width: 46,
    borderRadius: 50,
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 4,
    marginRight: 10,
  },
  ActiveBackground: {
    backgroundColor: '#00D393',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    height: 47,
    width: 47,
    borderRadius: 50,
    color: 'red',
    elevation: 4,
    // marginRight: 10,
  },
  sizeboxes: {
    paddingHorizontal: 8,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkText: {
    color: Color.link,
    fontFamily: 'Poppins-Medium',
    textDecorationLine: 'underline',
    fontSize: 16,
  },
  sizeWrapper: {
    marginTop: SIZES.radius,
  },
  flex1: {
    flex: 1,
  },
  ColorRedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.ColorRedBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: Color.ColorRedBox,
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorYellowBox: {
    backgroundColor: Color.ColorYellowBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Color.ColorYellowBox,
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorGrayBox: {
    backgroundColor: Color.ColorGrayBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorBlackBox: {
    backgroundColor: Color.ColorBlackBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorBlueBox: {
    backgroundColor: Color.ColorBlueBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ColorWhiteBox: {
    backgroundColor: Color.ColorWhiteBox,
    height: 40,
    width: 40,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#BDC9D3',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 1.62,
    elevation: 2,
  },
  ActiveBorder: {
    marginRight: 0,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 30,
    height: 46,
    width: 46,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  colormargin: {
    marginRight: 10,
  },
  Colorsboxes: {
    paddingHorizontal: 8,
    marginVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent:'space-around',
  },
  sizeText: {
    color: Color.black,
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
  },
  tableText: {
    color: Color.themeblue,
    fontSize: 13,
    textDecorationLine: 'underline',
    fontFamily: 'Poppins-Medium',
  },
  ColorsWrapper: {
    marginTop: SIZES.radius,
  },
  bgqrbox: {
    backgroundColor: Color.white,
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 50,
    width: 50,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4.65,
    elevation: 7,
  },
  container: {
    flex: 1,
  },
  TopContent: {
    marginTop: SIZES.namemargin,
    marginHorizontal: 10,
  },
  searchBarView: {
    marginHorizontal: 13,
    marginVertical: 12,
  },
  dealImage: {
    width: '100%',
    height: 350,
    marginTop: 0,
    alignSelf: 'center',
    justifyContent: 'center',
    resizeMode: 'contain',
    borderRadius: 5,
  },
  wrapper: {
    marginTop: 4,
    height: 360,
  },
});

export default Product_Detail;
