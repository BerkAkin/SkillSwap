import { IAdvertDataModel } from "../../adverts/models/IAdvertDataModel";

export interface IUserAdvertResponseModel {
    message: string;
    data: {
        data: IAdvertDataModel[];
        current_page: number;
        last_page: number;
    };
}