import { Injectable, signal } from '@angular/core';
import { IUserAdvertResponseModel } from '../models/IUserAdvertsResponseModel';
import { IUserAdvertModel } from '../models/IUserAdvertsModel';

@Injectable({
    providedIn: 'root'
})
export class UserAdvertStateService {
    userAdvertsResponse = signal<IUserAdvertResponseModel | null>(null);
    selectedAdvertDetails = signal<IUserAdvertModel | null>(null);
}
