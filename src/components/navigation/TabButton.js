import React, { memo } from 'react';
import {
    Pressable,
    StyleSheet,
} from 'react-native';

const TabButton = ({
    icon,
    onPress,
}) => {
    return (
        <Pressable
            style={styles.container}
            onPress={onPress}
            hitSlop={12}>
            {icon}
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: 56,

        justifyContent: 'center',
        alignItems: 'center',

        zIndex: 2,
    },
});

export default memo(TabButton);
