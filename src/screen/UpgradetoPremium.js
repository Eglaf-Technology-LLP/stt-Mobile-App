import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    TouchableOpacity,
    VirtualizedList,
    SafeAreaView,
    ScrollView
} from 'react-native';
// styles
// Constants
import { Color, Shadow, SIZES } from '../constants/Constants';
// iconsList
import AntDesign from 'react-native-vector-icons/AntDesign';
import Loader from '../components/Loader';
import { useSelector } from 'react-redux';
import { getAboutUs } from '../app/Api/Setting/api';
import RenderHtml from 'react-native-render-html';
import MainTabScreen from '../appnavigation/MainTabScreen';
import { Height } from '../components/Height';

const UpgradetoPremium = ({ navigation }) => {
    const { user, auth0Tokeninfo } = useSelector(state => state.userReducer);
    console.log("kjxkjgxlcvb=>", auth0Tokeninfo)
    const [viewLoading, setViewLoading] = useState(false);


    //box Color
    const firstboxColor = '#0573be';
    const secondboxColor = '#15ae57';
    const thirdboxColor = '#000000';
    return (
        <SafeAreaView style={styles.safeAreaView}>
            <Loader visible={viewLoading} />
            <ScrollView style={{ flex: 1 }}>
                <View style={styles.contantcontainer}>
                    <View style={styles.mainoplancontainer}>
                        <View style={styles.planeleftcontainet}>
                            <Text style={styles.title}>Get</Text>
                            <Text style={[styles.title, { color: '#0573be' }]}>Scan to Tell</Text>
                            <Text style={styles.title}>PREMIUM</Text>
                        </View>
                        <View style={styles.planerightcontainet}>
                            <Image
                                source={require('../assets/Images/plan.jpg')}
                                style={styles.planvectorimage}
                            />
                        </View>
                    </View>
                    <View style={styles.benefitscontainer}>
                        <View style={styles.benefitsleftcontainer}>
                            <Image
                                source={require('../assets/Images/plan.jpg')}
                                style={styles.benefitsimgs}
                            />
                        </View>
                        <View style={styles.benefitsrightcontainer}>
                            <Text style={styles.benefitstitle}>Remove Adds</Text>
                            <Text style={[styles.simpletext]}>Use STT lawlessly without any adds pop up</Text>
                        </View>

                    </View>
                    <View style={styles.benefitscontainer}>
                        <View style={styles.benefitsleftcontainer}>
                            <Image
                                source={require('../assets/Images/plan.jpg')}
                                style={styles.benefitsimgs}
                            />
                        </View>
                        <View style={styles.benefitsrightcontainer}>
                            <Text style={styles.benefitstitle}>Personalized Storage</Text>
                            <Text style={[styles.simpletext]}>Give your personal space in cloud storage and save your stuff digitally</Text>
                        </View>

                    </View>
                    <View style={styles.benefitscontainer}>
                        <View style={styles.benefitsleftcontainer}>
                            <Image
                                source={require('../assets/Images/plan.jpg')}
                                style={styles.benefitsimgs}
                            />
                        </View>
                        <View style={styles.benefitsrightcontainer}>
                            <Text style={styles.benefitstitle}>Unlimited Stuff</Text>
                            <Text style={[styles.simpletext]}>Save your personal stuff digitally as much as you want..... No limit</Text>
                        </View>

                    </View>
                    <View style={styles.planetitlebtn}>
                        <Text style={styles.planetitlebtntext}>Choose your plan</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View style={styles.planboxcontainer}>
                            <View style={[styles.planboxitem, { borderColor: firstboxColor }]}>
                                <Height height={15} />
                                <Text style={[styles.planboxtitle, { color: firstboxColor }]}>BASIC</Text>
                                <Text style={[styles.planboxtitle, { color: firstboxColor }]}>1.00€ / Month</Text>
                                <Height height={15} />
                                <Text style={styles.planboxsubtext}>10.8€ / Annually (save 20%)</Text>
                                <Text style={styles.planboxsubtext}>Max items storage  <Text style={{fontFamily:'Poppins-Bold',color:Color.black}}>75</Text></Text>
                                <Text style={styles.planboxsubtext}>Cloud Storage  <Text style={{fontFamily:'Poppins-Bold',color:Color.black}}>500MB</Text></Text>
                                <TouchableOpacity style={[styles.planboxbtn, { backgroundColor: firstboxColor }]}>
                                    <Text style={styles.planboxbtntext}>Subscribe</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={[styles.planboxitem, { borderColor: secondboxColor }]}>
                                <Height height={15} />
                                <View style={styles.bestoffercontainer}>
                                    <Text style={styles.bestoffercontainertext}>Best Offer</Text>
                                </View>
                                <Text style={[styles.planboxtitle, { color: secondboxColor }]}>PREMIUM</Text>
                                <Text style={[styles.planboxtitle, { color: secondboxColor }]}>2.00€ / Month</Text>
                                <Height height={15} />
                                <Text style={styles.planboxsubtext}>21.6€ / Annually (save 10%)</Text>
                                <Text style={styles.planboxsubtext}>Max items storage  <Text style={{fontFamily:'Poppins-Bold',color:Color.black}}>150</Text></Text>
                                <Text style={styles.planboxsubtext}>Cloud Storage  <Text style={{fontFamily:'Poppins-Bold',color:Color.black}}>1GB</Text></Text>
                                <TouchableOpacity style={[styles.planboxbtn, { backgroundColor: secondboxColor }]}>
                                    <Text style={styles.planboxbtntext}>Subscribe</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={[styles.planboxitem, { borderColor: thirdboxColor }]}>
                                <Height height={15} />
                                <Text style={[styles.planboxtitle, { color: thirdboxColor }]}>CUSTOMIZED</Text>
                                <Text style={[styles.planboxtitle, { color: thirdboxColor }]}>Tier based</Text>
                                <Height height={15} />
                                <Text style={styles.planboxsubtext}>Max items storage  <Text style={{fontFamily:'Poppins-Bold',color:Color.black}}>Unlimited</Text></Text>
                                <Text style={styles.planboxsubtext}>Cloud storage  <Text style={{fontFamily:'Poppins-Bold',color:Color.black}}>Unlimited</Text></Text>
                                <TouchableOpacity style={[styles.planboxbtn, { backgroundColor: thirdboxColor }]}>
                                    <Text style={styles.planboxbtntext}>Contact us</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                    {/* <VirtualizedList
                        initialNumToRender={4}
                        renderItem={({ item }) => <Item title={item.title} />}
                        keyExtractor={item => item.id}
                        data={planlist}
                    /> */}
                </View>
            </ScrollView>
            <Height height={50} />
            <MainTabScreen active='home' />
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    bestoffercontainer: {
        position: 'absolute',
        right: -30,
        top: 20,
        ...Shadow,
        height: 30,
        width: 130,
        backgroundColor: '#15ae57',
        alignItems: 'center',
        justifyContent: 'center',
        transform: [{ rotate: '45deg' }],
    },
    bestoffercontainertext: {
        fontSize: 12,
        fontFamily: 'Poppins-Medium',
        color: 'white',
        textAlign: 'center',
        lineHeight: 18,
    },
    planboxbtn: {
        height: 30,
        width: 120,
        ...Shadow,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 5,
        marginVertical: 10,
        backgroundColor: '#0573be',
    },
    planboxbtntext: {
        fontSize: 12,
        fontFamily: 'Poppins-Medium',
        color: 'white',
        textAlign: 'center',
        lineHeight: 18,
    },
    planboxsubtext: {
        fontSize: 13,
        fontFamily: 'Poppins-Medium',
        color: Color.black,
        textAlign: 'center'
    },
    planboxtitle: {
        fontSize: 14,
        fontFamily: 'Poppins-SemiBold',
        color: 'black',
        textAlign: 'center'
    },
    planboxcontainer: {
        flexDirection: 'row',
    },
    planboxitem: {
        borderWidth: 1,
        width: 250,
        marginHorizontal: 5,
        padding: 5,
        flexDirection:'column',
        justifyContent:'space-between',
        overflow: 'hidden',
    },
    planetitlebtntext: {
        fontSize: 16,
        fontFamily: 'Poppins-SemiBold',
        color: 'white',
    },
    planetitlebtn: {
        height: 40,
        width: '100%',
        marginVertical: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0573be',
        borderRadius: 3,

    },
    benefitstitle: {
        fontSize: 14,
        fontFamily: 'Poppins-Bold',
        color: Color.black,
    },
    simpletext: {
        fontSize: 12,
        fontFamily: 'Poppins-Medium',
        color: Color.black,
    },
    benefitsrightcontainer: {
        flex: 1,
    },
    benefitscontainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    benefitsleftcontainer: {
        height: 75,
        width: 75,
        alignItems: 'center',
        justifyContent: 'center',
    },
    benefitsimgs: {
        height: 60,
        width: 60,
    },
    safeAreaView: {
        flex: 1,
        backgroundColor: Color.white,
    },
    planvectorimage: {
        height: 200,
        width: 200,
    },
    mainoplancontainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    planeleftcontainet: {
        flex: 1,
    },
    planerightcontainet: {
        // flex: 1,
    },
    contantcontainer: {
        paddingVertical: 20,
        paddingHorizontal: 20,
    },
    text: {
        fontSize: 15,
        color: Color.black,
        lineHeight: 22,
    },
    title: {
        fontSize: 20,
        fontFamily: 'Poppins-SemiBold',
        color: Color.black,
        lineHeight: 24,
    },
    ColInput: {
        marginTop: 0,
        marginBottom: 5,
        marginHorizontal: 10,
        alignContent: 'center',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 16,
        paddingVertical: 10,
        paddingRight: 15,
    },
    backarrow: {
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 6,
        paddingLeft: 10,
        paddingRight: 10,
        paddingVertical: 10,
        borderRadius: 8,
    },
    icontext: {
        fontSize: 18,
        fontFamily: 'Poppins-Medium',
        color: Color.black,
    },
});

export default UpgradetoPremium;
