import { IChatMessageModel } from "./IChatMessageModel";

export interface IChatDetailResponseModel {
    message: string;
    response:
    {
        id: number;
        current_page: number;
        last_page: number;
        total: number;
        messages: IChatMessageModel[];
    }
}