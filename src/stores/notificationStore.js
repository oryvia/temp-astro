import { create } from 'zustand';

export const useNotificationStore = create(set => ({
    consultationRequests: true,
    messages: true,
    reminders: true,
    promotions: false,

    toggleConsultationRequests: () =>
        set(state => ({
            consultationRequests:
                !state.consultationRequests,
        })),

    toggleMessages: () =>
        set(state => ({
            messages: !state.messages,
        })),
}));
