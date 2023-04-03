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
    Platform,
    RefreshControl,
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
    TextButton,
    RightIconButton,
    RoundIconButton,
} from '../../components/Button';
import { MyReminderItem } from '../../components/SavedProductItem';
import { ScanHistoryItem } from '../../components/ScanHistoryItem';
import Fabbutton from '../../components/Fabbutton';

import { Badge, Modal, Button } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover, PopoverController } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import DatePicker from 'react-native-neat-date-picker';
import { BottomSheet } from 'react-native-btr';
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, Shadow, SIZES } from '../../constants/Constants';
import config from '../../../config';
import { useSelector } from 'react-redux'
import Loader from '../../components/Loader';
import { deletemystuff, getMystuffByID } from '../../app/Api/MyStuffApi/api';
const DEVICE_WIDTH = Dimensions.get(`window`).width;

const SaveQrCode = ({ navigation, route }) => {
    const [ProductID, setProductID] = useState(route.params.ProductId);
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    useEffect(() => {
        GetProductDetlis(ProductID);
        const unsubscribe = navigation.addListener('focus', () => {
            GetProductDetlis(ProductID);
        });
        return unsubscribe;
    }, []);
    console.log('Productid', ProductID)
    const backButtonClick = () => {
        navigation.goBack()
    }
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
    };
    //   endmodal

    const [onChangeNumber] = React.useState(null);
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
                            <Text style={styles.headertext}>Save Qr Code</Text>
                        </View>
                        <View style={styles.searchicons}>
                            <TouchableOpacity></TouchableOpacity>
                        </View>
                    </View>
                    <View >
                        <View style={styles.subcontainer}>
                            <View style={styles.dealImagecontainer}>
                                <Image
                                    source={require('../../assets/Images/qr.png')}
                                    style={styles.dealImage}
                                />

                            </View>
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
                        {/* <View style={styles.ColInput}>
                            <Text style={styles.labelInput}>QR code Type</Text>
                            <TextInput
                                placeholder="Enter QR code Type"
                                style={styles.Textbox}
                            />
                        </View> */}
                        <View style={styles.ColInput}>
                            <Text style={styles.labelInput}>QR code content</Text>
                            <TextInput
                                placeholder="Enter QR code content"
                                style={styles.Textbox}
                            />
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
                            <Text style={styles.labelInput}>Added Date</Text>
                            <View style={styles.center}>
                                <View style={styles.Textbox1}>

                                    <TextInput editable={false} value={DateObj} />
                                    <Ripple
                                        rippleColor={Color.gray}
                                        rippleSize={200}
                                        style={styles.ripple}
                                        onPress={openDatePicker}>
                                        <AntDesign name="calendar" size={21} color={Color.white} />
                                    </Ripple>
                                </View>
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
                                    title={'DISCARD'}
                                    color={Color.themeColor}
                                    backgroundColor={Color.white}
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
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
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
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
    rowtextinput: {
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        width: '95%',
    },
    center: {
        alignItems: 'center',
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
        alignItems: 'flex-end',
    },
    qrimage: {
        height: 50,
        width: 50,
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
    ripple: {
        height: 35,
        width: 35,
        borderRadius: 50,
        backgroundColor: Color.themeColor,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    Textbox3: {
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 5,
        fontSize: 14,
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        fontFamily: 'Poppins-Medium',
        paddingTop: 8,
        paddingBottom: 8,
        width: '95%',
        color: Color.black,
    },
    Textbox1: {
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 5,
        fontSize: 14,
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        fontFamily: 'Poppins-Medium',
        paddingTop: 0,
        paddingBottom: 0,
        width: '95%',
        color: Color.black,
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
        lineHeight: 27,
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

export default SaveQrCode;
