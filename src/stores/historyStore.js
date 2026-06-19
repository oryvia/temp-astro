import { create } from 'zustand';
import { historyMock } from '../mock/history.mock';

const getSectionTitle = date => {
    const today = new Date();
    const yesterday = new Date();

    yesterday.setDate(today.getDate() - 1);

    const todayString =
        today.toISOString().split('T')[0];

    const yesterdayString =
        yesterday.toISOString().split('T')[0];

    if (date === todayString) {
        return 'Today';
    }

    if (date === yesterdayString) {
        return 'Yesterday';
    }

    return date;
};

const computeDerivedState = history => {
    const completedCalls = history.filter(
        item => item.status === 'completed'
    ).length;

    const totalMinutes = history.reduce(
        (total, item) => {
            if (
                item.status !== 'completed' ||
                !item.duration
            ) {
                return total;
            }

            return (
                total +
                (parseInt(item.duration, 10) || 0)
            );
        },
        0
    );

    const talkTime = `${Math.floor(
        totalMinutes / 60
    )}h ${totalMinutes % 60}m`;

    const grouped = history.reduce(
        (acc, item) => {
            if (!acc[item.date]) {
                acc[item.date] = [];
            }

            acc[item.date].push(item);

            return acc;
        },
        {}
    );

    const historySections = [];

    Object.entries(grouped).forEach(
        ([date, records]) => {
            historySections.push({
                type: 'header',
                key: `header-${date}`,
                title: getSectionTitle(date),
            });

            records.forEach(item => {
                historySections.push({
                    ...item,
                    type: 'card',
                    key: item.id,
                });
            });
        }
    );

    return {
        completedCalls,
        talkTime,
        historySections,
        recentHistory:
            history.slice(0, 5),
    };
};

const initialHistory = historyMock;

export const useHistoryStore = create(
    set => ({
        history: initialHistory,

        ...computeDerivedState(
            initialHistory
        ),

        addHistory: item =>
            set(state => {
                const history = [
                    item,
                    ...state.history,
                ];

                return {
                    history,
                    ...computeDerivedState(
                        history
                    ),
                };
            }),

        updateHistory: (
            id,
            updates
        ) =>
            set(state => {
                const history =
                    state.history.map(
                        item =>
                            item.id === id
                                ? {
                                    ...item,
                                    ...updates,
                                }
                                : item
                    );

                return {
                    history,
                    ...computeDerivedState(
                        history
                    ),
                };
            }),

        removeHistory: id =>
            set(state => {
                const history =
                    state.history.filter(
                        item =>
                            item.id !== id
                    );

                return {
                    history,
                    ...computeDerivedState(
                        history
                    ),
                };
            }),
    })
);
