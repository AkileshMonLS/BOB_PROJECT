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
    title: {
        fontSize: wp(4),
        marginBottom: 24,
        fontWeight: '500',
        textAlign: 'center',
        textTransform: 'uppercase',
        color: appColors.deepGrey
    },
    input: {
        borderBottomColor: appColors.lightGray,  // Color of the bottom border
        borderBottomWidth: 1,       // Width of the bottom border
        fontSize: wp(4),
        fontWeight: '400',
        paddingBottom: 15,
        paddingTop: 15,
        color: appColors.black,
    },
    error: {
        color: 'red',
        marginBottom: 12,
    },
    registerDividerText: {
        color: appColors.lightGray,
        paddingTop: 25,
        paddingBottom: 30,
        fontSize: wp(4),
        fontWeight: '400',
        textAlign: 'center',
    },
    dividerText1: {
        color: appColors.black,
        fontSize: wp(5),
        fontWeight: '400',
        // textTransform: 'uppercase',
    },
    dividerText2: {
        color: appColors.black,
        paddingTop: 25,
        paddingBottom: 25,
        fontSize: wp(3),
        fontWeight: '400',
        // textTransform: 'uppercase',
    },
    dropDownItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: appColors.lightGray
    },
    selectCountry: {
        borderBottomWidth: 1,
        borderBottomColor: appColors.lightGray, // Adjust color as needed
        paddingBottom: 15,
        paddingTop: 15,
    },
    fbButton: {
        marginTop: 20,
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
        fontSize: wp(3.5),
    },
    infoText: {
        color: appColors.black1C,
        textAlign: 'center',
        paddingTop: 20,
        paddingBottom: 25,
        fontSize: wp(3),
        fontWeight: '500',
        textTransform: 'none',
    },
    passwordInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderColor: appColors.lightGray,
    },
    passowrdInput: {
        flex: 1,
        flexDirection: 'row',
        borderBottomColor: appColors.lightGray,
        fontSize: wp(4),
        fontWeight: '400',
        paddingBottom: 15,
        paddingTop: 15,
        color: appColors.black,
    },
    icon: {
        paddingHorizontal: 8,
    },
    socialLoginIconFlex: {
        display: 'flex',
        flexDirection: 'row',
        gap: 20,
        justifyContent: 'center',
        alignItems: 'center'
    }
});