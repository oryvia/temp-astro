import React, { memo } from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';

import EmptyState from '../ui/EmptyState';
import UserRequestCard from '../ui/cards/UserRequestCard';
import CategoryFilter from '../ui/filters/CategoryFilter';
import { useRequestStore } from '../../stores/requestStore';

const categories = [
    'Pending',
    'Accepted',
    'Missed',
];

const RequestSection = () => {
    const requests = useRequestStore(
        state => state.filteredRequests
    );

    const selectedCategory =
        useRequestStore(
            state => state.selectedCategory
        );

    const setSelectedCategory =
        useRequestStore(
            state => state.setSelectedCategory
        );

    const hasRequests =
        requests.length > 0;

    return (
        <View style={styles.container}>
            <CategoryFilter
                categories={categories}
                selectedCategory={
                    selectedCategory
                }
                onSelect={
                    setSelectedCategory
                }
            />

            {hasRequests ? (
                <FlashList
                    data={requests}
                    estimatedItemSize={180}
                    keyExtractor={item =>
                        item.id.toString()
                    }
                    showsVerticalScrollIndicator={
                        false
                    }
                    ItemSeparatorComponent={() => (
                        <View
                            style={
                                styles.separator
                            }
                        />
                    )}
                    renderItem={({ item }) => (
                        <UserRequestCard
                            userName={item.userName}
                            category={item.category}
                            requestTime={item.requestTime}
                            language={item.language}
                            isReturningUser={item.isReturningUser}
                            variant="full"
                        />
                    )}
                />
            ) : (
                <EmptyState
                    title="No Active Requests"
                    message="You're all caught up. New consultation requests will appear here."
                    buttonText="Refresh"
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 0,
        gap: 16,
        paddingBottom: 104,
    },

    separator: {
        height: 14,
    },
});

export default memo(RequestSection);
