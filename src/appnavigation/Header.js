import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
// Icon
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// Constants
import { Color, Shadow } from '../constants/Constants';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';


// create a component
const Header = props => {
    const navigation = useNavigation();
    return (
        <View
            style={styles.tabbarcontainer}
        >
            <TouchableOpacity
                onPress={()=> {navigation.toggleDrawer();}}
                style={styles.sidebarbtn}>
                <MaterialIcons name="notes" color={Color.black} size={30} />
            </TouchableOpacity>

            <TouchableOpacity>
                <Image
                    source={require('../assets/Images/Sttlogo.png')}
                    style={styles.logoimg}
                />
            </TouchableOpacity>


        </View>
    );
};
export default Header;

const styles = StyleSheet.create({
    sidebarbtn: {
        paddingLeft: 0,
        borderRadius: 5,
    },
    logoimg: {
        height: 35,
        width: 30,
    },
    tabbarcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingVertical: 8,
        ...Shadow,
        backgroundColor: Color.white,
    }
})