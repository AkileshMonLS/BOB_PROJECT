import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { StatusBar, StyleSheet } from 'react-native';
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        padding: 16,
        paddingTop: (StatusBar.currentHeight || 0)
    },
    authButtonWrp: {
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    authButtonStyle: {
        color: appColors.deepGrey,
        fontWeight: '500',
        textTransform: 'uppercase',
        fontSize: hp(1.5),
    },
    input: {
        borderBottomColor: appColors.lightGray,  // Color of the bottom border
        borderBottomWidth: 1,       // Width of the bottom border
        fontSize: hp(1.5),
        fontWeight: '500',
        paddingBottom: 15,
        paddingTop: 15,
        color: appColors.primary,
    },
    profileBannerWrp: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    profileImgBox: {
        borderColor: appColors.secondary,
        borderWidth: 23,
        margin: 'auto',
        borderRadius: 100,
    },
    profileImage: {
        margin: 'auto',
    },
    bannerTitle:{
        color: appColors.secondary,
        textAlign: 'center',
        fontSize: hp(1.5),
        fontWeight: '700',
        textTransform: 'uppercase',
        paddingBottom: 15,
    },
    userName: {
        color: appColors.primary,
        textAlign: 'center',
        fontSize: hp(2),
        fontWeight: '500',
        paddingTop: 10,
    },
    error: {
        color: 'red',
        marginBottom: 12,
    },
})