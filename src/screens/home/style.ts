import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { StatusBar, StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
    searchBoxWrp: {
        paddingTop: 20,
        paddingBottom: 20,
        display: 'flex',
        flexDirection: 'row',
        gap: 15,
    },
    searchBox: {
        position: 'relative',
        flex: 1,
    },
    input: {
        borderColor: appColors.lightGray,
        borderWidth: 1,
        fontSize: 16,
        fontWeight: '500',
        padding: 12,
        paddingLeft: 50,
        color: appColors.black,
        borderRadius: 50,
    },
    searchBoxIcon: {
        width: 23,
        height: 53,
        position: 'absolute',
        left: 15,
        top: 0,
    },
    filterBox: {
        height: 55,
        width: 53,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: '#55986C',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sliderBox: {
        borderWidth: 1,
        borderColor: 'transparent',
        paddingBottom: 20,
        position: 'relative',
    },
    rangeSliderTrack: {
        height: 20,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: '#55986C',
    },
    customThumb: {
        width: 25,
        height: 25,
        borderWidth: 4,
        borderRadius: 50,
        backgroundColor: '#333',
        borderColor: appColors.secondary,
        shadowColor: '#e4e4e4',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.5,
        elevation: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sliderText: {
        fontSize: 12,
        // color: appColors.primary,
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: 0,
        marginBottom: 0,
        padding: 5,
        paddingTop: 2,
        paddingBottom: 2,
        // backgroundColor: '#fff',
        shadowColor: appColors.black,
        shadowOffset: {
            width: 0,
            height: 5,
        },
        // shadowOpacity: 0.9,
        // shadowRadius: 10,
        // elevation: 3,
        position: 'absolute',
        left: '50%',
        transform: [
            { translateX: -25 }, // Move 42 pixels to the right
            { translateY: 0 }, // Move 18 pixels down
        ],
        top: -20,
        zIndex: 9,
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
        // box-shadow: 0px 0px 16px 0px #00000024;

    },
    listOverlay: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingHorizontal: 10,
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
        height: 134,
        width: '100%',
    },
    listImg: {
        width: '100%',
        height: 134,
    },
    listBoxContent: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: appColors.secondary,
    },
    listBoxText: {
        color: appColors.black1C,
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 20
    },
    listItemText: {
        color: appColors.secondary,
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 20
    },
    map: {
        width: '100%',
        height: '100%',
    },
    mapIcon: {
        height: 32,
        width: 32,
        borderRadius: 5
    },
    mapCalloutIconFlex: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 5,
        width: '100%',
    },
    mapCalloutFlexeachListItems: {
        display: 'flex',
        flexDirection: 'row',
        gap: 5,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 2,
        paddingHorizontal: 5,
        borderWidth: 1,
        borderColor: 'hsla(260,11%,95%,1)',
        borderRadius: 5,

    },
    mapCalloutIconsText: {
        color: appColors.deepGrey,
    },
    mapCalloutText: {
        color: appColors.deepGrey,
        fontSize: 12
    },
     ListEmpty: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});