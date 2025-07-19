import { StatusBar, StyleSheet } from 'react-native';
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        paddingTop: (StatusBar.currentHeight || 0)
    },
    subContainer: {
        flex: 1,
        justifyContent: 'space-between',
    },
    buttonWrp: {
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'row',
        padding:20
    },
});