import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
    header: {
        fontSize: 16,
        fontWeight: '400',
        lineHeight: 24,
        fontStyle: 'italic',
        color:appColors.lightGray
    },
    listWrp: {
        backgroundColor: appColors.secondary,
        borderRadius: 5,
        overflow: 'hidden',
        marginBottom: 10,

    },
    listImgBox: {
        width: 64,
        height: 78,
    },
    listImg: {
        width: 64,
        height: 78,
    },
    listBoxText: {
        color: appColors.black1C,
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 20,
    },
    listItemText: {
        color: appColors.secondary,
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 20
    }
});