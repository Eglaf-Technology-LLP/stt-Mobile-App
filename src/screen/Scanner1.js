import React, { Component, useRef } from "react";
import {
    StyleSheet,
    Text,
    View,
} from "react-native";
import { RNCamera } from "react-native-camera";

const Scanner1 = () => {
    const cameraRef = useRef();
    const onBarCodeRead = data => {
        alert('success', data)
    };

    return (
        <View style={styles.container}>
            <RNCamera
                barCodeTypes={[RNCamera.Constants.BarCodeType.qr]}
                // flashMode={RNCamera.Constants.FlashMode.on}
                style={styles.preview}
                onBarCodeRead={onBarCodeRead}
                ref={cameraRef}
                // captureAudio={false}
            >
            </RNCamera>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "row"
    },
    preview: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center"
    }
});

export default Scanner1;