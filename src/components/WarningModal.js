import React from 'react';
import { Pressable, Text, View, Dimensions, Platform } from 'react-native';
import Modal from 'react-native-modal';
import { Color, fontFamily } from '../constants/Constants';
import { dynamicSize, getFontSize } from '../constants/Responsive';
const deviceWidth = Dimensions.get("window").width;
const deviceHeight = Dimensions.get("window").height;
const WarningModal = ({ visible, description, onClose, iserror, onsubmit }) => {
  return (
    <Modal
      transparent
      animationType="slide"
      isVisible={visible}
      customBackdrop={<View style={{
        flex: 1,
        backgroundColor: '#000'.concat('9'),
        justifyContent: 'center',
      }} />}
    >

      <View
        style={{
          backgroundColor: Color.white,
          marginHorizontal: dynamicSize(40),
          borderRadius: dynamicSize(10),
          padding: dynamicSize(10),
          alignItems: 'center',
          borderRadius: 10,
          borderWidth: 0.5,
        }}>
        <Text
          style={{
            fontSize: getFontSize(15),
            color: 'black',
            fontFamily: 'Poppins-SemiBold',
            marginVertical: dynamicSize(10),
          }}>
          Are you sure?

        </Text>
        <View style={{ marginHorizontal: 5, }}>
          <Text
            style={{
              color: 'black',
              marginBottom: dynamicSize(20),
              fontSize: getFontSize(14),
              textAlign: 'center',
              fontFamily: 'Poppins-Regular',
            }}>
            {description}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', }}>
          <Pressable
            onPress={() => {
              onClose && onClose();
            }}
            style={{
              backgroundColor: Color.red,
              width: '40%',
              height: dynamicSize(50),
              borderRadius: dynamicSize(10),
              marginRight: 5,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{ color: 'white', fontSize: getFontSize(16), fontFamily: 'Poppins-Regular', marginTop: 2 }}>
              {'Cancel'}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              onsubmit();
            }}
            style={{
              backgroundColor: Color.themeColor,
              width: '40%',
              marginLeft: 5,
              height: dynamicSize(50),
              borderRadius: dynamicSize(10),
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={{ color: 'white', fontSize: getFontSize(16), fontFamily: 'Poppins-Regular', marginTop: 2 }}>
              {'Okay'}
            </Text>
          </Pressable>

        </View>

      </View>

    </Modal>
  );
};

export default WarningModal;
