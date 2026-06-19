import { create } from 'zustand';

export const useProfileStore = create(set => ({
    name: 'DJ Rajesh',
    email: 'djrajesh95@gmail.com',
    phone: '+91 7492304805',
    dateOfBirth: '15 Aug 1995',
    about:
        'Experienced in guiding people with clarity and wisdom.',
    image: null,
    consultations: 1248,
    experience: 8,

    expertise: [
        'Career Guidance',
        'Marriage',
        'Health',
    ],

    languages: [
        'Hindi',
        'English',
    ],

    updateName: name =>
        set({
            name,
        }),

    updateEmail: email =>
        set({
            email,
        }),

    updatePhone: phone =>
        set({
            phone,
        }),

    updateDateOfBirth: dateOfBirth =>
        set({
            dateOfBirth,
        }),

    updateAbout: about =>
        set({
            about,
        }),

    updateImage: image =>
        set({
            image,
        }),

    addExpertise: expertise =>
        set(state => ({
            expertise: [
                ...state.expertise,
                expertise,
            ],
        })),

    removeExpertise: expertise =>
        set(state => ({
            expertise:
                state.expertise.filter(
                    item => item !== expertise
                ),
        })),

    addLanguage: language =>
        set(state => ({
            languages: [
                ...state.languages,
                language,
            ],
        })),

    removeLanguage: language =>
        set(state => ({
            languages:
                state.languages.filter(
                    item => item !== language
                ),
        })),
}));
