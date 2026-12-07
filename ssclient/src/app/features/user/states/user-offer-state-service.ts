import { Injectable, signal } from '@angular/core';
import { IUserAdvertOffersResponseModel } from '../models/IUserAdvertOffersResponseModel';
import { IUserAdvertOffersModel } from '../models/IUserAdvertOffersModel';

@Injectable({
    providedIn: 'root'
})
export class UserOfferStateService {
    offersResponse = signal<IUserAdvertOffersResponseModel | null>(null);
    selectedOfferDetails = signal<IUserAdvertOffersModel | null>(null);
}
