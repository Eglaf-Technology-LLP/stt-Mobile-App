//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, Modal } from 'react-native';
import { Color } from '../constants/Constants';
import {
    ActivityIndicator,
} from 'react-native-paper';

// create a component
const Loader = (props) => {

    const { visible } = props;

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType={'fade'}
        >
            <View style={styles.container}>
                <ActivityIndicator
                    size={'large'}
                    color={Color.fbBlue}
                />
            </View>
        </Modal>
    );
};

// define your styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Color.white0,
    },
});

//make this component available to the app
export default Loader;
