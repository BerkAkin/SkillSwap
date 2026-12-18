import { IUserAdvertOffersModel } from "./IUserAdvertOffersModel";

export interface IUserAdvertOffersResponseModel {
    message: string;
    data: {
        current_page: number;
        last_page: number;
        data: IUserAdvertOffersModel[];
    };
}