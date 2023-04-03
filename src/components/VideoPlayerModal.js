//import liraries
import React, { Component, useRef, useState } from 'react';
import { TouchableOpacity, StyleSheet, View,Platform } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Color } from '../constants/Constants';
import YoutubePlayer from 'react-native-youtube-iframe';
// import VideoPlayer from 'react-native-video-player'
import Modal from 'react-native-modal';
import Video from 'react-native-video';
import
MediaControls, { PLAYER_STATES }
  from 'react-native-media-controls';

export const VideoPlayerModal = props => {
  const { visible, onPressclose, videoId, play, onChangeState, VedioUrl, isYoutubleLink, backdropOpacity, visible1, onFullScreenChange } = props;
  const videoPlayer = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const [
    playerState, setPlayerState
  ] = useState(PLAYER_STATES.PLAYING);
  const [screenType, setScreenType] = useState('cover');

  const onSeek = (seek) => {
    videoPlayer.current.seek(seek);
  };

  const onPaused = (playerState) => {
    setPaused(!paused);
    setPlayerState(playerState);
  };

  const onReplay = () => {
    setPlayerState(PLAYER_STATES.PLAYING);
    videoPlayer.current.seek(0);
  };
  const onProgress = (data) => {
    if (!isLoading && playerState !== PLAYER_STATES.ENDED) {
      setCurrentTime(data.currentTime);
    }
  };
  const onLoad = (data) => {
    setDuration(data.duration);
    setIsLoading(false);
  };
  const onLoadStart = (data) => setIsLoading(true);
  const onEnd = () => setPlayerState(PLAYER_STATES.ENDED);
  const onSeeking = (currentTime) => setCurrentTime(currentTime);
  //Video Player Section End"
  console.log("isYoutubleLink", isYoutubleLink)
  const onFullScreen = () => {
    setIsFullScreen(isFullScreen);
    // if (screenType == 'content') setScreenType('cover');
    // else setScreenType('content');
  };
  return (
    <View>
      {/* <View style={styles.flex1} >*/}
      {/* <Modal
          backdropOpacity={backdropOpacity}
          isVisible={visible}  >
          <View style={styles.bgModal}>
            <TouchableOpacity style={styles.posclose1} onPress={onPressclose}>
              <AntDesign name="close" size={24} color={Color.white} />
            </TouchableOpacity>
            {isYoutubleLink === false ?
              <Video
                onEnd={onEnd}
                onLoad={onLoad}
                onLoadStart={onLoadStart}
                onProgress={onProgress}
                paused={paused}
                ref={videoPlayer}
                resizeMode={screenType}
                source={VedioUrl}
                style={{ height: 200, width: '100%' }}
              />
              :
              <YoutubePlayer
                height={200}
                width={'100%'}
                play={play}
                videoId={videoId}
                onChangeState={onChangeState}
              />
            }
            <MediaControls
              duration={duration}
              isLoading={isLoading}
              mainColor="#333"
              onPaused={onPaused}
              onReplay={onReplay}
              onSeek={onSeek}
              onSeeking={onSeeking}
              playerState={playerState}
              progress={currentTime}
            />
          </View>
        </Modal> 
        </View> */}

      {
        isYoutubleLink === false ?
          <View style={styles.flex1} >
            <Modal
              backdropOpacity={backdropOpacity}
              isVisible={visible}  >
              <View style={styles.bgModal}>
                <TouchableOpacity style={styles.posclose1} onPress={onPressclose}>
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
                  style={{ height: 200, width: '100%' }}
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
                />
              </View>
            </Modal>
          </View>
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
