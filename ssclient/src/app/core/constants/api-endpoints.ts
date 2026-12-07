import { environment } from "../../../environments/environment";

export const API_ENDPOINTS = {
    auth: {
        login: `${environment.apiUrl}/login`,
        register: `${environment.apiUrl}/register`
    },
    adverts: {
        getAll: `${environment.apiUrl}/adverts`,
        offers: `${environment.apiUrl}/advert/offers`,
    },
    offers: {
        decideOffer: (id: number) => `${environment.apiUrl}/offers/${id}/decide`,
    },
    chat: {
        chat: `${environment.apiUrl}/chats`,
    },
    skills: {
        getAll: `${environment.apiUrl}/skills`
    },
    achievements: {
        getAchievements: `${environment.apiUrl}/achievements`
    },
    meetings: {
        getMeetingTypes: `${environment.apiUrl}/meetings/types`,
        getOfferMeetings: `${environment.apiUrl}/meetings`, //offerId ekleneir yanına 
    },
    settings: {
        getSettings: `${environment.apiUrl}/settings`
    },
    me: {
        info: `${environment.apiUrl}/me`,
        skills: `${environment.apiUrl}/me/skills`,
        wishlist: `${environment.apiUrl}/me/wishlist`,
        setting: `${environment.apiUrl}/me/settings`,
        social: `${environment.apiUrl}/me/socials`,
        adverts: `${environment.apiUrl}/me/adverts`,
    }
}