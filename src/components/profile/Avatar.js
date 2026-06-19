import React, { memo } from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';
import { Image } from 'react-native';
import { Camera } from 'lucide-react-native';

import { shadows } from '../ui/BoxShadow';
import Button from '../ui/Buttons/Button';
import { colors } from '../../theme/colors';

const CameraIcon = memo(() => (
    <Camera
        size={24}
        color={colors.primary700}
    />
));

const Avatar = ({
    source,
    size = 160,
    onEdit,
}) => {
    const avatarStyle = {
        width: size,
        height: size,
        borderRadius: size / 2,
    };

    return (
        <View style={styles.container}>
            <View
                style={[
                    styles.avatar,
                    avatarStyle,
                ]}>
                {source && (
                    <Image
                        source={source}
                        style={styles.image}
                        resizeMode="cover"
                    />
                )}
            </View>

            <Button
                variant="icon"
                onPress={onEdit}
                backgroundColor={colors.primary100}
                style={styles.cameraButton}
                icon={<CameraIcon />}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        alignSelf: 'center',
        paddingTop: 18,
    },

    avatar: {
        backgroundColor: colors.neutral100,
        overflow: 'hidden',
        ...shadows.medium,
    },

    image: {
        width: '100%',
        height: '100%',
    },

    cameraButton: {
        position: 'absolute',
        zIndex: 1,
        right: 10,
        bottom: 0,
    },
});

export default memo(Avatar);
