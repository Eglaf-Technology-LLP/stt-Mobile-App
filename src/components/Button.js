//import liraries
import React, { Component } from 'react';
import { View, Text, StyleSheet, Platform, Pressable, ActivityIndicator } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Color, Shadow } from '../constants/Constants';
import Ripple from 'react-native-material-ripple';

export const LeftIconButton = props => {
  const { backgroundColor, title, color, ref, icon2, icon, onPress, isShadow, showLoader } = props;

  return (
    <View style={LeftIconButtonstyles.container}>
      <Ripple
        rippleColor={Color.white}
        rippleSize={400}
        ref={ref}
        style={[
          LeftIconButtonstyles.buttonBody,

          { backgroundColor: backgroundColor },
          { paddingHorizontal: icon ? 0 : 10 }
        ]}
        onPress={onPress}>
        {icon ? (
          <AntDesign
            style={LeftIconButtonstyles.icon}
            name={icon}
            color={color}
            size={16}
          />
        ) : (
          <MaterialCommunityIcons
            style={LeftIconButtonstyles.icon}
            name={icon2}
            color={color}
            size={16}
          />
        )}
        <Text
          style={[
            LeftIconButtonstyles.text,
            { color: color, paddingRight: icon ? 15 : 15 },
          ]}>
          {title}
        </Text>
        <View style={{ position: 'absolute', top: 0, bottom: 0, right: 0, left: 0, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator animating={showLoader} size="small" color="#00ff00" />

        </View>
      </Ripple>
    </View>
  );
};
// define your styles
const LeftIconButtonstyles = StyleSheet.create({
  container: {
    width: '100%',
  },

  buttonBody: {
    height: 40,
    marginVertical: 5,
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 0,
    backgroundColor: Color.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
  },
  text: {
    color: Color.white,
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    lineHeight: 20,
  },
  icon: {
    paddingHorizontal: 10,
    // paddingBottom: 3,
  },
});

export const RightIconButton = props => {
  const { backgroundColor, title, color, icon, onPress, isShadow } = props;

  return (
    <View style={RightIconButtonstyles.container}>
      <Ripple
        style={[
          RightIconButtonstyles.buttonBody,
          isShadow ? RightIconButtonstyles.shadowValue : {},
          { backgroundColor: backgroundColor, },

        ]}
        onPress={onPress}>
        <Text
          style={[
            RightIconButtonstyles.text,
            { color: color, paddingRight: icon ? 10 : 0 },
          ]}>
          {title}
        </Text>
        {icon ? (
          <AntDesign
            style={RightIconButtonstyles.icon}
            name={icon}
            color={color}
            size={20}
          />
        ) : (
          <></>
        )}
      </Ripple>
    </View>
  );
};
// define your styles
const RightIconButtonstyles = StyleSheet.create({
  container: {
    width: '100%',
  },

  buttonBody: {
    height: 45,
    marginVertical: 5,
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
    paddingHorizontal: 0,
    backgroundColor: Color.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    flexDirection: 'row',
  },
  text: {
    color: Color.white,
    fontSize: 14,
    fontWeight: '700',
  },
  icon: {
  },
});

export const RoundButton = props => {
  const { onPress } = props;

  return (
    <Ripple onPress={onPress} style={RoundStyle.container}>
      <AntDesign name={'plus'} size={25} color={Color.white} />
    </Ripple>
  );
};
// define your styles
const RoundStyle = StyleSheet.create({
  container: {
    height: 50,
    width: 50,
    borderRadius: 75,
    backgroundColor: Color.blue,
    position: 'absolute',
    right: 20,
    bottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Color.black,
    shadowOffset: { height: 0, width: 0 },
    shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    shadowRadius: Platform.OS === 'android' ? 4 : 4,
    elevation: Platform.OS === 'android' ? 3 : 3,
  },
});
export const RoundIconButton = props => {
  const { onPress, icon, color } = props;

  return (
    <View>
      <Pressable onPress={onPress} style={RoundIconButtonStyle.container}>
        <MaterialCommunityIcons name={icon} size={25} color={color} />
      </Pressable>
    </View>
  );
};
// define your styles
const RoundIconButtonStyle = StyleSheet.create({
  container: {
    height: 45,
    width: 45,
    borderRadius: 50,
    backgroundColor: Color.white,

    justifyContent: 'center',
    alignItems: 'center',
    ...Shadow,

  },
});
export const HorizontalButton = props => {
  const { height, backgroundColor, title, color, icon, onPress, isShadow, icon1 } = props;

  return (
    <View style={HorizontalButtonStyle.container}>
      <Ripple
        rippleColor={Color.gray}
        rippleSize={200}
        rippleContainerBorderRadius={10}
        style={[

          HorizontalButtonStyle.buttonBody,
          isShadow ? HorizontalButtonStyle.shadowValue : {},
          { backgroundColor: backgroundColor },
          { height: height },
        ]}
        onPress={onPress}>
        {icon ? (
          <MaterialCommunityIcons
            style={HorizontalButtonStyle.icon}
            name={icon}
            color={color}
            size={22}
          />
        )
          : icon1 ? (
            <Ionicons
              style={HorizontalButtonStyle.icon}
              name={icon1}
              color={color}
              size={22}
            />
          ) : (
            <></>
          )}
        <Text
          style={[
            HorizontalButtonStyle.text,
            { color: color, paddingRight: icon ? 0 : 0 },
          ]}>
          {title}
        </Text>
      </Ripple>
    </View>
  );
};
// define your styles
const HorizontalButtonStyle = StyleSheet.create({
  container: {
    width: '100%',
  },

  buttonBody: {
    marginVertical: 5,
    paddingVertical: 15,
    paddingHorizontal: 5,
    backgroundColor: Color.white,
    borderRadius: 10,
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...Shadow,
    // shadowColor: Color.black,
    // shadowOffset: { height: 0, width: 0 },
    // shadowOpacity: Platform.OS === 'android' ? 0.5 : 0.5,
    // shadowRadius: Platform.OS === 'android' ? 4 : 4,
    // elevation: Platform.OS === 'android' ? 3 : 3,
  },
  text: {
    color: Color.white,
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
  },
  icon: {
    paddingHorizontal: 10,
    paddingBottom: 3,
  },
});
