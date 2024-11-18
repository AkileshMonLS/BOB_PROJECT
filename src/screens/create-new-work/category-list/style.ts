import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { StyleSheet } from 'react-native';
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 20,
        paddingLeft: 20,
    },
    listWrp: {
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 15,
        borderWidth: 1,
        borderColor: appColors.primary,
        width: wp(27),
        height: hp(10),
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    SelectedListWrp: {
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 15,
        borderWidth: 1,
        borderColor: appColors.primary,
        width: wp(27),
        height: hp(10),
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: appColors.primary
    },
    eachListItems: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 5
    },
    listBoxText: {
        color: appColors.primary,
        fontSize: 14,
        fontWeight: '400',
    },
    SelectedListBoxText: {
        color: appColors.secondary,
        fontSize: 14,
        fontWeight: '400',
    },
    ListEmpty: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});