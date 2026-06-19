import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { typography } from '../../../theme/typography';
import { colors } from '../../../theme/colors';

const CategoryFilter = ({
    categories = [],
    selectedCategory,
    onSelect,
}) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {categories.map(category => {
                const isSelected = category === selectedCategory;

                return (
                    <Pressable
                        key={category}
                        onPress={() => onSelect?.(category)}
                        style={[
                            styles.chip,
                            isSelected && styles.selectedChip,
                        ]}
                    >
                        <Text
                            style={[
                                styles.text,
                                isSelected && styles.selectedText,
                            ]}
                        >
                            {category}
                        </Text>
                    </Pressable>
                );
            })}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 6,
        borderRadius: 34,
        backgroundColor: colors.background,
        flexGrow: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    chip: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 50,
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 70,
    },

    selectedChip: {
        backgroundColor: colors.primary600,
    },

    text: {
        ...typography.bodySmall,
        color: colors.textTertiary,
        fontWeight: '500',
    },

    selectedText: {
        color: colors.textInverse,
    },
});

export default CategoryFilter;
