import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { IOfferDecisionResponseModel } from '../models/IOfferDecisionResponseModel';

@Injectable({ providedIn: 'root' })
export class UserOfferService {
    constructor(private httpClient: HttpClient) { }

    decideOffer(decision: 'accepted' | 'rejected', offerId: number) {
        return this.httpClient.put<IOfferDecisionResponseModel>
            (`${API_ENDPOINTS.offers.decideOffer(offerId)}`, { decision: decision });
    }
}
