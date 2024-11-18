import React, { useState } from 'react';
import { FAB, Portal, Provider } from 'react-native-paper';
import { Color } from '../constants/Constants';
import { useNavigation } from '@react-navigation/native';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Pressable,
  TextInput,
  SafeAreaView,
  Picker,
  Platform,
} from 'react-native';
const Fabbutton = ({ }) => {
  const navigation = useNavigation();
  const MyQRCode = () => {
    navigation.push('EditCategory');
  };
  const [state, setState] = React.useState({ open: false });

  const onStateChange = ({ open }) => setState({ open });

  const { open } = state;
  const [CItem, setCItem] = useState(null)
  const [Subitem, setSubitem] = useState(null)
  return (
    <View style={{ position: 'absolute', bottom: open ? 50 : Platform.OS == 'ios' ? 160 : 74, top: open ? 0 : undefined, left: 0, right: 0, backgroundColor: Color.tranparent, height: !open ? 50 : undefined }}>
      <Provider>
        <Portal>
          <FAB.Group
            open={open}
            fabStyle={{
              backgroundColor: Color.pink,
              height: 55,
              width: 55,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 55
            }}
            icon={open ? 'window-close' : 'plus'}
            color={Color.white}
            backdropColor={'rgba(0, 0, 0, 0.4)'}
            actions={[
              {
                color: Color.black,
                labelTextColor: Color.black,
                icon: 'qrcode',
                label: 'QR Code',
                containerStyle: { backgroundColor: Color.white },
                style: { backgroundColor: Color.white, borderRadius: 55 },
                onPress: () => navigation.push("CreateQrCode"),
              },
              {

                icon: (props) => <View><Image
                  {...props}
                  source={require('../assets/Images/stuff.png')}
                  style={{ height: 25, width: 25, }}
                /></View>,
                style: { backgroundColor: Color.white, borderRadius: 55 },
                containerStyle: { backgroundColor: Color.white },
                label: 'My Stuff',
                labelTextColor: Color.black,
                onPress: () => navigation.push('AddNew', { CItem, Subitem }),
              },
            ]}
            onStateChange={onStateChange}
            onPress={() => {
              if (open) {
                // do something if the speed dial is open
              }
            }}
          />
        </Portal>
      </Provider>
    </View>
  );
};

export default Fabbutton;
