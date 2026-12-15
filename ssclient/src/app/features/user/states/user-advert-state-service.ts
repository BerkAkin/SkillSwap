import { Injectable, signal } from '@angular/core';
import { IUserAdvertResponseModel } from '../models/IUserAdvertsResponseModel';
import { IAdvertDataModel } from '../../adverts/models/IAdvertDataModel';

@Injectable({
    providedIn: 'root'
})
export class UserAdvertStateService {
    userAdvertsResponse = signal<IUserAdvertResponseModel | null>(null);
    selectedAdvertDetails = signal<IAdvertDataModel | null>(null);
}
