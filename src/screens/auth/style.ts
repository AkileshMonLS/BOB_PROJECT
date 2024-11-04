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
        fontSize: 20,
        marginBottom: 24,
        fontWeight: '500',
        textAlign: 'center',
        textTransform: 'uppercase',
        color: appColors.deepGrey
    },
    input: {
        borderBottomColor: appColors.lightGray,  // Color of the bottom border
        borderBottomWidth: 1,       // Width of the bottom border
        fontSize: 16,
        fontWeight: '500',
        paddingBottom: 15,
        paddingTop: 15,
        color: appColors.black,
    },
    error: {
        color: 'red',
        marginBottom: 12,
    },
    dividerText: {
        color: appColors.lightGray,
        textAlign: 'center',
        paddingTop: 25,
        paddingBottom: 25,
        fontSize: 12,
        fontWeight: '400',
        textTransform: 'uppercase',
    },
    dropDownItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: appColors.lightGray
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
        fontSize: 16,
    },
    infoText: {
        color: appColors.black1C,
        textAlign: 'center',
        paddingTop: 20,
        paddingBottom: 25,
        fontSize: 12,
        fontWeight: '500',
        textTransform: 'none',
    }
});