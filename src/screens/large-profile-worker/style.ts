import { hp, wp } from '@app/constants/app-height-width';
import { appColors } from '@app/constants/colors';
import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: wp(100),
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 16,
    },
    profileImage: {
        resizeMode: 'contain',
        width: hp(12),
        height: hp(12),
        margin: 5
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
    listItemText: {
        color: appColors.secondary,
        fontSize: 10,
        fontWeight: '400',
        lineHeight: 14,
    },
    dropDownItem: {
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: appColors.lightGray,
        paddingHorizontal: 20,
    },
    selectCountry: {
        borderWidth: 1,
        borderColor: appColors.black,
        borderRadius: 50,
        paddingVertical: 15,
        paddingHorizontal: 20,
    },
    input: {
        borderColor: appColors.lightGray,  // Color of the  border
        borderWidth: 1,       // Width of the  border
        fontSize: wp(4),
        fontWeight: '400',
        padding: 15,
        textAlign: 'center',
        borderRadius: 50,
        color: appColors.black,
        marginBottom: 15
    },
    error: {
        color: appColors.errorTxt,
        marginBottom: 15,
        marginLeft: 15,
    },

    // 24-Hours Dialog
    twentyFourHoursDialogCard: {
        backgroundColor: appColors.secondary,
        paddingHorizontal: 10, paddingVertical: 30,
        borderRadius: 10
    },
    twentyFourHoursDialogText: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 19,
        textAlign: 'center'
    },

    // Push Notifications
    pushNotficationsheader: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 24,
        color: appColors.black
    },
    pushNotficationsCard: {
        borderWidth: 1,
        borderColor: appColors.black,
        borderRadius: 50,
        padding: 15,
        marginBottom: 20
    },
    pushNotificationsNameText: {
        fontSize: 16,
        fontWeight: '800',
        lineHeight: 19,
        color: appColors.black
    },
    pushNotificationsSuccessText: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 24,
        color: appColors.primary
    },
    pushNotificationsGreyText: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 24,
        color: appColors.lightGray
    },

    // Help
    helpBottomCard: {
        backgroundColor: appColors.lightGray,
        padding: 15,
        marginVertical: 20,
        borderRadius: 10
    },
    helpBottomCardText: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 24,
        paddingHorizontal: 10,
        textAlign: 'center',
    },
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
    SearchInput: {
        borderColor: appColors.black,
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
        tintColor: appColors.black,
    },

    // Faq

    FaqNotficationsCard: {
        borderWidth: 1,
        borderColor: appColors.black,
        borderRadius: 10,
        padding: 15,
        marginBottom: 20
    },
    faqCardHead: {
        fontSize: 12,
        fontWeight: '800',
        lineHeight: 20,
        fontStyle: 'italic',
        marginBottom: 10,
    },
    faqCardSub: {
        fontSize: 12,
        fontWeight: '800',
        lineHeight: 20,
    },

    // Contact Support
    contactSupportEmailInput: {
        borderColor: appColors.black,  // Color of the  border
        borderWidth: 1,       // Width of the  border
        fontSize: wp(4),
        fontWeight: '400',
        padding: 15,
        borderRadius: 50,
        color: appColors.black,
        marginBottom: 15
    },
    fieldHeader: {
        color: appColors.black,
        fontSize: 16,
        lineHeight: 20,
        fontWeight: '400',
        marginBottom: 15,
    },

    // Upgrade Dialog

    upgradeCards: {
        backgroundColor: appColors.secondary,
        borderRadius: 10,
        padding: 20
    },
    upgradeText: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 19,
    },

    // Invite
    inviteText: {
        fontSize: 24,
        fontWeight: '500',
        lineHeight: 29,
    }
});