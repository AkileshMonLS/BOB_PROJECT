import { appColors } from '@app/constants/colors';
import React from 'react';
import { ActivityIndicator, StyleProp, ViewStyle } from 'react-native';
import { View, Text, Modal } from 'react-native-ui-lib';

type Props = {
    isLoading: boolean;
    loadingTxt?: string;
    loaderColor?: string;
    loadingIcon?: any;
    backgroundColor?: any;
    loaderSize?: any;
    modalStyle?: StyleProp<ViewStyle>;
    loaderStyle?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<ViewStyle>;
    textColor?: string;
};

export const FullScreenLoader: React.FC<Props> = ({
    isLoading = false,
    loadingTxt = 'Loading...',
    loadingIcon = null,
    backgroundColor = 'rgba(0, 0, 0, 0.5)',
    modalStyle = {},
    loaderStyle = {},
    loaderSize = 'large',
    loaderColor = appColors.primary,
    textStyle = {},
    textColor = appColors.secondary,

}) => {
    return (
        <Modal transparent={true} style={modalStyle} visible={isLoading}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: backgroundColor }}>
                {loadingIcon ? loadingIcon : <ActivityIndicator
                    style={loaderStyle}
                    size={loaderSize}
                    color={loaderColor}
                />}
                <Text style={textStyle} color={textColor} >{loadingTxt}</Text>
            </View>
        </Modal>
    );
};
