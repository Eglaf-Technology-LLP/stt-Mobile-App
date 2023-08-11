import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const RadioButton = ({ onPress, selected, children, value, Index }) => {
    console.log("selected==>", selected)
    console.log("value==>", value)
    console.log("children==>", children)
    return (
        <View style={styles.radioButtonContainer}>
            <TouchableOpacity onPress={() => { onPress(value, Index) }} style={styles.radioButton}>
                {selected ? <View style={styles.radioButtonIcon} /> : null}
            </TouchableOpacity>
            <TouchableOpacity onPress={onPress}>
                <Text style={styles.radioButtonText}>{children}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    radioButtonContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 45
    },
    radioButton: {
        height: 20,
        width: 20,
        backgroundColor: "#F8F8F8",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#E6E6E6",
        alignItems: "center",
        justifyContent: "center"
    },
    radioButtonIcon: {
        height: 14,
        width: 14,
        borderRadius: 7,
        backgroundColor: "#98CFB6"
    },
    radioButtonText: {
        fontSize: 16,
        marginLeft: 16
    }
});
export default RadioButton;