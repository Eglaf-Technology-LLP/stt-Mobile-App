import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    TextInput,
    SafeAreaView,
} from 'react-native';
// styles
import MainStyle from '../../Style/Styles';
import { ScrollView } from 'react-native-gesture-handler';
import { Button } from 'react-native-paper';
import Modal from 'react-native-modal';
import Ripple from 'react-native-material-ripple';
// import CheckBox from '@react-native-community/checkbox';
import { Checkbox } from 'react-native-paper';

// Constants
import { Color, mobileView, Shadow, SIZES } from '../../constants/Constants';
// components
import { LeftIconButton, TextButton } from '../../components/Button';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import MainTabScreen from '../../appnavigation/MainTabScreen';
import { Height } from '../../components/Height';

const AddCard = ({ navigation }) => {
    // CheckBox
    const [toggleCheckBox, setToggleCheckBox] = useState(false);
    // end CheckBox
    const backButtonClick = () => {
        navigation.goBack()
    }
    const [isModalVisible, setModalVisible] = useState(false);
    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <ScrollView>
                <View style={styles.header}>
                    <Ripple
                        style={styles.backarrow}
                        onPress={backButtonClick}>
                        <AntDesign name="arrowleft" size={21} color={Color.black} />
                    </Ripple>
                    <View>
                        <Text style={styles.icontext}>Add Payment method</Text>
                    </View>
                    <View style={styles.searchicons}>
                        <TouchableOpacity></TouchableOpacity>
                    </View>
                </View>
                <View>
                    <View style={styles.ColInput}>
                        <Text style={styles.labelInput}>Name on card</Text>
                        <TextInput
                            placeholder="Enter Name"
                            style={styles.Textbox}
                        />
                    </View>
                    <View style={styles.ColInput}>
                        <Text style={styles.labelInput}>Card number</Text>
                        <TextInput
                            placeholder="Enter Card number"
                            style={styles.Textbox}
                        />
                    </View>
                    <View style={styles.ColInput}>
                        <Text style={styles.labelInput}>Expire Date</Text>
                        <TextInput
                            placeholder="Enter Expire Date"
                            style={styles.Textbox}
                        />
                    </View>
                    <View style={styles.ColInput}>
                        <Text style={styles.labelInput}>Cvv</Text>
                        <TextInput
                            placeholder="Cvv"
                            style={styles.Textbox}
                        />
                    </View>
                    <View style={styles.checkboxcontainer}>
                        {/* <CheckBox
                            disabled={false}
                            value={toggleCheckBox}
                            onValueChange={newValue => setToggleCheckBox(newValue)}
                        /> */}
                        <Checkbox.Android
                            status={toggleCheckBox ? 'checked' : 'unchecked'}
                            onPress={() => setToggleCheckBox(!toggleCheckBox)}
                            color={Color.pink}
                        />
                        <Text style={styles.labelInput2}>Set as default payment method</Text>
                    </View>
                    <View style={styles.ColInput1}>
                        <View style={styles.buttonContainer}>
                            <LeftIconButton
                                showLoader={false}
                                title={'Save Change'}
                                color={Color.white}
                                backgroundColor={Color.themeColor}
                            />
                        </View>
                    </View>
                </View>
            </ScrollView>

            <Height height={50} />
            <MainTabScreen active='home' />
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    labelInput2: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 26,
        marginLeft: 10,
    },
    checkboxcontainer: {
        width: '90%',
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 17,
        marginVertical: 5,
    },
    textArea: {
        backgroundColor: 'white',
        fontSize: 16,
        fontFamily: 'Poppins-Medium',
        borderRadius: 4,
        marginHorizontal: 17,
        paddingHorizontal: 10,
        paddingHorizontal: 10,
        alignItems: 'flex-start',
        textAlignVertical: 'top',
        elevation: 2,
        width: '90%',
    },
    ColInput: {
        marginTop: 0,
        marginBottom: 5,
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
        ...Shadow,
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
    qrbackground: {
        backgroundColor: Color.white,
        height: 170,
        width: 170,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        elevation: 1,
    },
    btnrow: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    buttonContainer3: {
        width: '30%',

        marginHorizontal: 7,
    },
    ColInput1: {
        alignItems: 'center',
    },
    bgModal: {
        alignItems: 'center',
        borderRadius: 18,
        padding: 0,
        marginBottom: 10,
    },
    buttonContainer: {
        paddingVertical: 20,
        paddingHorizontal: 20,
        width: mobileView ? '80%' : '40%',
    },
    textallow: {
        color: Color.black,
        fontSize: 18,
        fontFamily: 'Poppins-SemiBold',
        textAlign: 'center',
        marginLeft: 0,
    },
    labelInput: {
        color: Color.black,
        fontSize: SIZES.font15,
        fontFamily: 'Poppins-Medium',
        lineHeight: 18,
        marginLeft: 15,
        marginVertical: 4,
        alignContent: 'center',
    },
    Textbox: {
        marginHorizontal: 17,
        paddingHorizontal: 10,
        alignContent: 'center',
        backgroundColor: 'white',
        borderRadius: 6,
        elevation: 2,
        paddingHorizontal: 20,
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        paddingTop: 10,
        borderRadius: 10,
        paddingBottom: 10,
    },

    ModalBody: {
        paddingVertical: 16,
    },
    QRCodeImage: {
        height: 160,
        width: 160,
    },
});

export default AddCard;
