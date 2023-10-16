import React, { Component, useEffect, useRef } from 'react';
import { Image, SafeAreaView, StyleSheet, View, Dimensions, Text, Animated, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { useDispatch, useSelector } from 'react-redux';
import MainStyle from '../../Style/Styles';
import { ExpandingDot } from 'react-native-animated-pagination-dots';
import { Color } from '../../constants/Constants';
import { ImageBackground } from 'react-native';
import { TouchableOpacity } from 'react-native';



const CarouselCardItem = ({ item, index }) => {
    console.log('232525', index)
    return (
        <View
            style={{
                width: Dimensions.get('screen').width,
            }}
            key={index}>
            <ImageBackground
                source={item.image}
                style={{
                    width: '100%',
                    // height: '80%',
                    height: Dimensions.get('screen').height - 300,
                    alignItems: 'center',
                    justifyContent: 'center',

                }}
                imageStyle={{
                    borderBottomLeftRadius: 30,
                    borderBottomRightRadius: 30,
                }}
            >
                <Text style={{
                    fontSize: 32,
                    fontFamily: 'Poppins-Medium',
                    color: Color.white,
                    textAlign: 'center',

                }}>{item.imgtitle}</Text>
                <Text style={{
                    fontSize: 17,
                    fontFamily: 'Poppins-Medium',
                    color: Color.white,
                    paddingHorizontal: '8%',
                    textAlign: 'center',

                }}>{item.imagedec}</Text>

            </ImageBackground>
            <View style={[{ height: '20%', }]}>
                <View style={{ paddingHorizontal: 40, paddingVertical: 60, }}>
                    <Text style={{
                        fontSize: 17,
                        fontFamily: 'Poppins-SemiBold',
                        color: Color.black,

                    }}>{item.title}</Text>
                    <Text
                        numberOfLines={2}
                        style={{
                            fontSize: 13,
                            fontFamily: 'Poppins-Medium',
                            color: Color.black,

                        }}>{item.description}</Text>
                </View>
            </View>
        </View>
    );
};

const SplashScreen = () => {
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    const navigation = useNavigation();
    const flatListRef = useRef();
    const [activeIndex, setActiveIndex] = React.useState(0);
    const [Index, setIndex] = React.useState(1);
    const scrollX = React.useRef(new Animated.Value(0)).current;
    const DATA = [
        {
            id: 1,
            image: require('../../assets/Images/welcome/1.png'),
            imgtitle: "Scan to Tell",
            title: '# its the future',
            description: 'Save the stuff digitally with their images, remarks, files, Price, warranty and much more…',
            imagedec: 'Welcome to the world of Digitization for your personal physical stuff',
        },
        {
            id: 2,
            image: require('../../assets/Images/welcome/2.png'),
            title: '# QR Codes saving',
            // description: 'Scan and Save the QR Codes with the desired names, files, images as you like ',
            description: 'Scan, create and SAVE the QR Codes as many as you want',
            imgtitle: "Scan to Tell",
            imagedec: 'Scan, create and SAVE the QR Codes as many as you want',
        },
        {
            id: 3,
            image: require('../../assets/Images/welcome/3.png'),
            title: '# All at one place',
            description: 'Create your own customised wallet and organise your stuff as you want ',
            imgtitle: "Scan to Tell",
            imagedec: 'Your customised Digital Wallet',
        },
        {
            id: 4,
            image: require('../../assets/Images/welcome/4.png'),
            title: '# Alarm on physical stuffs',
            description: 'Put the warranty and any your favourite reminders digitally on your physical stuff',
            imgtitle: "Scan to Tell",
            imagedec: 'Warranty and your favourite reminders on physical stuff',
        },
    ];

    const onViewRef = React.useRef(({ viewableItems }) => {
        console.log(viewableItems[0], '1444')
        setActiveIndex(viewableItems[0].index);
    });


    const gotoNextPage = () => {
        if (activeIndex + 1 < DATA.length) {
            // @ts-ignore
            flatListRef.current.scrollToIndex({
                index: activeIndex + 1,
                animated: true,
            });
        }
    };


    const viewConfigRef = React.useRef({ viewAreaCoveragePercentThreshold: 50 });
    return (
        <SafeAreaView style={MainStyle.safeAreaView}>
            <View style={styles.container}>
                <View style={{ flex: 1 }}>

                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingHorizontal: 20,
                        position: 'absolute',
                        zIndex: 999,
                        right: 0,
                        left: 0,
                        paddingVertical: 20,
                    }}>
                        <Image
                            source={require('../../assets/Images/Sttlogo.png')}
                            style={{
                                width: 40,
                                height: 50,
                            }}
                        />
                        <TouchableOpacity
                            onPress={() => { navigation.navigate('Login') }}
                            style={{
                                backgroundColor: Color.white,
                                alignSelf: 'center',
                                paddingHorizontal: 20,
                                borderRadius: 100,
                                paddingVertical: 5,
                                borderWidth: 1,

                            }}>
                            <Text style={{
                                fontFamily: 'Poppins-Medium',
                                fontSize: 13,
                                lineHeight: 19,
                                color: Color.black,
                            }}>Skip</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ flex: 1 }}>
                        <FlatList
                            onViewableItemsChanged={onViewRef.current}
                            viewabilityConfig={viewConfigRef.current}
                            data={DATA}
                            keyExtractor={(_, index) => index.toString()}
                            renderItem={CarouselCardItem}
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            pagingEnabled={true}
                            ref={flatListRef}
                            onScroll={Animated.event(
                                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                                {
                                    useNativeDriver: false,
                                },
                            )}
                        />
                    </View>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingHorizontal: 60,
                        position: 'absolute',
                        bottom: 10,
                        left: 0,
                        right: 0,
                    }}>

                        <View style={{ height: 50 }}>
                            <ExpandingDot
                                data={DATA}
                                scrollX={scrollX}
                                inActiveDotOpacity={0.4}
                                expandingDotWidth={8}
                                dotStyle={{
                                    width: 8,
                                    height: 8,
                                    marginHorizontal: 2,
                                }}
                                activeDotColor={Color.black}
                                inActiveDotColor={Color.texezPrimary}
                            />
                        </View>

                        {
                            activeIndex + 1 === DATA.length ?
                                <TouchableOpacity
                                    onPress={() => { navigation.navigate('Login') }}
                                    style={{
                                    }}>
                                    <Text style={{
                                        fontFamily: 'Poppins-Bold',
                                        fontSize: 16,
                                        lineHeight: 19,
                                        color: Color.black,
                                    }}>Done</Text>
                                </TouchableOpacity> :
                                <TouchableOpacity
                                    onPress={() => gotoNextPage()}
                                    style={{
                                    }}>
                                    <Text style={{
                                        fontFamily: 'Poppins-Bold',
                                        fontSize: 16,
                                        lineHeight: 19,
                                        color: Color.black,
                                    }}>Next</Text>
                                </TouchableOpacity>
                        }

                    </View>

                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    mainContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: Dimensions.get('screen').height * 0.6,
    },
    logoimg: {
        height: 130,
        width: 170,
        resizeMode: 'contain',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        height: '100%',
    },
});
export default SplashScreen;
