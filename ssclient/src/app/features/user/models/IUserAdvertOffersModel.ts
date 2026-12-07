export interface IUserAdvertOffersModel {
    id: number;
    status: string;
    offer_user: {
        id: number;
        username: string;
    };
    offer_skill: {
        id: number;
        name: string;
    };
}