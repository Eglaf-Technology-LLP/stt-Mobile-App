import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Modal from 'react-native-modal';
import { Color, fontFamily } from '../constants/Constants';
import { dynamicSize, getFontSize } from '../constants/Responsive';

const WarningModal = ({ visible, description, onClose, iserror, onsubmit }) => {
  return (
    <Modal transparent animationType="slide" visible={visible}>
      <View
        style={{
          flex: 1,
          backgroundColor: Color.black.concat('9'),
          justifyContent: 'center',
        }}>
        <View
          style={{
            backgroundColor: Color.white,
            marginHorizontal: dynamicSize(40),
            borderRadius: dynamicSize(10),
            padding: dynamicSize(10),
            alignItems: 'center',
            borderRadius: 0.5,
            borderWidth: 0.5,
          }}>
          <Text
            style={{
              fontSize: getFontSize(18),
              color: 'black',
              fontFamily: fontFamily.ProximaBold,
              marginVertical: dynamicSize(15),
            }}>
            Are you sure?

          </Text>
          <View style={{ marginHorizontal: 5, }}>
            <Text
              style={{
                color: 'black',
                marginBottom: dynamicSize(20),
                fontSize: getFontSize(16),
                textAlign: 'center',
                fontFamily: fontFamily.ProximaR,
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
                marginRight: 2,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text style={{ color: 'white', fontSize: getFontSize(16), fontFamily: fontFamily.ProximaBold, }}>
                {'cancel'}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                onsubmit();
              }}
              style={{
                backgroundColor: Color.lightblue,
                width: '40%',

                height: dynamicSize(50),
                borderRadius: dynamicSize(10),
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text style={{ color: 'white', fontSize: getFontSize(16), fontFamily: fontFamily.ProximaBold, }}>
                {'Okay'}
              </Text>
            </Pressable>

          </View>

        </View>
      </View>
    </Modal>
  );
};

export default WarningModal;
