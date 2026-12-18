import { Injectable, signal } from '@angular/core';
import { IUserAdvertOffersResponseModel } from '../../features/user/models/IUserAdvertOffersResponseModel';

@Injectable({ providedIn: 'root' })
export class OffersStateService {
    myOffers = signal<IUserAdvertOffersResponseModel | null>(null);
}
