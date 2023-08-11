import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    SearchBar,
    TextInput,
    Dimensions,
    Share,
    RefreshControl,
    Platform
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import moment from 'moment';
// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
// components
import {
    LeftIconButton,
    RightIconButton,
    TextButton,
    RoundIconButton,
} from '../../components/Button';
import { MyReminderItem } from '../../components/SavedProductItem';
import { ScanHistoryItem } from '../../components/ScanHistoryItem';
import Fabbutton from '../../components/Fabbutton';

import { Dropdown } from 'react-native-element-dropdown';
import DatePicker from 'react-native-neat-date-picker';
import Swiper from 'react-native-swiper';
import { Badge, Modal, Button, List } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover, PopoverController } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, mobileView, Shadow, SIZES } from '../../constants/Constants';
import config from '../../../config';
import { useSelector } from 'react-redux'
import Loader from '../../components/Loader';
import { deletemystuff, getMystuffByID } from '../../app/Api/MyStuffApi/api';

const DEVICE_WIDTH = Dimensions.get(`window`).width;


const data = [
    { label: '$', value: '1' },
    { label: '₹', value: '2' },
    { label: '£', value: '3' },
];


const SaveProduct = ({ navigation, route }) => {
    const [ProductID, setProductID] = useState(route.params.ProductId);
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    console.log('Productid', ProductID)
    const backButtonClick = () => {
        navigation.goBack()
    }
    const [OnScanProductDetail, setOnScanProductDetail] = useState(route.params.ProductDetail);
    console.log('OnScanProductDetails', OnScanProductDetail)
    useEffect(() => {
        GetProductDetlis(ProductID);
        const unsubscribe = navigation.addListener('focus', () => {
            GetProductDetlis(ProductID);
        });
        return unsubscribe;
    }, []);
    const [onChangeNumber] = React.useState(null);
    // Dropdown
    const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const renderLabel = () => {
        if (value || isFocus) {
            return (
                <Text style={[styles.label, isFocus && { color: 'blue' }]}>
                    Dropdown label
                </Text>
            );
        }
        return null;
    };
    // EndDropdown

    // modal
    const [deletevisible, setdeletevisible] = React.useState(false);
    const showModal = () => {
        setTimeout(
            () => {
                setdeletevisible(true)
            },
            Platform.OS === 'ios' ? 300 : 0,
        );
    };
    const hideModal = () => setdeletevisible(false);
    const containerStyle = {
        backgroundColor: 'white',
        marginHorizontal: 10,
        alignItems: "center",
        borderRadius: 10,
        width: mobileView ? '90%' : 400,
        alignSelf:'center',
    };
    //   endmodal

    // DatePicker
    const [DateObj, setDate] = React.useState(
        moment(new Date()).format('YYYY-MM-DD'),
    );
    const [isModalVisible, setModalVisible] = useState(false);
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };
    const [showDatePicker, setShowDatePicker] = useState(false);

    const openDatePicker = () => {
        setShowDatePicker(true);
    };

    const onCancel = () => {
        setShowDatePicker(false);
    };

    const onConfirm = date => {
        setDate(moment(date).format('YYYY-MM-DD'));
        setShowDatePicker(false);
        console.log(date.getDate());
    };
    // End DatePicker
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
    const [ProductDetails, setProductDetails] = useState(null)
    const [viewLoading, setViewLoading] = useState(false);
    const [isRefresh, SetIsRefresh] = useState(false)

    const GetProductDetlis = (ProductIDObj) => {
        if (ProductIDObj != null && ProductIDObj != "" && ProductIDObj != "undefined") {
            setViewLoading(true);
            if (user !== null && user !== "" && user !== undefined) {
                console.log("user=>", user?.id)
                getMystuffByID(user?.id, ProductIDObj, auth0Tokeninfo?.accessToken)
                    .then((res) => {
                        console.log("resStuffDetalis=>", res.data)
                        setViewLoading(false);
                        setProductDetails(res.data)
                        SetIsRefresh(false)
                    })
                    .catch((err) => {
                        console.log(err)
                        SetIsRefresh(false)
                    })
            }
            else {
                setViewLoading(false);
                SetIsRefresh(false)
            }
        }

    }
    const onRefresh = React.useCallback(() => {
        SetIsRefresh(true)
        GetProductDetlis(ProductID)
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
                <View>
                    <View style={styles.header}>
                        <Ripple
                            style={styles.backarrow}
                            onPress={backButtonClick}>
                            <AntDesign name="arrowleft" size={21} color={Color.black} />
                        </Ripple>
                        <View style={styles.icontext}>
                            <Text style={styles.headertext}>Save to my wardrobe</Text>
                        </View>
                        <View style={styles.searchicons}>
                            <TouchableOpacity></TouchableOpacity>
                        </View>

                    </View>
                    <View>
                        <View >
                            <View style={styles.subcontainer}>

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
                                            source={require('../../assets/Images/Product/prod-1.png')}
                                            style={styles.ProductImage}
                                        />
                                    </View>
                                    <View style={styles.slide2}>
                                        <Image
                                            source={require('../../assets/Images/Product/prod-2.png')}
                                            style={styles.ProductImage}
                                        />
                                    </View>
                                    <View style={styles.slide3}>
                                        <Image
                                            source={require('../../assets/Images/Product/prod-3.png')}
                                            style={styles.ProductImage}
                                        />
                                    </View>
                                </Swiper>
                                <View style={styles.pos4}>
                                    <RoundIconButton
                                        icon={'camera'}
                                        color={'black'}
                                    />
                                </View>
                            </View>

                            <View style={styles.ColInput}>
                                <Text style={styles.labelInput}>Name</Text>
                                <View style={styles.center}>
                                    <View style={styles.rowtextinput}>
                                        <TextInput
                                            onChangeText={onChangeNumber}
                                            placeholder="Plus Yellow Printed Shirt"
                                            style={styles.categorytextbox}
                                        />
                                        <TouchableOpacity style={styles.qrcodeIcon}
                                            onPress={() => {
                                                showModal();
                                            }}
                                        >
                                            <Image
                                                source={require('../../assets/Images/qr.png')}
                                                style={styles.qrimage}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.ColInput}>
                                <Text style={styles.labelInput}>Category</Text>
                                <View style={styles.center}>
                                    <View style={styles.rowtextinput}>
                                        <TextInput
                                            onChangeText={onChangeNumber}
                                            placeholder="Enter Category Name"
                                            style={styles.categorytextbox}
                                        />
                                        <TouchableOpacity style={styles.categoryIcon}
                                            onPress={() => {
                                                navigation.push('MyCategory', {});
                                            }}
                                        >
                                            <AntDesign name="copy1" size={20} color="white" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.ColInput}>
                                <Text style={styles.labelInput}>Remark</Text>

                                <View style={styles.center}>
                                    <TextInput
                                        multiline={true}
                                        numberOfLines={4}
                                        style={styles.textArea}
                                        underlineColorAndroid="transparent"
                                        placeholder="Enter Text Here..."
                                        placeholderTextColor="grey"
                                    />
                                </View>
                            </View>
                            <View style={styles.ColInput}>
                                <Text style={styles.labelInput}>Price</Text>
                                <List.Accordion
                                    style={styles.Textbox}
                                    titleStyle={styles.MainTitle}
                                    title="Price"
                                >
                                    <View style={styles.listextboxcontainer}>
                                        <View style={styles.textboxrow}>
                                            <View style={styles.listtextboxcontainer}>
                                                <TextInput
                                                    placeholder="26.66"
                                                    style={styles.listtextbox}

                                                />
                                            </View>
                                            <View style={styles.listtextboxcontainer}>

                                                <Dropdown
                                                    style={styles.dropdowntextbox}
                                                    placeholderStyle={styles.placeholderStyle}
                                                    selectedTextStyle={styles.selectedTextStyle}
                                                    inputSearchStyle={styles.inputSearchStyle}
                                                    iconStyle={styles.iconStyle}
                                                    data={data}
                                                    search={false}
                                                    maxHeight={170}
                                                    labelField="label"
                                                    valueField="value"
                                                    placeholder={!isFocus ? 'Select item' : '...'}
                                                    searchPlaceholder="Search..."
                                                    value={value}
                                                    onFocus={() => setIsFocus(true)}
                                                    onBlur={() => setIsFocus(false)}
                                                    onChange={item => {
                                                        setValue(item.value);
                                                        setIsFocus(false);
                                                    }}
                                                />
                                            </View>
                                        </View>
                                        <View style={styles.textboxrow}>
                                            <View style={styles.listtextboxcontainer}>
                                                <Text style={styles.textboxlabel}>Purchase Date</Text>

                                                <View style={styles.listtextbox}>

                                                    <TextInput editable={false} value={DateObj} />
                                                    <Ripple
                                                        rippleColor={Color.gray}
                                                        rippleSize={200}
                                                        rippleContainerBorderRadius={50}
                                                        style={styles.calendarbtn}
                                                        onPress={openDatePicker}>
                                                        <AntDesign name="calendar" size={15} color={Color.white} />
                                                    </Ripple>
                                                </View>
                                                <DatePicker
                                                    isVisible={showDatePicker}
                                                    mode={'single'}
                                                    onCancel={onCancel}
                                                    format="YYYY-MM-DD"
                                                    maximumDate={new Date()}
                                                    minimumDate={new Date()}
                                                    onConfirm={onConfirm}
                                                />
                                            </View>
                                            <View style={styles.listtextboxcontainer}>
                                                <Text style={styles.textboxlabel}>Warranty Expiry Date</Text>
                                                <View style={styles.listtextbox}>

                                                    <TextInput editable={false} value={DateObj} />
                                                    <Ripple
                                                        rippleColor={Color.gray}
                                                        rippleSize={200}
                                                        rippleContainerBorderRadius={50}
                                                        style={styles.calendarbtn}
                                                        onPress={openDatePicker}>
                                                        <AntDesign name="calendar" size={15} color={Color.white} />
                                                    </Ripple>
                                                </View>
                                                <DatePicker
                                                    isVisible={showDatePicker}
                                                    mode={'single'}
                                                    onCancel={onCancel}
                                                    format="YYYY-MM-DD"
                                                    maximumDate={new Date()}
                                                    minimumDate={new Date()}
                                                    onConfirm={onConfirm}
                                                />
                                            </View>

                                        </View>
                                    </View>
                                </List.Accordion>
                            </View>
                            <View style={styles.ColInput}>
                                <Text style={styles.labelInput}>Attach Files</Text>
                                <View style={styles.center}>
                                    <View style={styles.Textbox3}>

                                        <Text style={styles.labelInput}>Upload File</Text>
                                        <Ripple
                                            rippleColor={Color.gray}
                                            rippleSize={200}
                                            rippleContainerBorderRadius={50}
                                            style={styles.ripple}>
                                            <AntDesign name="filetext1" size={19} color={Color.white} />
                                        </Ripple>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.subcontainer}>
                                <View style={styles.buttonContainer}>
                                    <RightIconButton
                                        title={'Set Alarm'}
                                        color={Color.white}
                                        backgroundColor={Color.themepink}
                                        icon={'clockcircle'}
                                        onPress={() => {
                                            navigation.push('AddMyReminders', {});
                                        }}
                                    />
                                </View>
                            </View>
                            <View style={styles.btnrow}>
                                <View style={styles.buttonContainer3}>
                                    <LeftIconButton
                                        showLoader={false}
                                        title={'SAVE'}
                                        color={Color.white}
                                        backgroundColor={Color.themeColor}
                                    />
                                </View>
                                <View style={styles.buttonContainer3}>
                                    <LeftIconButton
                                        showLoader={false}
                                        title={'Discard'}
                                        color={Color.themeColor}
                                        backgroundColor={Color.white}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
            {/* modal */}
            {/* <Modal
                visible={deletevisible}
                onDismiss={hideModal}
                contentContainerStyle={containerStyle}>
                <View style={{ alignItems: 'center', paddingVertical: 20, }}>
                    <Image
                        source={require('../../assets/Images/qr.png')}
                        style={styles.qrcode}
                    />
                    <View style={styles.btnrow}>
                        <View style={styles.modalbtn}>
                            <LeftIconButton
                                title={'Open'}
                                color={Color.white}
                                backgroundColor={Color.themeColor}
                            />
                        </View>
                        <View style={styles.modalbtn}>
                            <LeftIconButton
                                title={'Download'}
                                color={Color.white}
                                backgroundColor={Color.themeColor}
                            />
                        </View>
                        <View style={styles.modalbtn}>
                            <LeftIconButton
                                title={'Share'}
                                color={Color.white}
                                backgroundColor={Color.themeColor}
                            />
                        </View>
                        <View style={styles.modalbtn}>
                            <LeftIconButton
                                title={'Close'}
                                color={Color.white}
                                backgroundColor={Color.red}
                                onPress={hideModal}
                            />
                        </View>
                    </View>
                </View>
            </Modal> */}
            {/* modal */}
            <Modal
                visible={deletevisible}
                onDismiss={hideModal}
                contentContainerStyle={containerStyle}>
                <Ripple
                    rippleColor={Color.gray}
                    rippleSize={200}
                    rippleContainerBorderRadius={50}
                    onPress={hideModal}
                    style={styles.closebtn}>
                    <AntDesign name="close" size={19} color={Color.white} />
                </Ripple>
                <View style={{ alignItems: 'center', paddingVertical: 20, }}>
                    <Image
                        source={require('../../assets/Images/qr.png')}
                        style={styles.qrcode}
                    />

                    <View style={styles.btnrow}>
                        <View style={styles.modalbtn}>
                            <LeftIconButton
                                showLoader={false}
                                title={'Open'}
                                icon={'folderopen'}
                                color={Color.white}
                                backgroundColor={Color.themeblue}
                            />
                        </View>
                        <View style={styles.modalbtn}>
                            <LeftIconButton
                                showLoader={false}
                                title={'Download'}
                                icon={'download'}
                                color={Color.white}
                                backgroundColor={Color.themepink}
                            />
                        </View>
                        <View style={styles.modalbtn}>
                            <LeftIconButton
                                showLoader={false}
                                title={'Share'}
                                icon={'sharealt'}
                                color={Color.white}
                                backgroundColor={Color.themeColor}
                                onPress={onShare}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
            {/* endmodal */}
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    MainTitle: {
        color: Color.black,
    },
    rowtextinput: {
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '95%',
    },
    center: {
        alignItems: 'center',
    },
    closebtn: {
        position: "absolute",
        right: 5,
        top: 5,
        backgroundColor: Color.red,
        height: 25,
        width: 25,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",

    },
    pos4: {
        position: 'absolute',
        top: 10,
        right: 20,
    },
    qrcode: {
        height: 160,
        width: 160,
    },
    modalbtn: {
        marginHorizontal: 3,
        marginVertical: 5,
    },
    qrcodeIcon: {
        width: '15%',
        marginHorizontal: 10,
    },
    qrimage: {
        height: 50,
        width: 50,
    },
    categorytextbox: {
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 10,
        backgroundColor: 'white',
        borderTopLeftRadius: 10,
        borderBottomLeftRadius: 10,

        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        lineHeight: 17,

        width: '85%',
        height: 46,
        color: Color.black,
    },
    categoryIcon: {
        backgroundColor: Color.purple,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: 6,
        borderBottomRightRadius: 6,
        justifyContent: "center",
        height: 47,
        width: "15%",
        marginTop: 3,
        elevation: 5,
        alignItems: "center",
        marginRight: 17,
    },


    calendarbtn: {
        height: 28,
        width: 28,
        borderRadius: 50,
        backgroundColor: Color.themeColor,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        justifyContent: 'center',
    },
    textboxlabel: {
        color: Color.black,
    },
    listtextboxcontainer: {
        width: '47%',
        marginVertical: 10,
    },
    dropdowntextbox: {
        backgroundColor: Color.white,
        borderWidth: 1,
        borderColor: Color.gray,
        borderRadius: 5,
        paddingHorizontal: 10,
        height: 40,
        marginVertical: 5,
    },
    listtextbox: {
        backgroundColor: Color.white,
        borderWidth: 1,
        borderColor: Color.gray,
        borderRadius: 5,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 10,
        height: 40,
        marginVertical: 5,
    },
    listextboxcontainer: {
        marginVertical: 5,
        alignSelf: "center",
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 10,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
        width: '95%',
        color: Color.black,
    },
    textboxrow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    ProductImage: {
        width: '100%',
        height: 250,
        marginTop: 0,
        alignSelf: 'center',
        justifyContent: 'center',
        resizeMode: 'contain',
        borderRadius: 5,
    },
    wrapper: {
        marginTop: 4,
        height: 300,
    },
    ripple: {
        height: 35,
        width: 35,
        borderRadius: 50,
        backgroundColor: Color.themeColor,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    Textbox3: {
        paddingHorizontal: 10,
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 10,
        fontSize: 14,
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        fontFamily: 'Poppins-Medium',
        paddingTop: 6,
        paddingBottom: 6,
        width: '95%',
        color: Color.black,
    },
    btnrow: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    buttonContainer3: {
        width: '30%',
        marginBottom: 5,
        marginHorizontal: 7,
    },
    buttonContainer: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        width: '50%',
    },

    textArea: {
        backgroundColor: 'white',
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
        borderRadius: 10,
        paddingHorizontal: 10,
        alignItems: 'flex-start',
        textAlignVertical: 'top',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        width: '95%',
    },
    subcontainer: {
        alignItems: "center",
    },
    dealImage: {
        height: 150,
        width: 150,
    },
    dealImagecontainer: {
        height: 200,
        width: 200,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: 'white',
        borderRadius: 10,
        marginVertical: 10,
        shadowColor: 'black',
        shadowOffset: {
            width: 1,
            height: 1,
        },
        shadowOpacity: 0.13,
        shadowRadius: 1.62,
        elevation: 3,
    },
    labelInput: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        marginTop: 5,
        marginBottom: 0,
        marginHorizontal: 15,
        alignContent: 'center',
    },
    Textbox: {
        paddingHorizontal: 10,
        alignContent: 'center',
        alignSelf: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 5,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 5,
        paddingBottom: 5,
        width: '95%',
        color: Color.black,
    },
    ColInput: {
        marginTop: 0,
        marginBottom: 5,
        marginHorizontal: 10,
        alignContent: 'center',
    },

    headertext: {
        fontSize: 20,
        fontFamily: 'Poppins-Medium',
        color: Color.black,
        lineHeight: 28,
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
        justifyContent: 'center',
        flexDirection: 'row',
    },
    SimilarData: {
        paddingHorizontal: 15,
        backgroundColor: Color.white,
        marginHorizontal: 15,
        borderRadius: 10,
    },
});

export default SaveProduct;
