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
        paddingHorizontal: 15,
        paddingVertical: 20,
        justifyContent: 'space-between',
        marginBottom: 10,
        display: 'flex',
        flexDirection: 'column',
        gap: 50
    },
    boxIconsFlex: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
    },
    ChildBoxIconsFlex: {
        flexDirection: 'row',
        gap: 20,
        flexWrap: 'wrap',
    },
    draftText: {
        textAlign: 'right',
        marginTop: 10,
        textDecorationLine: 'underline',
    },
    map: {
        width: '100%',
        height: '100%',
    },
    searchBox: {
        position: 'relative',
        marginBottom:10
    },
    input: {
        borderColor: appColors.primary,
        borderWidth: 1,
        fontSize: 16,
        fontWeight: '500',
        padding: 12,
        paddingLeft: 50,
        color: appColors.primary,
        borderRadius: 50,
    },
});
