import { IChatMessageModel } from "./IChatMessageModel";

export interface IChatDetailDataModel {
    advert: {
        id: number;
    }
    offer: {
        id: number,
        status: string,
        user: {
            id: number,
            name: string
        },
        skill: {
            id: number
            name: string
        }
    }
    chat: {
        id: number;
        current_page: number;
        last_page: number;
        total: number;
        messages: IChatMessageModel[];
    }
}
