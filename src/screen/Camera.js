import React, {useState, } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
} from 'react-native';

import { ScrollView } from 'react-native-gesture-handler';
import {Button,} from 'react-native-paper';
// iconsList
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const Camera = ({ navigation }) => {
     return (


        <View style={styles.maincontainer}>
            <ScrollView>
               
                <View style={styles.margin}>
                    <Text style={styles.signtitle}>Camera</Text>
                </View>
                

            </ScrollView>
            
        </View>


    );
};
const styles = StyleSheet.create({
    signtitle: {
        color: '#01337C',
        fontSize: 23,
        textAlign: 'center',
        fontWeight: '400',
    },
    margin: {
        marginHorizontal: 15,
        marginVertical: 15,
    },

    maincontainer: {
        flex: 1,
        paddingBottom: 61,
        backgroundColor: '#FBFBFB',
    },


});

export default Camera;
