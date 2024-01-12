

import React, { Component } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

const webview = (props) => {
  const _onNavigationStateChange = (webViewState) => {
    console.log("webViewState===>", webViewState.url)
    if (webViewState.url === "https://39e8-2402-a00-404-2f26-a830-6059-c503-d9f3.ngrok-free.app/Buds/Success") {
      props?.onSuccess();
    }
    else if (webViewState.url === "https://39e8-2402-a00-404-2f26-a830-6059-c503-d9f3.ngrok-free.app/Buds/Failure") {
      props?.onFailure();
    }

  }
 
  return <WebView source={{ uri: props?.url }} style={{ flex: 1 }}
    onNavigationStateChange={_onNavigationStateChange} />;
}

export default webview;