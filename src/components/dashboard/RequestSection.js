import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

import SectionHeader from '../ui/headers/SectionHeader';
import UserRequestCard from '../ui/cards/UserRequestCard';
import { useRequestStore } from '../../stores/requestStore';

// Import the master iOS engine
import FluidMotion from '../animations/FluidMotion';

const RequestSection = () => {
    const recentRequests = useRequestStore(state => state.recentRequests);
    const requestCount = recentRequests.length;

    return (
        <View style={styles.container}>
            <SectionHeader
                title={`Active Requests (${requestCount})`}
                variant="action"
                actionText="View All"
            />

            <View style={styles.listContainer}>
                {recentRequests.map((item, index) => (
                    // Injects automatic 45ms step cascades per item index
                    <FluidMotion key={item.id} variant="list-stagger" index={index}>
                        <UserRequestCard
                            userName={item.userName}
                            category={item.category}
                            requestTime={item.requestTime}
                            language={item.language}
                            isReturningUser={item.isReturningUser}
                            variant="compact"
                        />
                    </FluidMotion>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 18,
        gap: 20,
    },
    listContainer: {
        gap: 14,
    },
});

export default memo(RequestSection);
