import React from 'react';
import {StyleSheet} from 'react-native';
import {Color} from '../constants/Constants'

const MainStyle = StyleSheet.create({
    safeAreaView: {
        flex: 1,
        backgroundColor:Color.themebg,
    },
    scroll: {
        flex: 1,
    },
});
export default MainStyle