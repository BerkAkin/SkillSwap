export interface IUserAdvertOffersModel {
    id: number;
    is_you: boolean;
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