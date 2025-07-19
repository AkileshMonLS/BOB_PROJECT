import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    Gluckwunsch: {
        fontSize: 30,
        fontWeight: '700',
        lineHeight: 38,
        textAlign: 'center',
        marginBottom: 10,
        marginTop: 10,
    },
    Dein: {
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 22,
        textAlign: 'center',
        marginBottom: 20
    },
    listWrp: {
        backgroundColor: appColors.secondary,
        borderRadius: 10,
        overflow: 'hidden',
        position: 'relative',
        shadowColor: "#00000024",
        shadowOffset: {
            width: 2,
            height: 4,
        },
        shadowOpacity: 1,
        shadowRadius: 16,
        elevation: 4,
        marginBottom: 24,

    },
    listOverlay: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
        paddingLeft: 10,
        paddingRight: 10,
        backgroundColor: '#1E090999',
        zIndex: 1,
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
    },
    eachListItems: {
        display: 'flex',
        gap: 5,
        flexDirection: 'row',
        alignItems: 'center',
    },
    listImgBox: {
        height: 225,
        width: '100%',
    },
    listImg: {
        width: '100%',
        height: '100%',
    },
    listBoxContent: {
        paddingBottom: 20,
        borderBottomWidth: 2,
        borderColor: appColors.lightGray,
        marginBottom:20,
    },
    listBoxText: {
        color: appColors.black,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 20
    },
    listItemText: {
        color: appColors.secondary,
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 20
    },
    listItemEuroText: {
        color: appColors.secondary,
        fontSize: 16,
        fontWeight: 'bold',
        lineHeight: 20
    },
});