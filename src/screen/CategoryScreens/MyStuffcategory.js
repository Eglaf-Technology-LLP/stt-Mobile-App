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
    RefreshControl
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

// styles
import MainStyle from '../../Style/Styles';
// iconsList
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';
import { Button, Menu, Divider, Provider, Modal, List } from 'react-native-paper';
import Ripple from 'react-native-material-ripple';
import { Popover, usePopover } from 'react-native-modal-popover';
import SearchHeader from 'react-native-search-header';
// Constants
import { Color, Shadow, SIZES } from '../../constants/Constants';
import Loader from '../../components/Loader';
import config from '../../../config';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { deleteallCategory, getallCategory, getallCategorywithsubCategory } from '../../app/Api/CategoryApi/api';
const MyStuffcategory = ({ route }) => {
    const navigation = useNavigation();
    // console.log("route.props",route)
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const searchHeaderRef = React.useRef(null);
    const backButtonClick = () => {
        navigation.goBack()
    }
    const {
        openPopover,
        closePopover,
        popoverVisible,
        touchableRef,
        popoverAnchorRect,
    } = usePopover();

    const [expanded5, setExpanded5] = React.useState(true);

    const handlePress5 = () => setExpanded5(!expanded5);
    //   const handlePressTShirt = () => {
    //     navigation.navigate('EditCategory');
    //   };
    const [isRefresh, SetIsRefresh] = useState(false)
    const [expanded, setExpanded] = React.useState(true);
    const handlePress = () => setExpanded(!expanded);

    const [visible, setVisible] = React.useState(false);
    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    const [visible1, setVisible1] = React.useState(false);
    const [CategoryList, setCategoryList] = useState([]);
    const [viewLoading, setViewLoading] = useState(false);
    const showModal = () => setVisible1(true);
    const hideModal = () => setVisible1(false);
    const containerStyle = {
        backgroundColor: 'white',
        // padding: 20,
        marginHorizontal: 30,
        borderRadius: 10,
    };

    useEffect(() => {
        GetCategoryList();
        const unsubscribe = navigation.addListener('focus', () => {
            GetCategoryList();
            //TempCall();
        });
        return unsubscribe;
    }, []);

    // const GetCategoryList = () => {
    //     setCategoryList([]);
    //     setViewLoading(true);
    //     AsyncStorage.getItem("UserId")
    //         .then((value) => {
    //             value = "620202488a12a21da0b536fe";
    //             if (value !== "" && value != undefined && value != null) {
    //                 fetch(config.apiUrl + "Category/AppCategoryListwithsubcategory",
    //                     {
    //                         method: "GET",
    //                         headers: {
    //                             'Content-Type': 'application/json',
    //                             "userCompanyID": value,
    //                         },
    //                     })
    //                     .then((resp) => {
    //                         resp.json().then((result) => {
    //                             setViewLoading(false);
    //                             if (result !== null) {
    //                                 setCategoryList(result);
    //                             }
    //                             else {
    //                                 setCategoryList([]);
    //                             }
    //                         });
    //                     }).catch((error) => {
    //                         setViewLoading(false);
    //                         setCategoryList([]);
    //                     });

    //             }
    //             else {
    //                 setViewLoading(false);
    //                 setCategoryList([]);
    //             }

    //         })

    // }
    const GetCategoryList = () => {
        setCategoryList([]);
        if (user !== null && user !== "" && user !== undefined) {
            setViewLoading(true);
            console.log("user=>", user?.id)
            getallCategorywithsubCategory(user?.id, "", auth0Tokeninfo?.accessToken)
                .then((res) => {
                    setViewLoading(false);
                    setCategoryList(res.data);
                    SetIsRefresh(false)
                })
                .catch((err) => {
                    setCategoryList([]);
                    console.log(err)
                    SetIsRefresh(false)
                    setViewLoading(false);
                })
        }
        else {
            SetIsRefresh(false)
            setViewLoading(false);
        }
    }

    const CategorycheckBoxupdate = (CItem, Subitem) => {
        navigation.navigate('AddNew', { CItem, Subitem });
    }
    const AddMyReminderCategory = (CItem, Subitem) => {
        navigation.navigate('AddMyReminders', { CItem, Subitem });
    }
    const onRefresh = React.useCallback(() => {
        SetIsRefresh(true)
        GetCategoryList()
    }, []);
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <Loader visible={viewLoading} />
            <Provider>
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
                                <Text style={styles.headertext}>My Categories</Text>
                            </View>
                            <View style={styles.icon}>
                                <View>
                                    <TouchableOpacity
                                        onPress={() => {
                                            navigation.navigate('AddNewCategory', {});
                                        }}>
                                        <Feather
                                            name="plus"
                                            size={24}
                                            color="black"
                                            style={styles.margin}
                                        />
                                    </TouchableOpacity>

                                </View>
                            </View>
                        </View>
                        <View>
                            <List.Section style={styles.color1}>
                                {
                                    CategoryList.length > 0 ?
                                        CategoryList.map((item, i) => (
                                            <List.Accordion
                                                key={i}
                                                style={styles.color}
                                                title={item.name}
                                                titleStyle={styles.maintitle}
                                                left={props => (
                                                    <View {...props} style={styles.Wbg}>
                                                        <Text style={styles.Wtext}>{item.name.charAt(0).toUpperCase()}</Text>
                                                    </View>
                                                )}>
                                                {item.subCategoryModelList.map((subCategory, subindex) => (
                                                    <View style={styles.checkboxcontainer} key={"subindex" + subindex}>
                                                        {/* <View>
                                                            <CheckBox
                                                                disabled={false}
                                                                value={subCategory.isDeleted}
                                                                onValueChange={(e) => { CategorycheckBoxupdate(item ,subCategory) }}
                                                            />
                                                        </View> */}
                                                        {/* <Text style={styles.liststyle}>{subCategory.name}</Text> */}
                                                        {
                                                            route.params.pageName === "AddNew" ?
                                                                <View>
                                                                    <TouchableOpacity onPress={(e) => { CategorycheckBoxupdate(item, subCategory) }}>
                                                                        <Text style={styles.liststyle}>{subCategory.name}</Text>

                                                                    </TouchableOpacity>
                                                                </View>
                                                                : <View>
                                                                    <TouchableOpacity onPress={(e) => { AddMyReminderCategory(item, subCategory) }}>
                                                                        <Text style={styles.liststyle}>{subCategory.name}</Text>

                                                                    </TouchableOpacity>
                                                                </View>}
                                                    </View>
                                                ))}
                                            </List.Accordion>
                                        ))
                                        : <></>
                                }
                            </List.Section>
                        </View>
                    </View>

                </ScrollView>

            </Provider>
            <Height height={50} />
            <MainTabScreen active='home' />
        </SafeAreaView>


    );
};
const styles = StyleSheet.create({
    checkboxcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 17,
        marginVertical: 5,
    },

    maintitle: {
        fontSize: 16,
        color: Color.black,
        fontFamily: 'Poppins-Bold',
        lineHeight: 23,

    },
    liststyle: {
        paddingVertical: 0,
        color: Color.black,
        fontSize: 15,
        ///width: '70%'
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
    headertext: {
        fontSize: 20,
        fontFamily: 'Poppins-Medium',
        color: Color.black,
        lineHeight: 28,
    },
    icontext: {
        justifyContent: 'center',
        flexDirection: 'row',
    },
    color1: {
        // backgroundColor: 'white',
        marginHorizontal: 10,
        borderRadius: 10,
        marginVertical: 10,
    },
    color: {
        backgroundColor: Color.themebg,

    },
    delettext: {
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        color: Color.themeblack,
        lineHeight: 18,
        marginLeft: 5,
    },
    sidebarItem: {
        paddingVertical: 0,
        marginTop: 0,
        alignContent: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
    },
    mainWrapper: {
        height: '100%',
        width: '100%',
        backgroundColor: Color.white,
        paddingBottom: 60,
    },
    container: {
        backgroundColor: Color.white,
        height: '100%',
    },
    absolute: {
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
    },
    // MainTitle: {
    //   fontSize: 15,
    //   fontFamily: 'Poppins-Regular',
    //   color: Color.themeblack,
    //   lineHeight: 18,
    // },
    SubTitle: {
        color: '#1A1A1A',
        fontSize: 15,
        fontFamily: 'Poppins-Medium',
        // height: 20,
        // alignContent: 'center',
        // justifyContent: 'center',
    },

    filter1: {
        paddingHorizontal: 17,
        paddingTop: 15,
        paddingBottom: 8,
    },
    content: {
        padding: 0,
        backgroundColor: 'white',
        borderRadius: 8,
        width: 150,
    },
    arrow: {
        borderTopColor: 'white',
    },
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.41)',
    },
    textcolor: {
        color: Color.black,
        fontSize: SIZES.font12,
    },
    canclebtn: {
        borderWidth: 0.5,
        borderColor: 'black',
        marginTop: 20,
        padding: 0,
        marginRight: 10,
        color: 'black',
    },
    okbtn: {
        borderWidth: 0.5,
        backgroundColor: Color.gray,
        marginTop: 20,
        paddingVertical: 0,
    },
    modaltexttext: {
        fontSize: 18,
        color: 'black',
    },

    modalheadertext: {
        fontSize: 15,
        color: Color.white,
        fontFamily: 'Poppins-SemiBold',
        lineHeight: 20,
    },
    flexbutton: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    modaltext: {
        padding: 10,
    },
    modalheader: {
        backgroundColor: 'red',
        padding: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    margin: {
        marginHorizontal: 9,
    },
    icontext: {
        fontSize: 20,
    },
    icon: {
        flexDirection: 'row',
    },
    header: {
        flexDirection: 'row',
        height: 49,
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 5,
        paddingLeft: 20,
        paddingRight: 15,
    },
    Wtext: {
        fontSize: 15,
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        lineHeight: 20,
    },
    Wbg4: {
        height: 37,
        width: 37,
        backgroundColor: '#AF0020',
        borderRadius: 100,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    Wbg3: {
        height: 37,
        width: 37,
        backgroundColor: '#888888',
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    Wbg2: {
        height: 37,
        width: 37,
        backgroundColor: '#89CA00',
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    Wbg1: {
        height: 37,
        width: 37,
        backgroundColor: '#FF2B1E',
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    Wbg1: {
        height: 37,
        width: 37,
        backgroundColor: '#FF2B1E',
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    Wbg: {
        height: 37,
        width: 37,
        backgroundColor: '#F2CF18',
        borderRadius: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    container: {
        backgroundColor: Color.white,
        height: '100%',
    },
});

export default MyStuffcategory;
