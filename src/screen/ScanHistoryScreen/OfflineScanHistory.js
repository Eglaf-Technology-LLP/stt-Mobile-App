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
    Platform,
    TextInput,
    Dimensions,
    // Share,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Share from 'react-native-share';
// styles
import MainStyle from '../../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { MyReminderItem } from '../../components/SavedProductItem';
import { ScanOfflineHistoryItem } from '../../components/ScanHistoryItem';
import Fabbutton from '../../components/Fabbutton';
import Loader from '../../components/Loader';
// components
import {
    LeftIconButton,
    TextButton,
    RoundIconButton,
} from '../../components/Button';
import { Badge, Modal, Button } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import {
    Popover,
    usePopover,
    PopoverController,
} from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, Shadow, SIZES, numberoftext, mobileView } from '../../constants/Constants';
import { adminQrCodeHistory } from '../../app/Api/ScanHistoryApi/api';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { baseURL } from '../../../config';
import moment from 'moment';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import { Buffer } from 'buffer';
import NetInfo from "@react-native-community/netinfo";
import { Console } from 'console';
const OfflineScanHistory = ({ navigation }) => {
    const dispatch = useDispatch();
    const backButtonClick = () => {
        navigation.goBack();
    };
    const { user, OfflineScanHistory, auth0Tokeninfo } = useSelector(state => state.userReducer);
    console.log("OfflineScanHistorycbxc=>", OfflineScanHistory)
    // modal
    const [editnamevisible, seteditvisible] = React.useState(false);
    const [deletevisible, setdeletevisible] = React.useState(false);
    const [viewLoading, setViewLoading] = useState(false);
    const [ScanData, setscandata] = useState(null)
    const [Histroyname, setHistroyname] = useState('')
    const [HistroynameError, setHistroynameError] = useState('')
    const [SelectedElement, setSelectedElement] = React.useState([]);
    const [SelectedElementurlandid, setSelectedElementurlandid] = React.useState([]);
    const [ProductData, setProductData] = useState('');
    const [isConnected, setIsConnected] = useState(false);
    const [interval, setintervalobj] = React.useState(null);
    console.log("Data1234vxdbx=>", ProductData)
    console.log("setSelectedElementurlandid=>", SelectedElementurlandid.length)
    const containerStyle = {
        backgroundColor: 'white',
        marginHorizontal: 30,
        borderRadius: 10,
        width: mobileView ? '90%' : 400,
        alignSelf: 'center',
    };
    useEffect(() => {
        NetInfo.fetch().then((state) => {
            // setIsConnected(state.isInternetReachable);
            setIsConnected(false);
        });
        NetInfo.addEventListener((state) => {
            // setIsConnected(state.isInternetReachable);
            setIsConnected(false);
        });
    }, []);
    useEffect(() => {
        offlinescanhistory(OfflineScanHistory)
        const unsubscribe = navigation.addListener('focus', () => {
            offlinescanhistory(OfflineScanHistory)
        });
        return unsubscribe;
    }, []);
    useEffect(() => {
        isConnected === true ?
            AdminQrCodeHistory()
            : <></>
        const unsubscribe = navigation.addListener('focus', () => {
            setintervalobj(interval)
            const interval1 = setInterval(() => {
                isConnected === true ?
                    AdminQrCodeHistory()
                    : <></>
            }, 5000);
            setintervalobj(interval1)
        });
        return () => clearInterval(interval);
    }, []);
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();
    // Share
    const AdminQrCodeHistory = () => {
        if (user !== null && user !== "" && user !== undefined) {
            console.log('user=>', user?.id)
            var ScanhistoryModel = {
                "UserCompanyID": user?.id,
                'DeviceOS': Platform.OS === "ios" ? 'ios' : 'android',
                'scanDate': new Date(),
                'URL': Url
            }
            console.log("ScanImageurl", ScanhistoryModel)
            createQrCodeScanhistory(user?.id, ScanhistoryModel, auth0Tokeninfo?.accessToken)
                .then((res) => {
                    console.log("updatemy res.data", res.data)
                    if (res.data?._id !== null && res.data?._id !== undefined && res.data?._id !== '') {
                        let SID = res.data?._id;
                        // onOpen(mapId, ProductID, combinationID, Url, SID)
                    }
                    else {
                        setViewLoading(false)
                    }
                })
                .catch((err) => {
                    setViewLoading(false)
                })
        }
        else {
            setViewLoading(false)
        }
    }
    const mapDispatchToProps = async (value) => {
        await dispatch({ type: 'update_redux', payload: value });
    };
    const onShare = async (items) => {
        console.log("items =", items)
        try {
            const result = await Share.open({
                url: items.Url,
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
    const onPressShare = async (items) => {
        console.log("items =", items)
        let historyItem = [...SelectedElementurlandid]
        let ShareItem = await historyItem.map((x => x.Url));
        let filesheritem = [];
        ShareItem.map(async (item) => {
            filesheritem.push(item)
        })
        console.log("filesheritem=>", filesheritem)
        try {
            const result = await Share.open({
                urls: filesheritem,
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                } else {
                }
            } else if (result.action === Share.dismissedAction) {
            }
        } catch (error) {
            alert(error.message);
        }
        return Promise.resolve();
    };
    const offlinescanhistory = async (data) => {
        if (data?.length > 0) {
            let temp = []
            console.log("OfflineScanHistory=>", data.length)
            data.map((item) => {
                if (item?.userID === user?.id) {
                    temp.push(item)
                }
            })
            console.log("item=>", temp)
            // let hisrorydata = []
            //  temp.filter(x => x.createdDate === minDate)
            //  hisrorydata.push(temp)
            // console.log("minDatedata=>", hisrorydata)
            if (temp?.length > 0) {

                let Data = temp.sort((a, b) => new Date(a.createdDate) - new Date(b.createdDate));
                console.log("minDatedataasfds=>", Data)
                if (Data !== null && Data !== undefined) {
                    // let minDate = moment(Data[0].createdDate).format("DD-MM-YYYY");
                    let minDate = moment(Data[0].createdDate);
                    let maxDate = moment(Data.reverse()[0].createdDate);
                    let Date = [];
                    let finalmindate = moment(minDate).format("DD-MM-YYYY")
                    let finalmaxdate = moment(maxDate).format("DD-MM-YYYY")
                    // if (moment(finalmaxdate, 'DD-MM-YYYY').valueOf() >= moment(finalmindate, 'DD-MM-YYYY').valueOf()) {
                    let hisrorydata = [...temp]
                    for (let index = maxDate; moment(index).format("DD-MM-YYYY") >= finalmindate; index = moment(index).subtract(1, 'day')) {
                        let temp1 = []
                        let historuData = hisrorydata.filter(x => moment(x.createdDate).format("DD-MM-YYYY") === moment(index).format("DD-MM-YYYY"))
                        temp1.push(historuData)
                        console.log("hisrorydata=>", temp1)
                        let currentDate = {
                            currentDate: maxDate,
                            qrCodeScanHistoryList: temp1
                        }
                        Date.push(currentDate)
                        maxDate = moment(maxDate).subtract(1, 'day')


                        // }
                        //     let historuData = hisrorydata.filter(x => moment(x.createdDate).format("DD-MM-YYYY") === moment(maxDate).format("DD-MM-YYYY"))
                        //     temp1.push(historuData)
                        //     console.log("hisrorydata=>", temp1)
                        //     let currentDate = {
                        //         currentDate: maxDate,
                        //         qrCodeScanHistoryList: temp1
                        //     }
                        //     Date.push(currentDate)
                        //     maxDate = moment(maxDate).subtract(1, 'day')
                    }
                    // console.log("minDatedata=>", Date)
                    setProductData(Date)
                }
            }
        }
    }
    const OnDeleteClick = async (items) => {
        let OfflineScanHistoryData = [...OfflineScanHistory]
        console.log("iddfgjhfdxbcs=>", items.id)
        if (items !== null && items !== "" && items !== undefined) {
            OfflineScanHistoryData = OfflineScanHistoryData.filter(x => x.id !== items.id)
            hideModalDelete()
        }
        console.log("OfflineScanHistoryData=>", OfflineScanHistoryData.length)
        await mapDispatchToProps({ OfflineScanHistory: OfflineScanHistoryData })
        offlinescanhistory(OfflineScanHistoryData)
    }
    const OnhistoryNamechanged = async (ScanData) => {
        console.log("ScandataHistoryName=>", ScanData.HistroyName)
        let OfflineScanHistoryData = [...OfflineScanHistory]
        if (Histroyname === null || Histroyname === "" || Histroyname === undefined) {
            setHistroynameError("Please enter Histroynames")
            return;
        }
        if (ScanData !== null && ScanData !== "" && ScanData !== undefined) {
            OfflineScanHistoryData.map((item) => {
                if (ScanData.id === item.id) {
                    ScanData.HistoryName = Histroyname;
                    HideModalEdit()
                }
            })
        }
        await mapDispatchToProps({ OfflineScanHistory: OfflineScanHistoryData })
        offlinescanhistory(OfflineScanHistoryData)
    }
    const showModalDelete = (items) => {
        console.log("items-", items)
        setscandata(items)
        setdeletevisible(true)
    }
    const onscanClickScanDetail = (items) => {
        console.log("items-", items)
        let Url = items?.Url;
        let tep = items;
        let ScanImage = null
        navigation.push('ScanDetail', { Url, ScanImage, tep });
    }
    const showModalEdit = (items) => {
        console.log("itemsEdit-", items)
        setscandata(items)
        setHistroyname(items?.HistoryName)
        setTimeout(
            () => {
                seteditvisible(true)
            },
            Platform.OS === 'ios' ? 300 : 0,
        );

    }
    const HideModalEdit = () => {
        setscandata(null)
        seteditvisible(false)
    }
    const onchangedhistroyname = (e) => {
        // console.log("e=", e.nativeEvent.text)
        setHistroynameError('')
        setHistroyname(e.nativeEvent.text)
    }
    const hideModalDelete = () => {
        setscandata(null)
        setdeletevisible(false)
    }
    const selectedElement = (item) => {
        let CategoryIds = [...SelectedElement]
        let selectedElementurlandid = [...SelectedElementurlandid]
        let test = CategoryIds.includes(item?.id);
        console.log("test314=>", test)
        if (test === false) {
            CategoryIds.push(item?.id)
            selectedElementurlandid.push(item)
        }
        else {
            console.log("item?._id=>", item?.id)
            CategoryIds = CategoryIds.filter(x => x !== item?.id)
            selectedElementurlandid.pop(item)
        }
        setSelectedElement(CategoryIds)
        setSelectedElementurlandid(selectedElementurlandid)
    }
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <Loader visible={viewLoading} />
            <ScrollView nestedScrollEnabled={true} >
                <View>
                    <View style={styles.header}>
                        <Ripple style={styles.backarrow} onPress={backButtonClick}>
                            <AntDesign name="arrowleft" size={21} color={Color.black} />
                        </Ripple>
                        <View style={styles.icontext}>
                            <Text style={styles.headertext}>Scan History</Text>
                        </View>
                        <View>
                            {SelectedElement.length > 0 ?
                                <TouchableOpacity style={styles.iconcontainer}
                                    onPress={() => { onPressShare(SelectedElement); }}>
                                    <FontAwesome name="share-alt" size={18} color={Color.greybtn} />
                                    <Text style={styles.text}>Share</Text>
                                </TouchableOpacity>
                                : <></>}
                        </View>
                    </View>
                    <View>
                        {
                            ProductData.length > 0 ?
                                ProductData.map((items, index) => (
                                    console.log("minDatedataxzfsdxghjg=>", items),
                                    console.log("minDatedataxzfsdxghjg=ada>", items.qrCodeScanHistoryList.length),
                                    items.qrCodeScanHistoryList[0].length > 0 && items.qrCodeScanHistoryList !== null ?
                                        <>
                                            <View style={styles.HeaderTitle} key={"Date" + index}>
                                                <Text style={styles.LabelText}>{(moment(items?.currentDate).calendar()).split("at")[0]}</Text>
                                            </View>
                                            <View style={styles.SimilarData}>
                                                {items?.qrCodeScanHistoryList.map((itemhistorydata1, index) => (
                                                    itemhistorydata1.map((itemhistorydata, index) => (
                                                        <ScanOfflineHistoryItem
                                                            tracksViewChanges={false}
                                                            key={'subitem' + index}
                                                            item={itemhistorydata}
                                                            onPressdelete={(Items) => {
                                                                showModalDelete(Items);
                                                            }}
                                                            onscanClick={(Items) => {
                                                                onscanClickScanDetail(Items)
                                                            }}
                                                            onPressedit={(Items) => {
                                                                showModalEdit(Items)
                                                            }}
                                                            onPressShare={(Items) => { onShare(Items) }}
                                                            selectedelement={selectedElement}
                                                            SelectedElement={SelectedElement}
                                                        />
                                                    ))
                                                ))}
                                            </View>

                                        </>
                                        : <></>
                                ))
                                : <></>
                        }

                    </View>


                </View>
            </ScrollView>


            {/* modal */}
            <Modal
                visible={deletevisible}
                onDismiss={hideModalDelete}
                contentContainerStyle={containerStyle}>
                <View>
                    <View style={styles.modalheader}>
                        <Text style={styles.modalheadertext}>Delete {ScanData?.HistoryName}?</Text>
                    </View>
                    <View style={styles.modaltext}>
                        <Text style={styles.modaltexttext}>do you want to delete {ScanData?.HistoryName}?</Text>
                        <View style={styles.flexbutton}>
                            <Ripple style={styles.canclebtn} onPress={hideModalDelete}>
                                <Text style={styles.textcolor}>Cancel</Text>
                            </Ripple>
                            <Ripple style={styles.okbtn} onPress={() => OnDeleteClick(ScanData)}>
                                <Text style={styles.textcolor}>OK</Text>
                            </Ripple>
                        </View>
                    </View>
                </View>
            </Modal>
            <Modal
                visible={editnamevisible}
                onDismiss={HideModalEdit}
                contentContainerStyle={containerStyle}>
                <View>
                    <View style={styles.modaltext}>
                        <View styles={styles.ColInput}>
                            <Text style={styles.labelInput}>Enter New Name</Text>
                            <TextInput placeholder="Enter New Name" style={styles.Textbox} value={Histroyname}
                                onChange={(e) => { onchangedhistroyname(e) }} maxLength={30} />
                            <Text style={{ ...numberoftext, right: 10 }}>{Histroyname?.length}/30</Text>
                        </View>
                        {HistroynameError.length > 0 ? <Text style={{ color: 'red' }}>{HistroynameError}</Text> : <></>}
                        <View style={styles.flexbutton}>
                            <Button style={styles.modalcanclebtn} onPress={() => {
                                setHistroynameError('');
                                setHistroyname('');
                                HideModalEdit();
                            }}>
                                <Text style={styles.modalcanceltext}>Cancel</Text>
                            </Button>
                            <Button style={styles.modalokbtn} onPress={() => OnhistoryNamechanged(ScanData)}>
                                <Text style={styles.modaloktext}>OK</Text>
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>
            <Fabbutton />
            <Height height={50} />
            <MainTabScreen active='home' />
            {/* Endmodal */}
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({

    textcolor: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 22,
    },
    labelInput: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 19,
        marginTop: 5,
        marginBottom: 0,
        marginHorizontal: 15,
        alignContent: 'center',
    },
    Textbox: {
        marginHorizontal: 17,
        marginVertical: 5,
        paddingHorizontal: 10,
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        paddingHorizontal: 20,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        paddingBottom: 10,
        width: '90%',
        color: Color.black,
    },
    ColInput: {
        marginTop: 0,
        marginBottom: 5,
        marginHorizontal: 10,
        alignContent: 'center',
    },
    canclebtn: {
        backgroundColor: Color.gray,
        marginHorizontal: 5,
        height: 35,
        paddingHorizontal: 10,
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    okbtn: {
        backgroundColor: Color.gray,
        marginHorizontal: 5,
        height: 35,
        paddingHorizontal: 10,
        ...Shadow,
        // shadowColor: Color.black,
        // shadowOffset: { height: 0, width: 0 },
        // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        // shadowRadius: Platform.OS === 'android' ? 4 : 4,
        // elevation: Platform.OS === 'android' ? 3 : 3,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalcanclebtn: {
        marginTop: 20,
        padding: 0,
        marginRight: 10,
        color: 'black',
        backgroundColor: Color.themeColor,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
    },
    modalcanceltext: {
        color: Color.white,
    },
    modaloktext: {
        color: Color.themeColor,
    },
    modalokbtn: {
        borderWidth: 0.5,
        backgroundColor: Color.white,
        marginTop: 20,
        paddingVertical: 0,
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
    },
    modaltexttext: {
        fontSize: 15,
        color: 'black',
        fontFamily: 'Poppins-Regular',
        lineHeight: 19,
    },

    modalheadertext: {
        fontSize: 16,
        color: Color.white,
        fontFamily: 'Poppins-Medium',
        lineHeight: 19,
    },
    flexbutton: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 20,
    },
    modaltext: {
        padding: 15,
    },
    modalheader: {
        backgroundColor: 'red',
        padding: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    LabelText: {
        color: Color.themeblack,
        fontSize: 16,
        fontFamily: 'Poppins-SemiBold',
        marginLeft: 7,
        marginVertical: 4,
    },
    labelInput: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Regular',
    },
    checkboxcontainer: {
        width: '90%',
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 17,
        marginVertical: 5,
    },
    btnrow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginVertical: 15,
    },
    buttonContainer3: {
        marginHorizontal: 3,
        marginVertical: 5,
    },
    filter: {
        fontSize: 15,
        fontFamily: 'Poppins-Medium',
        color: Color.themeblack,
        lineHeight: 20,
        marginLeft: 5,
    },
    filterbtn: {
        backgroundColor: Color.white,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        height: 40,
        width: 80,
        borderRadius: 10,
    },
    row5: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 5,
        paddingHorizontal: 15,
    },
    alarmtext: {
        fontFamily: 'Poppins-SemiBold',
        marginLeft: 5,
        fontSize: SIZES.font16,
        color: 'white',
    },
    alarmbtn: {
        backgroundColor: '#05A473',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: 'black',
        shadowOffset: {
            width: 1,
            height: 1,
        },
        shadowOpacity: 0.8,
        shadowRadius: 2.92,
        elevation: 1,
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderRadius: 10,
    },
    complaintitletext: {
        fontFamily: 'Poppins-Medium',
        lineHeight: 25,
        color: '#000',
        fontSize: SIZES.font18,
        marginLeft: 10,
    },
    complaintext: {
        color: '#fff',
        fontSize: SIZES.font14,
    },
    complainbtn1: {
        backgroundColor: '#05A473',

        paddingVertical: 9,
        paddingHorizontal: 10,
        marginRight: 5,
        marginLeft: 2,
        borderRadius: 5,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.23,
        shadowRadius: 1.1,
        elevation: 1,
        // marginBottom: 5,
    },
    complainbtn2: {
        backgroundColor: '#FF0100',

        paddingVertical: 9,
        paddingHorizontal: 10,
        marginRight: 5,
        marginLeft: 2,
        borderRadius: 5,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.23,
        shadowRadius: 1.1,
        elevation: 1,
        // marginBottom: 5,
    },
    flex: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 15,
        alignItems: 'center',
    },
    bottomsheet: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    Checkbox: {
        justifyContent: 'space-between',
        borderRadius: 10,
    },
    cardcontainer: {
        flexDirection: 'column',
    },
    button: {
        backgroundColor: '#fff',
        borderWidth: 2,
        borderRadius: 50,
        padding: 16,
    },
    maincard: {
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 10,
    },
    card: {
        justifyContent: 'space-around',
        flexDirection: 'row',
    },
    filter1: {
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        color: Color.themeblack,
        lineHeight: 19,
        marginVertical: 3,
    },
    content: {
        padding: 10,
        backgroundColor: 'white',
        borderRadius: 8,
        width: 110,
    },
    arrow: {
        borderTopColor: 'white',
    },
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.41)',
    },
    talkBubble2: {
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.8,
        shadowRadius: 8.32,
        elevation: 1,
    },
    talkBubble: {
        backgroundColor: 'transparent',
        top: -20,
        // right: 5,
        elevation: 0,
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
        marginBottom: 10,
        ...Shadow,
        borderRadius: 10,
    },
    text: {
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        color: Color.themeblack,
        lineHeight: 20,
        marginLeft: 10,
    },
    iconcontainer: {
        // backgroundColor: Color.white,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
        height: 40,
        // width: 80,
        borderRadius: 10,
        backgroundColor: Color.gray,
        borderRadius: 10,
        paddingHorizontal: 7
    },
});

export default OfflineScanHistory;
