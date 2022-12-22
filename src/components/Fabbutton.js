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
} from 'react-native';
const Fabbutton = ({ }) => {
  const navigation = useNavigation();
  const MyQRCode = () => {
    navigation.navigate('EditCategory');
  };
  const [state, setState] = React.useState({ open: false });

  const onStateChange = ({ open }) => setState({ open });

  const { open } = state;
  const [CItem, setCItem] = useState(null)
  const [Subitem, setSubitem] = useState(null)
  return (
    <Provider>
      <Portal>
        <FAB.Group
          style={{bottom:55}}
          // small={true}
          open={open}
          fabStyle={{
            backgroundColor: Color.pink,
            height: 55,
            width: 55,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          icon={open ? 'window-close' : 'plus'}
          actions={[
            {
              color: Color.black,
              labelTextColor: Color.black,
              icon: 'qrcode',
              label: 'QR Code',
              onPress: () => navigation.navigate("QRCodeScannerScreen"),
            },
            {

              icon: (props) => <View><Image
                {...props}
                source={require('../assets/Images/stuff.png')}
                style={{ height: 25, width: 25, }}
              /></View>,
              label: 'My Stuff',
              labelTextColor: Color.black,
              onPress: () => navigation.navigate('AddNew', { CItem, Subitem }),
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
  );
};

export default Fabbutton;
