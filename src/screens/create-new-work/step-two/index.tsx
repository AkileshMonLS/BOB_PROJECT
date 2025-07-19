import React, { useState } from 'react';
import { useAppearance } from '@app/utils/hooks';
import { Text, TextArea, TouchableOpacity, View } from 'react-native-ui-lib';
import { styles } from './style';
import { Image } from 'expo-image';
import { appColors } from '@app/constants/colors';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { Video } from 'expo-av';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useServices } from '@app/services';

export const StepTwo: React.FC<any> = ({ mediaImages, setMediaImages, mediaVideos, setMediaVideos, cameraStatus, setCameraStatus, stepTwoDescription, setStepTwoDescription }) => {
    useAppearance(); // for Dark Mode
    const { t } = useServices();

    const [currentSlideIndex, setCurrentSlideIndex] = useState(0); // State to track for swiper index

    const [isPlaying, setIsPlaying] = useState(false); // State to track if the video is playing

    // handle Description Change
    const handleDescriptionChange = (value: string) => {
        setStepTwoDescription(value);
    }

    // Close camera
    const selectImageHandle = () => {
        setCameraStatus(!cameraStatus);
    }

    // Video toggle play/pause
    const togglePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    // Remove images or videos function
    const removeImagesOrVideos = (status: boolean, uri: string) => {
        if (status) {
            let videos = [...mediaVideos];
            videos = videos.filter(item => item !== uri);
            setMediaVideos(videos)
        } else {
            let images = [...mediaImages];
            images = images.filter(item => item !== uri);
            setMediaImages(images);
        }
    }

    // Render Images and videos
    const renderMediaItem = (uri: any, index: number) => {
        const isVideo = uri.endsWith('.mp4');
        return (isVideo ? (
            <View>
                <Video
                    source={{ uri }}
                    style={styles.renderVideoStyle}
                    shouldPlay={isPlaying} // Control playback with state
                    isLooping={false}
                />
                <TouchableOpacity style={styles.renderVideoPlayPauseIcon} onPress={() => { togglePlayPause() }}>
                    {isPlaying ? (
                        <AntDesign name="pause" size={40} color={appColors.primary} />
                    ) : (
                        <AntDesign name="playcircleo" size={40} color={appColors.primary} />
                    )}
                </TouchableOpacity>
                <TouchableOpacity style={styles.renderVideoRemoveIcon} onPress={() => { removeImagesOrVideos(isVideo, uri) }}>
                    <AntDesign name="closecircleo" size={29} color={appColors.errorTxt} />
                </TouchableOpacity>
            </View>
        ) : (
            <View>
                <Image source={{ uri }} style={styles.renderImageStyle} />
                <TouchableOpacity style={styles.renderImageRemoveIcon} onPress={() => { removeImagesOrVideos(isVideo, uri) }}>
                    <AntDesign name="closecircleo" size={29} color={appColors.errorTxt} />
                </TouchableOpacity>
            </View>
        )
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.boxContainer}>
                {mediaVideos.length === 0 && mediaImages.length === 0 ? (
                    <View style={styles.cameraContainer}>
                        <TouchableOpacity onPress={selectImageHandle}>
                            <Image
                                style={styles.selectImageOrVideoIcon}
                                contentFit="cover"
                                source={require('../../../../assets/images/create-new-work-icon/camera.png')}
                            />
                        </TouchableOpacity>
                    </View>
                ) : (
                    <SwiperFlatList
                        index={currentSlideIndex}
                        showPagination
                        data={[...mediaImages, ...mediaVideos, null]}
                        onChangeIndex={({ index }) => setCurrentSlideIndex(index)}
                        paginationActiveColor={appColors.primary}
                        paginationDefaultColor={appColors.secondary}
                        paginationStyle={{ marginBottom: 70 }}
                        paginationStyleItem={styles.paginationDot}
                        renderItem={({ item, index }) => (
                            item === null ? (
                                <View style={styles.swiperNullValue}>
                                    <TouchableOpacity onPress={selectImageHandle}>
                                        <Image
                                            style={styles.selectImageOrVideoIcon}
                                            contentFit="cover"
                                            source={require('../../../../assets/images/create-new-work-icon/camera.png')}
                                        />
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <View>
                                    {renderMediaItem(item, index)}
                                </View>
                            )
                        )}
                    />
                )}
                <View style={styles.boxIconsFlex}>
                    <View style={styles.ChildBoxIconsFlex}>
                        <Image
                            style={{
                                height: 20,
                                width: 20,
                                tintColor: appColors.secondary,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Support.png')}
                        />
                        <Image
                            style={{
                                height: 20,
                                width: 20,
                                tintColor: appColors.lightGray,
                            }}
                            contentFit="cover"
                            source={require('../../../../assets/images/icons/Calendar.png')}
                        />
                    </View>
                    <Image
                        style={{
                            height: 20,
                            width: 20,
                            tintColor: appColors.lightGray,
                        }}
                        contentFit="cover"
                        source={require('../../../../assets/images/icons/Clock.png')}
                    />
                    <Image
                        style={{
                            height: 20,
                            width: 20,
                            tintColor: appColors.lightGray,
                        }}
                        contentFit="cover"
                        source={require('../../../../assets/images/icons/Location.png')}
                    />
                    <Image
                        style={{
                            height: 20,
                            width: 20,
                            tintColor: appColors.lightGray,
                        }}
                        contentFit="cover"
                        source={require('../../../../assets/images/icons/man.png')}
                    />
                </View>
            </View>
            {mediaVideos.length > 0 || mediaImages.length > 0 ? (
                <TextArea
                    borderWidth={1}
                    placeholder={t.do('enter_a_short_description')}
                    placeholderTextColor={appColors.lightGray}
                    padding={10}
                    value={stepTwoDescription}
                    onChangeText={handleDescriptionChange}
                    selectionColor={appColors.lightGray}
                    borderColor={appColors.lightGray}
                    color={appColors.lightGray}
                />
            ) : (null)}
            <TouchableOpacity>
                <Text style={styles.draftText}>Save as draft</Text>
            </TouchableOpacity>
        </View>
    );
};
