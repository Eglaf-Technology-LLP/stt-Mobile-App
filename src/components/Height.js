//import liraries
import React, { useState, useEffect } from 'react';
import { View, Keyboard, StyleSheet, Platform, Pressable, ActivityIndicator } from 'react-native';

export const Height = props => {
    const { height } = props;
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true); // or some other action
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false); // or some other action
            }
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }, []);
    return (
        <>
            <View style={{ height: isKeyboardVisible === true ? 0 : height }}>
            </View>
        </>

    );
};
