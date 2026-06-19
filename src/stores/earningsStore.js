import { create } from 'zustand';
import { transactionMock } from '../mock/tansaction.mock';

const today = new Date();
const yesterday = new Date();

yesterday.setDate(yesterday.getDate() - 1);

const getTransactionLabels = dateString => {
    const [year, month, day] = dateString
        .split('-')
        .map(Number);

    const date = new Date(
        year,
        month - 1,
        day
    );

    const formattedDate =
        date.toLocaleDateString(
            'en-GB',
            {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                timeZone: 'Asia/Kolkata',
            }
        );

    const dayName =
        date.toLocaleDateString(
            'en-US',
            {
                weekday: 'long',
                timeZone: 'Asia/Kolkata',
            }
        );

    const isoDate =
        date.toLocaleDateString(
            'en-CA',
            {
                timeZone: 'Asia/Kolkata',
            }
        );

    const todayIso =
        today.toLocaleDateString(
            'en-CA',
            {
                timeZone: 'Asia/Kolkata',
            }
        );

    const yesterdayIso =
        yesterday.toLocaleDateString(
            'en-CA',
            {
                timeZone: 'Asia/Kolkata',
            }
        );

    if (isoDate === todayIso) {
        return {
            title: 'Today',
            subtitle: formattedDate,
        };
    }

    if (isoDate === yesterdayIso) {
        return {
            title: 'Yesterday',
            subtitle: formattedDate,
        };
    }

    return {
        title: formattedDate,
        subtitle: dayName,
    };
};

const computeDerivedState = transactions => {
    const groupedTransactions =
        transactions.map(item => ({
            ...item,
            ...getTransactionLabels(
                item.date
            ),
        }));

    return {
        groupedTransactions,

        todayEarnings: 2450,
        weekEarnings: 8200,
        monthEarnings: 18450,

        totalCalls: 12,

        talkTime: '3h 23m',
    };
};

const initialTransactions =
    transactionMock;

export const useEarningsStore =
    create(set => ({
        transactions:
            initialTransactions,

        selectedCategory:
            'Today',

        ...computeDerivedState(
            initialTransactions
        ),

        setSelectedCategory:
            selectedCategory =>
                set({
                    selectedCategory,
                }),

        addTransaction: item =>
            set(state => {
                const transactions = [
                    item,
                    ...state.transactions,
                ];

                return {
                    transactions,
                    ...computeDerivedState(
                        transactions
                    ),
                };
            }),

        updateTransaction: (
            id,
            updates
        ) =>
            set(state => {
                const transactions =
                    state.transactions.map(
                        item =>
                            item.id === id
                                ? {
                                      ...item,
                                      ...updates,
                                  }
                                : item
                    );

                return {
                    transactions,
                    ...computeDerivedState(
                        transactions
                    ),
                };
            }),

        removeTransaction: id =>
            set(state => {
                const transactions =
                    state.transactions.filter(
                        item =>
                            item.id !== id
                    );

                return {
                    transactions,
                    ...computeDerivedState(
                        transactions
                    ),
                };
            }),
    }));
