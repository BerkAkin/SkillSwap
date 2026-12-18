import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { IUserAdvertResponseModel } from '../models/IUserAdvertsResponseModel';
import { UserAdvertStateService } from '../states/user-advert-state-service';

@Injectable({ providedIn: 'root' })

export class UserAdvertService {
    constructor(
        private httpClient: HttpClient,
        public userAdvertStateService: UserAdvertStateService,
    ) { }

    public loadAdverts(page: number = 1) {
        return this.httpClient.get<IUserAdvertResponseModel>(`${API_ENDPOINTS.me.adverts}?page=${page}`)
    }

    public deleteAdvert(id: string) {
        return this.httpClient.delete(API_ENDPOINTS.adverts.deleteAdvert(id));
    }

}
