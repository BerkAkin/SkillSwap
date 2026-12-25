import { environment } from "../../../environments/environment";

export const API_ENDPOINTS = {
    auth: {
        login: `${environment.apiUrl}/login`,
        register: `${environment.apiUrl}/register`,
        csrf: `http://localhost:8000/sanctum/csrf-cookie`,
        logout: `${environment.apiUrl}/logout`,

    },
    adverts: {
        adverts: `${environment.apiUrl}/adverts`, //hem get hem post
        deleteAdvert: (id: string) => `${environment.apiUrl}/adverts/${id}`,
        offers: `${environment.apiUrl}/advert/offers`,
        makeOffer: (id: string) => `${environment.apiUrl}/adverts/${id}/offers`,
    },
    offers: {
        myOffers: `${environment.apiUrl}/me/offers`,
        deleteOffer: (id: number) => `${environment.apiUrl}/me/offers/${id}`,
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
        meeting: `${environment.apiUrl}/meetings`, //hem offerId ile get hem meeting post için hem de meetingId ile udpdate için
    },
    //daha sonra bu endpointler ayrılacak ve servis içinde endpoint sonuna vesaire ekleme işlemi yapılmayacak 
    // onun yerine burada metot haline getirilecek gerekirse interceptorda body ve parametre ekleme işlemleri yapılacak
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