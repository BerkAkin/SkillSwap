import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IUserAdvertOffersResponseModel } from '../../features/user/models/IUserAdvertOffersResponseModel';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';

@Injectable({ providedIn: 'root' })
export class OffersService {
    constructor(private httpClient: HttpClient) { }

    public LoadOffers(page: number = 1) {
        return this.httpClient.get<IUserAdvertOffersResponseModel>(`${API_ENDPOINTS.offers.myOffers}`, { params: { page } });
    }

    public CancelOffer(id: number) {
        return this.httpClient.delete(`${API_ENDPOINTS.offers.deleteOffer(id)}`);
    }

}
