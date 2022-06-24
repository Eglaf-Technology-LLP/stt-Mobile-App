//import liraries
import React, { Component } from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Color } from '../constants/Constants';
import YoutubePlayer from 'react-native-youtube-iframe';
import Modal from 'react-native-modal';

export const VideoPlayerModal = props => {
  const { visible, onPressclose, videoId, play, onChangeState } = props;
  return (
    <View style={styles.flex1} >
      <Modal 
      backdropOpacity={0.4}
      isVisible={visible}  >
        <View style={styles.bgModal}>
          <TouchableOpacity style={styles.posclose1} onPress={onPressclose}>
            <AntDesign name="close" size={24} color={Color.white} />
          </TouchableOpacity>

          <YoutubePlayer
            height={200}
            width={'98%'}
            play={play}
            videoId={videoId}
            onChangeState={onChangeState}
          />
        </View>
      </Modal>
    </View>
  );
};
const styles = StyleSheet.create({
  bgModal: {
    backgroundColor: 'transparent',
    alignItems: 'center',
    overflow: 'hidden',
    // borderRadius: 10,
    justifyContent: 'center',
    paddingTop: 10,
    paddingHorizontal: 6,
    zIndex: -1,
  },
  posclose1: {
    position: 'absolute',
    top: 15,
    right: 10,
    zIndex: 1,

  },


});
