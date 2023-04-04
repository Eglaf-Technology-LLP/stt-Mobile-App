//import liraries
import React, { Component, useRef, useState } from 'react';
import { TouchableOpacity, StyleSheet, View, Platform, Dimensions, Modal } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Color } from '../constants/Constants';
import YoutubePlayer from 'react-native-youtube-iframe';
// import VideoPlayer from 'react-native-video-player'
// import Modal from 'react-native-modal';
import Video from 'react-native-video';
import Orientation from 'react-native-orientation-locker';
import
MediaControls, { PLAYER_STATES }
  from 'react-native-media-controls';
const screenHeight = Dimensions.get('screen').height;
const screenWidth = Dimensions.get('screen').width;
export const VideoPlayerModal = props => {
  const { visible, onPressclose, videoId, play, onChangeState, VedioUrl, isYoutubleLink, backdropOpacity, visible1, onFullScreenChange } = props;
  const videoPlayer = useRef(null);
  const [duration, setDuration] = useState(0);
  const [paused, setPaused] = useState(true);

  const [currentTime, setCurrentTime] = useState(0);
  const [playerState, setPlayerState] = useState(PLAYER_STATES.PAUSED);
  const [isLoading, setIsLoading] = useState(true);
  const [screenType, setScreenType] = useState('cover');
  const [isFullScreen, setIsFullScreen] = useState(false);

  const onSeek = (seek) => {
    videoPlayer?.current.seek(seek);
  };

  const onPaused = (newState) => {
    setPaused(!paused);
    setPlayerState(newState);
  };

  // const onReplay = () => {
  //   setPlayerState(PLAYER_STATES.PLAYING);
  //   videoPlayer.current.seek(0);
  // };
  const onReplay = () => {
    videoPlayer?.current.seek(0);
    setCurrentTime(0);
    if (Platform.OS === 'android') {
      setPlayerState(PLAYER_STATES.PAUSED);
      setPaused(true);
    } else {
      setPlayerState(PLAYER_STATES.PLAYING);
      setPaused(false);
    }
  };
  const onProgress = (data) => {
    if (!isLoading) {
      setCurrentTime(data.currentTime);
    }
  };
  const onLoad = (data) => {
    setDuration(Math.round(data.duration));
    setIsLoading(false);
  };
  const onLoadStart = () => setIsLoading(true);
  const onEnd = () => setPlayerState(PLAYER_STATES.ENDED);
  const onSeeking = (currentVideoTime) => setCurrentTime(currentVideoTime);
  //Video Player Section End"
  console.log("isYoutubleLink", isYoutubleLink)
  const onFullScreen = () => {
    if (!isFullScreen) {
      Orientation.lockToLandscape();
    } else {
      if (Platform.OS === 'ios') {
        Orientation.lockToPortrait();
      }
      Orientation.lockToPortrait();
    }
    setIsFullScreen(!isFullScreen);
  };

  return (
    <>
      {
        isYoutubleLink === false ?
          // <View style={styles.flex1} >
          //   <Modal
          //     backdropOpacity={backdropOpacity}
          //     isVisible={visible}  >
          visible && VedioUrl ?
            <View style={styles.bgModalNew}>
              <View style={{
                width: '100%',
              }}>
                <TouchableOpacity style={styles.posclose1} onPress={() => { onPressclose(), Orientation.lockToPortrait(), setIsFullScreen(false) }}>
                  <AntDesign name="close" size={24} color={Color.white} />
                </TouchableOpacity>
                <Video
                  onEnd={onEnd}
                  onLoad={onLoad}
                  onLoadStart={onLoadStart}
                  onProgress={onProgress}
                  paused={paused}
                  ref={videoPlayer}
                  resizeMode={screenType}
                  source={VedioUrl}
                  // style={[styles.backgroundVideo]}
                  style={isFullScreen ? styles.backgroundVideoFullScreen : styles.backgroundVideo}
                  onFullScreen={isFullScreen}
                />
                <MediaControls
                  duration={duration}
                  isLoading={isLoading}
                  mainColor="#333"
                  onPaused={onPaused}
                  onReplay={onReplay}
                  onSeek={onSeek}
                  onSeeking={onSeeking}
                  playerState={playerState}
                  onFullScreen={onFullScreen}
                  progress={currentTime}
                  isFullScreen={isFullScreen}
                  style={isFullScreen ? styles.backgroundVideoFullScreen : styles.backgroundVideo}
                />
              </View>
            </View>
            : <></>
          // <View style={styles.bgModalNew}>
          //   {visible ?
          //     <View style={[{ marginHorizontal: isFullScreen ? 50 : 0 }]}>
          //       <TouchableOpacity style={styles.posclose1} onPress={() => { onPressclose; Orientation.lockToPortrait(); }}>
          //         <AntDesign name="close" size={24} color={Color.white} />
          //       </TouchableOpacity>
          //       <Video
          //         onEnd={onEnd}
          //         onLoad={onLoad}
          //         onLoadStart={onLoadStart}
          //         posterResizeMode={'cover'}
          //         onProgress={onProgress}
          //         paused={paused}
          //         ref={(ref) => (videoPlayer.current = ref)}
          //         resizeMode={'cover'}
          //         source={VedioUrl}
          //         style={styles.backgroundVideo}
          //       />
          //       <MediaControls
          //         isFullScreen={isFullScreen}
          //         duration={duration}
          //         isLoading={isLoading}
          //         progress={currentTime}
          //         onFullScreen={onFullScreen}
          //         onPaused={onPaused}
          //         onReplay={onReplay}
          //         onSeek={onSeek}
          //         onSeeking={onSeeking}
          //         mainColor="#333"
          //         playerState={playerState}
          //         style={isFullScreen ? styles.backgroundVideoFullScreen : styles.backgroundVideo}
          //       // sliderStyle={isFullScreen ? { containerStyle: styles.mediaControls, thumbStyle: {}, trackStyle: {} } : { containerStyle: {}, thumbStyle: {}, trackStyle: {} }}
          //       />
          //     </View>
          //     : <></>}
          // </View>
          :
          isYoutubleLink === true ?
            <View style={styles.flex1} >
              <Modal
                backdropOpacity={backdropOpacity}
                isVisible={visible1}>
                <View style={styles.bgModal}>
                  <TouchableOpacity style={styles.posclose1} onPress={onPressclose}>
                    <AntDesign name="close" size={24} color={Color.white} />
                  </TouchableOpacity>
                  <YoutubePlayer
                    height={200}
                    width={'100%'}
                    play={play}
                    videoId={videoId}
                    onChangeState={onChangeState}
                    onFullScreenChange={onFullScreenChange}
                  />
                </View>
              </Modal>
            </View>
            : <></>
      }

    </>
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
  bgModalNew: {
    // backgroundColor: 'red',
    // height:screenHeight,
    // width:screenWidth,
    // alignItems: 'center',
    // overflow: 'hidden',
    // borderRadius: 10,
    // justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center'
    , position: 'absolute',
    zIndex: 99,
    top: 0,
    right: 0,
    left: 0,
    bottom: 0

  },
  posclose1: {
    position: 'absolute',
    top: 15,
    right: 10,
    zIndex: 1,

  },
  backgroundVideo: {
    height: 250,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  mediaControls: {
    // width: screenHeight - 170,
    // height: '100%',
    // flex: 1,
    // alignSelf: Platform.OS === 'android' ? screenHeight < 800 ? 'center' : 'flex-start' : 'center',
  },
  backgroundVideoFullScreen: {
    height: '100%',
    width: '100%',
  },


});
