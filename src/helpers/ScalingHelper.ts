import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

//Guideline sizes are based on standard ~5" screen mobile device
const guidelineBaseWidth = 350;
const guidelineBaseHeight = 680;

const scale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;
const moderateScale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor;

function vw(percentageWidth: number) {
  return Dimensions.get('window').width * (percentageWidth / 100);
}

function vh(percentageHeight: number) {
  return Dimensions.get('window').height * (percentageHeight / 100);
}

export const SCALE_1 = scale(1);
export const SCALE_2 = scale(2);
export const SCALE_3 = scale(3);
export const SCALE_4 = scale(4);
export const SCALE_5 = scale(5);
export const SCALE_6 = scale(6);
export const SCALE_7 = scale(7);
export const SCALE_8 = scale(8);
export const SCALE_9 = scale(9);
export const SCALE_10 = scale(10);
export const SCALE_11 = scale(11);
export const SCALE_12 = scale(12);
export const SCALE_13 = scale(13);
export const SCALE_14 = scale(14);
export const SCALE_15 = scale(15);
export const SCALE_16 = scale(16);
export const SCALE_17 = scale(17);
export const SCALE_18 = scale(18);
export const SCALE_19 = scale(19);
export const SCALE_20 = scale(20);
export const SCALE_21 = scale(21);
export const SCALE_22 = scale(22);
export const SCALE_23 = scale(23);
export const SCALE_24 = scale(24);
export const SCALE_25 = scale(25);
export const SCALE_26 = scale(26);
export const SCALE_27 = scale(27);
export const SCALE_28 = scale(28);
export const SCALE_29 = scale(29);
export const SCALE_30 = scale(30);

export { scale, verticalScale, moderateScale, vw, vh };
