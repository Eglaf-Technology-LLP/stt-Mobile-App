import React, { useState, useEffect } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    StyleSheet,
    View,
    Text,
    Image,
    FlatList,
    TouchableOpacity,
    SafeAreaView,
    SearchBar,
    Dimensions,
    Button,
    RefreshControl,
    Platform,
    Alert,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
// styles
import MainStyle from '../Style/Styles';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import { MyWishListItem } from '../components/MyWishListitem';
import Fabbutton from '../components/Fabbutton';
import config from '../../config';
import Loader from '../components/Loader';
import { Badge, Snackbar, Modal } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
import { BottomSheet } from 'react-native-btr';
import CheckBox from '@react-native-community/checkbox';
// Constants
import { Color, Shadow, SIZES } from '../constants/Constants';
// components
import {
    LeftIconButton,
    RightIconButton,
    TextButton,
    RoundIconButton,
} from '../components/Button';
import { getallwishlist, myWishlistRemoved } from '../app/Api/OtherApi/api';
const DEVICE_WIDTH = Dimensions.get(`window`).width;



const MyWishList = ({ }) => {
    const navigation = useNavigation();
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const [Issnackbar, setIssnackbar] = React.useState(false);
    const onToggleSnackBar = () => setIssnackbar(!Issnackbar);
    const onDismissSnackBar = () => setIssnackbar(false);
    const [isRefresh, SetIsRefresh] = useState(false)
    const [ProductList, setProductList] = useState([]);
    const [ProductListTemp, setProductListTemp] = useState([]);
    const [viewLoading, setViewLoading] = useState(false);
    const [searchStringProduct, setsearchStringProduct] = useState("");
    const [SnackbarMessage, setSnackbarMessage] = useState('');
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
    // CheckBox
    const [toggleCheckBox, setToggleCheckBox] = useState(false);
    // end CheckBox
    const searchHeaderRef = React.useRef(null);
    const OnClickProduct_Detail = (ProductID) => {
        console.log('PraveenUpadhyay', ProductID)
        navigation.push('Product_Detail', { ProductID });
    }
    useEffect(() => {
        GetProductList();
        const unsubscribe = navigation.addListener('focus', () => {
            GetProductList();
        });
        return unsubscribe;
        //GetProductList();
    }, []);
    const GetProductList = () => {
        if (user !== null && user !== "" && user !== undefined) {
            setViewLoading(true);
            let searchString = "";
            console.log("user=>", user?.id)
            getallwishlist(user?.id, '', auth0Tokeninfo?.accessToken,)
                .then((res) => {
                    SetIsRefresh(false)
                    setViewLoading(false);
                    setProductList(res.data);
                    setProductListTemp(res.data)
                })
                .catch((err) => {
                    console.log(err)
                    setViewLoading(false);
                    SetIsRefresh(false)
                    setProductList([]);
                    setProductListTemp([])

                })
        }
        else {
            setViewLoading(false);
            SetIsRefresh(false)
        }
        // AsyncStorage.getItem("UserId")
        //     .then((value) => {
        //         value = "620202488a12a21da0b536fe";
        //         if (value !== "" && value != undefined && value != null) {
        //             fetch(config.apiUrl + "ArticleProduct/AppGetAllWishList",
        //                 {
        //                     method: "GET",
        //                     headers: {
        //                         'Content-Type': 'application/json',
        //                         "userCompanyID": value,
        //                     },
        //                     //body: JSON.stringify(selectedCategoryList)
        //                 })
        //                 .then((resp) => {
        //                     resp.json().then((result) => {
        //                         setViewLoading(false);
        //                         debugger;
        //                         if (result !== null) {
        //                             setProductList(result);
        //                         }
        //                         else {
        //                             setProductList([]);
        //                         }
        //                     });
        //                 }).catch((error) => {
        //                     setViewLoading(false);
        //                     setProductList([]);
        //                 });

        //         }
        //         else {
        //             debugger;
        //             setViewLoading(false);
        //             setProductList([]);
        //         }

        //     })



    }

    const MyWishlistRemoved = (ItemObj) => {
        try {
            console.log("ItemObj =", ItemObj)
            if (ItemObj != null) {
                if (user !== null && user !== "" && user !== undefined) {
                    console.log("user=>", user?.id)
                    let wishlistmodel = {
                        "_id": ItemObj._id,
                        "UserCompanyID": user?.id,
                        "IsMyWishList": ItemObj?.isMyWishList === false ? true : false
                    }
                    console.log("wishlistmodel =", wishlistmodel)
                    Alert.alert(
                        "Remove " + ' ' + ItemObj?.articleName + 'To Wishlist',
                        "Are You Sure remove " + ' ' + ItemObj?.articleName + 'To Wishlist',
                        [
                            {
                                text: "Cancel",
                                onPress: () => console.log("Cancel Pressed"),
                                style: "cancel"
                            },
                            {
                                text: "OK", onPress: () => {
                                    setViewLoading(true),
                                        myWishlistRemoved(user?.id, wishlistmodel, ItemObj._id, auth0Tokeninfo?.accessToken)
                                            .then((res) => {
                                                console.log("updatemy res.data", res.data)
                                                if (res.data?.responseType === "Success") {
                                                    GetProductList();
                                                    setSnackbarMessage("update wishlist");
                                                    setIssnackbar(true);
                                                    setViewLoading(false);
                                                }
                                                else {
                                                    setSnackbarMessage(" not update wishlist");
                                                    setIssnackbar(true);
                                                    setViewLoading(false);
                                                }

                                            })
                                            .catch((err) => {
                                                console.log(err)
                                            })
                                }
                            }
                        ]
                    );
                }

            }
        } catch (error) {
            setViewLoading(false);
        }


    };
    const onRefresh = React.useCallback(() => {
        SetIsRefresh(true)
        GetProductList();
    }, []);
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <Loader visible={viewLoading} />
            <SearchHeader
                ref={searchHeaderRef}
                placeholder="Search..."
                placeholderColor="gray"
                style={{
                    suggestion: {
                      display:'none'
                    },
                  }}
                  onHide={()=>{
                    let ProductDataobj = [...ProductListTemp]
                    setProductData(ProductDataobj)
                  }}
                onClear={() => {
                    console.log(`Clearing input!`);
                    let ProductDataobj = [...ProductListTemp]
                    setProductList(ProductDataobj)
                }}
                onGetAutocompletions={async text => {
                    if (text) {
                        // const response = await fetch(
                        //     `http://suggestqueries.google.com/complete/search?client=firefox&q=${text}`,
                        //     {
                        //         method: `get`,
                        //     },
                        // );
                        // const data = await response.json();
                        // return data[1];
                        // } 
                        // else {
                        //         return [];
                        //     }
                        let ProductDataobj = [...ProductListTemp]
                        const results = ProductDataobj.filter((user) => {
                            console.log("user=>", user)
                            return user.articleName.toLowerCase().startsWith(text.toLowerCase());
                        });
                        setProductList(results)
                        return;
                    } else {
                        console.log("text", text)
                        let ProductDataobj = [...ProductListTemp]
                        setProductList(ProductDataobj)
                        return;
                    }
                }}
            />
            <ScrollView refreshControl={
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
                            <Text style={styles.headertext}>My Wishlist</Text>
                        </View>
                        <View style={styles.rows}>
                            <TouchableOpacity onPress={() => searchHeaderRef.current.show()} >
                                <AntDesign name="search1" size={22} color={Color.black} style={{ marginRight: 10, }} />
                            </TouchableOpacity>

                        </View>
                    </View>


                    <View style={styles.SimilarData}>
                        <FlatList
                            keyboardDismissMode={'on-drag'}
                            horizontal={false}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            data={ProductList}
                            numColumns={2} // set number of columns
                            columnWrapperStyle={styles.row} // space them out evenly
                            renderItem={({ item }) => (
                                <MyWishListItem
                                    item={item}
                                    onimagePress={OnClickProduct_Detail}
                                    onimage1Press={showModal}
                                    MyWishlistRemoved={MyWishlistRemoved}
                                />
                            )}
                            keyExtractor={({ item }, index) => index.toString()}
                        />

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
                        source={require('../assets/Images/qr.png')}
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
            <Snackbar
                visible={Issnackbar}
                onDismiss={onDismissSnackBar}
            // action={{
            //     label: 'Undo',
            //     onPress: () => {
            //         // Do something
            //     },
            // }}
            >
                {SnackbarMessage}
            </Snackbar>
            <Fabbutton />
        </SafeAreaView >
    );
};
const styles = StyleSheet.create({
    modalbtn: {
        marginHorizontal: 3,
        marginVertical: 5,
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
        shadowColor: Color.black,
        shadowOffset: { height: 0, width: 0 },
        shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
        shadowRadius: Platform.OS === 'android' ? 4 : 4,
        elevation: Platform.OS === 'android' ? 3 : 3,
    },
    alignItems: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 3,
    },
    filter1: {
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        color: Color.themeblack,
        lineHeight: 22,
        marginVertical: 5,
        marginLeft: 5,
    },
    labelInput: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Regular',
        marginTop: 5,
        marginBottom: 0,
        marginHorizontal: 10,
        alignContent: 'center',
    },
    card: {
        justifyContent: 'space-around',
        flexDirection: 'row',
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
    flex: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 15,
        alignItems: 'center',
    },
    bottomsheet: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingRight: 14,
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
    rows: {
        flexDirection: "row",
        alignItems: "center",
    },
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.41)',
    },

    arrow: {
        borderTopColor: 'white',
    },
    complaintitletext: {
        fontFamily: 'Poppins-Medium',
        lineHeight: 25,
        color: '#000',
        fontSize: SIZES.font18,
        marginLeft: 10,
    },
    bgwhite: {
        backgroundColor: 'white',
    },
    row: {
        flex: 1,
        // justifyContent: 'space-around',
    },
    alignSpace3: {
        flexDirection: 'row',
        marginHorizontal: 15,
        overflow: 'hidden',
        borderRadius: 8,
    },
    complainbtn: {
        backgroundColor: Color.white,
        paddingVertical: 10,
        paddingHorizontal: 20,
        marginRight: 5,
        marginLeft: 2,
        borderRadius: 8,
        flexDirection: 'row',

        alignItems: 'center',
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.23,
        shadowRadius: 1.1,
        elevation: 2,
        marginBottom: 15,
        // marginTop: 20,
    },
    alignSpace2: {
        marginHorizontal: 10,
        justifyContent: 'flex-end',
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: 0,
    },
    complaintext: {
        color: '#fff',
        fontSize: SIZES.font14,
        fontFamily: 'Poppins-Medium',
        lineHeight: 18,
    },
    complainbtn2: {
        backgroundColor: 'red',
        paddingVertical: 9,
        paddingHorizontal: 5,
        marginRight: 5,
        marginLeft: 2,
        borderRadius: 8,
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
        elevation: 2,
        marginBottom: 5,
    },
    complainbtn4: {
        backgroundColor: 'gray',
        paddingVertical: 9,
        paddingHorizontal: 5,
        marginRight: 5,
        marginLeft: 2,
        borderRadius: 8,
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
        elevation: 2,
        marginBottom: 5,
    },
    complainbtn3: {
        backgroundColor: 'green',
        paddingVertical: 9,
        paddingHorizontal: 5,
        marginRight: 5,
        marginLeft: 2,
        borderRadius: 8,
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
        elevation: 2,
        marginBottom: 5,
    },
    complainbtn1: {
        backgroundColor: 'yellow',

        paddingVertical: 9,
        paddingHorizontal: 5,
        marginRight: 5,
        marginLeft: 2,
        borderRadius: 8,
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
        elevation: 2,
        marginBottom: 5,
    },
    // FILTER
    arrow: {
        borderTopColor: 'white',
    },
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.41)',
    },
    content: {
        padding: 10,
        paddingVertical: 10,
        backgroundColor: 'white',
        borderRadius: 8,
        width: 140,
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
    iconbtnposition: {
        position: 'absolute',
        right: 10,
        top: 10,
    },
    closeicon: {
        position: 'absolute',
        right: 10,
        top: 10,
    },
    linktext: {
        fontSize: 18,
        fontFamily: 'Poppins-Mediam',
        marginVertical: 10,
        color: Color.black,
    },
    buttonContainer3: {
        marginHorizontal: 3,
        marginVertical: 5,
    },
    modalcontant: {
        alignItems: 'center',
    },
    flexrow: {
        flexDirection: 'row',
        marginLeft: 30,
    },
    iconmargin: {
        marginHorizontal: 4,
    },
    radiobuttonitem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    flexrow: {
        flexDirection: 'row',
        marginLeft: 30,
    },
    flex5: {
        borderTopColor: Color.gray,
        borderTopWidth: 0.5,
    },
    btn3Container: {
        marginHorizontal: 8,
    },
    flex1: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginHorizontal: 20,
        marginVertical: 10,
    },
    FilterBy: {
        fontSize: SIZES.font18,
        fontFamily: 'Poppins-SemiBold',
        paddingHorizontal: 8,
    },
    radiobuttonitem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    //   FILTER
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
        paddingHorizontal: 10,
        marginTop: 6,
    },
});

export default MyWishList;
