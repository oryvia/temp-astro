import { create } from 'zustand';
import { requestsMock } from '../mock/requests.mock';

const computeDerivedState = (
    requests,
    selectedCategory
) => {
    const filteredRequests =
        selectedCategory === 'Pending'
            ? requests
            : requests.filter(
                item =>
                    item.status.toLowerCase() ===
                    selectedCategory.toLowerCase()
            );

    return {
        filteredRequests,
        recentRequests: requests.slice(0, 3),

        pendingCount: requests.filter(
            item => item.status === 'pending'
        ).length,

        acceptedCount: requests.filter(
            item => item.status === 'accepted'
        ).length,

        missedCount: requests.filter(
            item => item.status === 'missed'
        ).length,
    };
};

const initialRequests = requestsMock;
const initialCategory = 'Pending';

export const useRequestStore = create(
    set => ({
        requests: initialRequests,
        selectedCategory:
            initialCategory,

        ...computeDerivedState(
            initialRequests,
            initialCategory
        ),

        setSelectedCategory:
            selectedCategory =>
                set(state => ({
                    selectedCategory,
                    ...computeDerivedState(
                        state.requests,
                        selectedCategory
                    ),
                })),

        acceptRequest: id =>
            set(state => {
                const requests =
                    state.requests.map(
                        item =>
                            item.id === id
                                ? {
                                    ...item,
                                    status:
                                        'accepted',
                                }
                                : item
                    );

                return {
                    requests,
                    ...computeDerivedState(
                        requests,
                        state.selectedCategory
                    ),
                };
            }),

        declineRequest: id =>
            set(state => {
                const requests =
                    state.requests.map(
                        item =>
                            item.id === id
                                ? {
                                    ...item,
                                    status:
                                        'missed',
                                }
                                : item
                    );

                return {
                    requests,
                    ...computeDerivedState(
                        requests,
                        state.selectedCategory
                    ),
                };
            }),
    })
);
