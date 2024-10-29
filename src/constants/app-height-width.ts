import { widthPercentageToDP as wpDP, heightPercentageToDP as hpDP } from 'react-native-responsive-screen';
const wp = (percentage: number) => wpDP(`${percentage}%`);
const hp = (percentage: number) => hpDP(`${percentage}%`);

export { wp, hp };