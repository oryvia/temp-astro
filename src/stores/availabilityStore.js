import { create } from 'zustand';

export const useAvailabilityStore = create(set => ({
    isAvailable: true,

    workingDays: [
        'Mon',
        'Tue',
        'Wed',
        'Thu',
        'Fri',
        'Sat',
    ],

    showTimeSheet: false,

    selectedField: '',

    startTime: '08:00 AM',

    endTime: '09:00 PM',

    breakTime: '01:00 PM – 02:00 PM',

    toggleAvailability: () =>
        set(state => ({
            isAvailable: !state.isAvailable,
        })),

    toggleDay: day =>
        set(state => ({
            workingDays: state.workingDays.includes(day)
                ? state.workingDays.filter(
                      item => item !== day
                  )
                : [...state.workingDays, day],
        })),

    openTimeSheet: field =>
        set({
            showTimeSheet: true,
            selectedField: field,
        }),

    closeTimeSheet: () =>
        set({
            showTimeSheet: false,
        }),

    setStartTime: time =>
        set({
            startTime: time,
        }),

    setEndTime: time =>
        set({
            endTime: time,
        }),

    setBreakTime: time =>
        set({
            breakTime: time,
        }),
}));
