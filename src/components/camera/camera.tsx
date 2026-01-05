import { CameraView } from 'expo-camera';
import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native-ui-lib';
import { Ionicons, FontAwesome6 } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Alert, StyleSheet } from 'react-native';
import { useServices } from '@app/services';
import { hp, wp } from '@app/constants/app-height-width';
import { TabView } from 'react-native-tab-view';
import { Audio } from 'expo-av';
import { appColors } from '@app/constants/colors';

export const Camera: React.FC<any> = ({ mediaImages, setMediaImages, mediaVideos, setMediaVideos, setCameraStatus }) => {

    const { t } = useServices();

    // State
    // const [facing, setFacing] = useState<any>('back');

    const [cameraRef, setCameraRef] = useState<any>(null);

    // Video recording status
    const [isRecording, setIsRecording] = useState(false);

    // Tab routes
    const [routes] = useState([
        { key: 'first', title: t.do('photo') },
        { key: 'second', title: t.do('video') },
    ]);

    // Tab current index 
    const [index, setIndex] = useState(0);

    // Select image from gallary
    const openGallery = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission required', 'Media library permission is required to select a photo.');
            return;
        }

        if (mediaImages.length >= 10) {
            Alert.alert('Limit reached', 'You can only upload up to 10 images.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            let images = [...mediaImages];
            images.push(result.assets[0].uri);
            setMediaImages(images);
        }
    };

    // Capture image
    const openCamera = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission required', 'Camera permission is required to take a photo.');
            return;
        }

        if (mediaImages.length >= 10) {
            Alert.alert('Limit reached', 'You can only upload up to 10 images.');
            return;
        }

        if (cameraRef) {
            const { uri } = await cameraRef.takePictureAsync();

            if (uri) {
                let images = [...mediaImages];
                images.push(uri);
                setMediaImages(images);
            }
        }
    };

    // Start video recording
    const startVideoRecording = async () => {
        if (cameraRef) {
            try {
                setIsRecording(true);
                const videoData = await cameraRef.recordAsync();
                let video = [...mediaVideos];
                video.push(videoData?.uri);
                setMediaVideos(video);
            } catch (error) {
                console.log('Error', 'An error occurred while recording the video.');
                console.error(error);
            } finally {
                setIsRecording(false);
            }
        }
    }

    // Stop video recording
    const stopRecording = () => {
        if (cameraRef && isRecording) {
            cameraRef.stopRecording();
            setIsRecording(false);
        }
    };

    // Toggle camera facing
    // const toggleCameraFacing = () => {
    //     setFacing(facing === 'back' ? 'front' : 'back');
    // }

    // Close Camera
    const CameraClose = () => {
        setCameraStatus(false);
    }

    // Dynamic renderScene
    const renderScene = ({ route }: { route: { key: string } }) => {
        switch (route.key) {
            case 'first':
                return <View></View>;
            case 'second':
                return <View></View>;
            default:
                return null;
        }
    };

    // Tab Bar
    const renderTabBar = (props: any) => {
        const { navigationState, jumpTo } = props;
        return (
            <View row style={{ borderRadius: 50, borderWidth: 1, borderColor: '#55986C', overflow: 'hidden', backgroundColor: appColors.secondary }}>
                {navigationState.routes.map((route: any, i: number) => {
                    const focused = navigationState.index === i;
                    return (
                        <TouchableOpacity
                            key={route.key}
                            onPress={() => jumpTo(route.key)}
                            style={[{ backgroundColor: focused ? appColors.primary : appColors.secondary }, styles.tabBarTouchOpacity]}
                        >
                            <Text style={[{ color: focused ? appColors.secondary : appColors.primary }, styles.tabBarTextStyle]}>
                                {route.title}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        );
    };

    // Audio Permission
    useEffect(() => {
        Audio.requestPermissionsAsync();
    }, []);

    return (
        <CameraView
            style={{ flex: 1 }}
            // facing={facing}
            ref={ref => setCameraRef(ref)}
            mode={index === 0 ? "picture" : "video"}
            animateShutter={true}
        >
            <TouchableOpacity onPress={() => { CameraClose() }}>
                <Ionicons name="close" size={28} color={appColors.secondary} style={styles.closeIcon} />
            </TouchableOpacity>
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                style={{ margin: 20 }}
                renderTabBar={renderTabBar}
            />
            <View style={styles.bottomActionIcons}>
                <TouchableOpacity onPress={openGallery}>
                    <Image
                        style={styles.gallaryIcon}
                        contentFit="cover"
                        source={require('../../../assets/images/create-new-work-icon/select-gallary.png')}
                    />
                </TouchableOpacity>
                {index === 0 && (
                    <TouchableOpacity style={styles.cameraGreenTouchOpacity} onPress={openCamera}>
                        <FontAwesome6 name="camera" size={40} color={appColors.primary} style={styles.cameraGreenIcons} />
                    </TouchableOpacity>
                )}
                {index === 1 && (!isRecording ? (
                    <TouchableOpacity style={styles.cameraGreenTouchOpacity} onPress={() => { startVideoRecording() }}>
                        <FontAwesome6 name="video" size={40} color={appColors.primary} style={styles.cameraGreenIcons} />
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity style={styles.cameraRedTouchOpacity} onPress={stopRecording}>
                        <FontAwesome6 name="video" size={40} color={appColors.errorTxt} style={styles.cameraRedIcon} />
                    </TouchableOpacity>
                )
                )}
                <View>
                    {/* <TouchableOpacity onPress={() => { toggleCameraFacing() }}>
                    <FontAwesome6 name="camera-rotate" size={40} color={appColors.secondary} />
                </TouchableOpacity> */}
                </View>
            </View>
        </CameraView>
    );
};
const styles = StyleSheet.create({
    bottomActionIcons: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        margin: 20
    },
    closeIcon: {
        marginTop: 20,
        marginLeft: 20
    },
    gallaryIcon: {
        height: 40,
        width: 40,
    },
    cameraGreenTouchOpacity: {
        alignItems: 'center',
        backgroundColor: appColors.secondary,
        padding: 3,
        borderRadius: 50,
        borderWidth: 2,
        borderColor: appColors.primary
    },
    cameraGreenIcons: {
        backgroundColor: appColors.secondary,
        padding: 20,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: appColors.primary
    },
    cameraRedTouchOpacity: {
        alignItems: 'center',
        backgroundColor: appColors.secondary,
        padding: 3,
        borderRadius: 50,
        borderWidth: 2,
        borderColor: appColors.errorTxt
    },
    cameraRedIcon: {
        backgroundColor: appColors.secondary,
        padding: 20,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: appColors.errorTxt
    },
    tabBarStyle: {
        borderRadius: 50,
        borderWidth: 1,
        borderColor: appColors.primary,
        overflow: 'hidden',
        shadowColor: 'transparent',
        position: 'absolute',  // Ensure it's at the bottom
        bottom: 0,
        left: 0,
        right: 0
    },
    tabBarTextStyle: {
        fontSize: hp(1.5),
        lineHeight: 25,
        paddingTop: 5,
        paddingBottom: 5,
        width: wp(44.7),
        fontWeight: '700',
        textAlign: 'center',
        textTransform: 'uppercase',
    },
    tabBarTouchOpacity: {
        borderRadius: 50,
        overflow: 'visible',

    }
});
