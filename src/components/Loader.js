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
        // <Modal
        //     visible={visible}
        //     transparent={true}
        //     animationType={'fade'}

        // >
        <>

            {visible ?
                <View style={[styles.container,{backgroundColor:Color.darkblack.concat(5)}]}>
                    <ActivityIndicator
                        size={'large'}
                        color={Color.fbBlue}
                    />
                </View> :
                <></>
            }
        </>

        // </Modal>
    );
};

// define your styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: Color.black.concat(7),
        position: 'absolute',
        zIndex: 99,
        top: 0,
        bottom: 0,
        right: 0,
        left: 0,
    },
});

//make this component available to the app
export default Loader;
