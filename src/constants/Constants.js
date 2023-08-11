import { Dimensions, NativeModules, Platform, StatusBar } from 'react-native';
const { width, height } = Dimensions.get('window');
const STANDARD_WIDTH = 500;
export const CURRENT_WIDTH = width;
export const CURRENT_HEIGHT = height;
export const SCREN_HEIGHT = Dimensions.get('screen').height;

export const Color = {
  // theme
  lightblue: '#1FBDCF',
  themeColor: '#05A473',
  themebg: '#F2F2F2',
  themepink: '#fe507f',
  themeblue: '#5786fc',
  themeblack: '#1a1a1a',
  themegreen: '#00d392',
  orange: '#DD4B39',
  black: '#282828',
  tranparent: 'transparent',
  darkgray: '#A8AAAC',
  pink: '#F32E63',
  gray: '#E0E0E0',
  ColorRedBox: '#FB7181',
  ColorYellowBox: '#FFC833',
  ColorGrayBox: '#ADADAD',
  ColorBlackBox: '#212635',
  ColorBlueBox: '#5C61F4',
  ColorWhiteBox: '#FFFFFF',
  purple: '#002F83',
  white: '#FFFFFF',
  lightGray: '#adadad90',
  red: '#FF0000',
  yellowbtn: '#F2CF18',
  redbtn: '#FF2B1E',
  greenbtn: '#89CA00',
  greybtn: '#888888',
  green: '#05A473',
  lightyellowbtn: '#FFE978',
  lightredbtn: '#FDA8A3',
  lightgreenbtn: '#ABC672',
  darkblack: '#000',
  lightgreybtn: '#C5C5C5',
};
export const keyboardType = {
  default: 'default',
  numberPad: 'number-pad',
  decimalPad: 'decimal-pad',
  numeric: 'numeric',
  emailAddress: 'email-address',
  phonePad: 'phone-pad',
};
export const maxLength = {
  phoneNumber: 10,
  password: 21,
  name: 40,
  email: 40,
  address: 120,
  otp: 6,
  measurment: 150,
  quantity: 4,
};
export const SIZES = {
  // global sizes
  base: 8,
  font: 14,
  radius: 12,
  padding: 24,
  namemargin: 10,
  // font sizes
  navTitle: 25,
  titleFontsize: 20,
  font25: 25,
  font22: 22,
  font20: 20,
  font19: 19,
  font18: 18,
  font16: 16,
  font15: 15,
  font14: 14,
  font12: 12,

  body1: 30,
  body2: 20,
  body3: 16,
  body4: 14,
  body5: 12,
  productName: 19,
  discount: 18,
  btn: 13,
  product_font_size: 15,
  // app dimensions

};
export const Shadow = {
  shadowColor: Platform.OS === 'android' ? Color.black : '#949494',
  shadowOffset: { height: 0, width: 0 },
  shadowOpacity: Platform.OS === 'android' ? 1 : 0.5,
  shadowRadius: Platform.OS === 'android' ? 10 : 4,
  elevation: Platform.OS === 'android' ? 5 : 0,

};
export const numberoftext = {
  textAlign: "right",
  marginTop: 5,
  marginRight: 10, color: Color.red, fontSize: 11, fontFamily: 'Poppins-Medium'
}
export const inputdesign = {
  marginVertical: 5,
  backgroundColor: Color.white,
  borderRadius: 10,
  ...Shadow,
  paddingHorizontal: 10,
  fontSize: 14,
  lineHeight: 20,
  paddingVertical: Platform.OS === 'android' ? 10 : 15,
  fontFamily: 'Poppins-Medium',
}

export const fontFamily = {
  poppinsM: Platform.OS == 'android' ? 'ProximaNova-Regular' : 'Proxima Nova Regular',
  poppinsR: Platform.OS == 'android' ? 'ProximaNova-Regular' : 'Proxima Nova Regular',
  poppinsS: Platform.OS == 'android' ? 'Proxima-Nova-Bold' : 'Proxima Nova Bold',
  ProximaAB: Platform.OS == 'android' ? 'Proxima-Nova-Bold' : 'Proxima Nova Bold',
  ProximaAL: Platform.OS == 'android' ? 'ProximaNova-Regular' : 'Proxima Nova Regular',
  ProximaAT: Platform.OS == 'android' ? 'Proxima-Nova-Thin' : 'Proxima Nova Thin',
  ProximaBlack: Platform.OS == 'android' ? 'Proxima-Nova-Black' : 'Proxima Nova Black',
  ProximaBold: Platform.OS == 'android' ? 'Proxima-Nova-Bold' : 'Proxima Nova Bold',
  ProximaExtraBold: Platform.OS == 'android' ? 'Proxima-Nova-Extrabold' : 'Proxima Nova Extrabold',
  ProximaT: Platform.OS == 'android' ? 'Proxima-Nova-Thin' : 'Proxima Nova Thin',
  ProximaR: Platform.OS == 'android' ? 'ProximaNova-Regular' : 'Proxima Nova Regular'
}

export const mobileView = CURRENT_WIDTH < STANDARD_WIDTH;
