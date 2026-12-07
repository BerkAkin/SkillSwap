import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_ENDPOINTS } from '../../../core/constants/api-endpoints';
import { IOfferDecisionResponseModel } from '../models/IOfferDecisionResponseModel';
import { IUserAdvertOffersResponseModel } from '../models/IUserAdvertOffersResponseModel';
import { UserAdvertStateService } from '../states/user-advert-state-service';
import { UserOfferStateService } from '../states/user-offer-state-service';

@Injectable({ providedIn: 'root' })
export class UserOfferService {
    constructor(
        private httpClient: HttpClient,
        public userAdvertStateService: UserAdvertStateService,
        public userOfferStateService: UserOfferStateService,
    ) { }

    public getOffers(page: number = 1) {
        return this.httpClient.get<IUserAdvertOffersResponseModel>(
            `${API_ENDPOINTS.adverts.offers}?advertId=${this.userAdvertStateService.selectedAdvertDetails()?.id}&page=${page}`
        )
    }

    public changeOfferPage(page: number) {
        this.getOffers(page).subscribe({
            next: (response) => this.userOfferStateService.offersResponse.set(response),
            error: (error) => console.log("an error has occured while changing the page: ", error)
        })
    }

    public nextPage() {
        const response = this.userOfferStateService.offersResponse();
        if (!response) return;

        const currentPage = response.offers.current_page;
        const lastPage = response.offers.last_page;

        if (currentPage < lastPage) {
            this.changeOfferPage(currentPage + 1);
        }
    }

    public previousPage() {
        const response = this.userOfferStateService.offersResponse();
        if (!response) return;

        const currentPage = response.offers.current_page;

        if (currentPage > 1) {
            this.changeOfferPage(currentPage - 1);
        }
    }

    decideOffer(decision: 'accepted' | 'rejected', offerId: number) {
        return this.httpClient.put<IOfferDecisionResponseModel>
            (`${API_ENDPOINTS.offers.decideOffer(offerId)}`, { decision: decision });
    }
}
