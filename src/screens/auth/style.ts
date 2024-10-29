import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { StyleSheet } from 'react-native';
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColors.primary,
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: hp(5)
    },
    logoWrapper: {
        height: hp(30),
        alignSelf: 'center'

    },
    buttonWrap: {
        height: hp(20),
        width: wp(90),
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: hp(1)
    },
});