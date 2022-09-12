//import liraries
import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Modal, Pressable, Platform, FlatList, Dimensions } from 'react-native';
import { Color } from '../constants/Constants';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


// export const Checkbox = (props) => {
//     const { item, ismultiple, onSelectClick } = props;
//     return (

//         <Pressable style={Checkboxstyles.ButtonContainer} onPress={onSelectClick}>
//             <View style={Checkboxstyles.checkboxcontainer}>
//                 {ismultiple ? <MaterialCommunityIcons style={{ paddingRight: 10 }} name={item.isSelect ? "checkbox-marked" : 'checkbox-blank-outline'} color={Color.blue} size={23} /> : <></>}
//                 <Text style={[Checkboxstyles.buttonText, { color: Color.blue }]}>{item.name}</Text>
//             </View>
//             <View style={Checkboxstyles.checkboxcontainer}>

//                 <Text style={Checkboxstyles.btnprice}>{item.price}</Text>
//                 <MaterialIcons
//                     name="keyboard-arrow-right"
//                     size={20}
//                     color={Color.gray}
//                 />
//             </View>
//         </Pressable>


//     )
// }


export const Checkbox = (props) => {

    const { item, ismultiple, onSelectClick } = props;



    return (

        <Pressable style={Checkboxstyles.ButtonContainer} onPress={onSelectClick}>
            <View style={Checkboxstyles.checkboxcontainer}>
                {ismultiple ? <MaterialCommunityIcons style={{ paddingRight: 10 }} name={item.isSelect ? "checkbox-marked" : 'checkbox-blank-outline'} color={item.isSelect ? Color.themeColor : Color.black} size={23} /> : <></>}
                <Text style={[Checkboxstyles.buttonText, { color: Color.black }]}>{item.name}</Text>
            </View>

        </Pressable>


    )
}

// define your styles
const Checkboxstyles = StyleSheet.create({
    checkboxcontainer: {
        flexDirection: 'row',
        width: '50%',
        justifyContent: 'center',
        marginVertical: 10,
    },
  

    ButtonContainer: {

        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    buttonText: {
        fontWeight: '400',
        flex: 1,
        fontSize: 16,
    },
   


});