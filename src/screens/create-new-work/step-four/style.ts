import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    boxContainer: {
        width: '100%',
        height: hp(50),
        backgroundColor: appColors.primary,
        borderRadius: 5,
        paddingBottom: 20,
        justifyContent: 'space-between',
        marginBottom: 10
    },
    boxIconsFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        paddingHorizontal: 10
    },
    ChildBoxIconsFlex: {
        flexDirection: 'row',
        gap: 20,
        flexWrap: 'wrap',
    },
    paginationDot: {
        borderColor: '#ffffff',
        borderWidth: 1
    },
    renderVideoStyle: {
        height: hp(43),
        width: 353,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
    },
    renderVideoPlayPauseIcon: {
        bottom: 175,
        left: 150
    },
    renderImageStyle: {
        height: hp(43),
        width: 353,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
    },
    descriptionTextStyle: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 20,
        marginBottom: 20
    },
    paymentAndSavetoDraftFlex: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    dialogContainer: {
        flex: 1,
        justifyContent: 'center'
    },
    dialogTitleFont: {
        fontSize: 20,
        textAlign: 'center',
        fontWeight: '500',
        lineHeight: 28,
        marginBottom: 50,
        color: appColors.black,
    },
    dialogBottomFont: {
        fontSize: 12,
        textAlign: 'center',
        fontWeight: '400',
        lineHeight: 20,
        color: appColors.black,
        marginBottom: 25
    },
    dialogDraftText: {
        textAlign: 'center',
        textDecorationLine: 'underline',
    },
    buttonWrp: {
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'flex-end',
        padding: 20
    },
});
