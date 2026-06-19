import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

import SectionHeader from '../ui/headers/SectionHeader';
import CallHistoryCard from '../ui/cards/CallHistoryCard';
import Timeline from '../ui/Timeline';
import { useHistoryStore } from '../../stores/historyStore';

const HistorySection = () => {
    const history = useHistoryStore(
        state => state.recentHistory
    );

    const historyLength = history.length;

    return (
        <View style={styles.container}>
            <SectionHeader
                title="History"
                variant="action"
            />

            <View style={styles.timelineContainer}>
                {history.map((item, index) => (
                    <Timeline
                        key={item.id}
                        time={item.time}
                        isActive={
                            item.status === 'completed'
                        }
                        isLast={
                            index === historyLength - 1
                        }>
                        <CallHistoryCard
                            variant="compact"
                            userName={item.userName}
                            category={item.category}
                            language={item.language}
                            time={item.time}
                            title={item.title}
                            description={item.description}
                            duration={item.duration}
                            statusVariant={
                                item.status === 'completed'
                                    ? 'duration'
                                    : 'missed'
                            }
                        />
                    </Timeline>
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

    timelineContainer: {
        position: 'relative',
    },
});

export default memo(HistorySection);
