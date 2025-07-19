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
    cameraContainer: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
    draftText: {
        textAlign: 'right',
        marginTop: 10,
        textDecorationLine: 'underline',
    },
    paginationDot: {
        borderColor: '#ffffff',
        borderWidth: 1
    },
    swiperNullValue: {
        height: hp(43),
        width: 353,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectImageOrVideoIcon: {
        height: 104,
        width: 104,
    },
    renderImageStyle: {
        height: hp(43),
        width: 353,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
    },
    renderImageRemoveIcon: {
        bottom: 330,
        left: 310
    },
    renderVideoStyle: {
        height: hp(43),
        width: 353,
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
    },
    renderVideoRemoveIcon: {
        bottom: 370,
        left: 310
    },
    renderVideoPlayPauseIcon: {
        bottom: 175,
        left: 150
    }
});
