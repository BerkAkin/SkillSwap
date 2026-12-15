import { Injectable } from '@angular/core';
import { UserOfferStateService } from '../states/user-offer-state-service';
import { UserOfferService } from './user-offer-service';
import { UserAdvertStateService } from '../states/user-advert-state-service';
import { HttpClient } from '@angular/common/http';
import { IAdvertDataModel } from '../../adverts/models/IAdvertDataModel';

@Injectable({
    providedIn: 'root'
})
export class AdvertOffersWorkflowService {

    constructor(
        public httpClient: HttpClient,
        public userAdvertStateService: UserAdvertStateService,
        public userOfferService: UserOfferService,
        public userOfferStateService: UserOfferStateService,
    ) { }

    async workflow(advert: IAdvertDataModel) {
        await this.userAdvertStateService.selectedAdvertDetails.set(advert);

        await this.userOfferService.getOffers()
            .subscribe({
                next: (response) => this.userOfferStateService.offersResponse.set(response),
                error: (error) => console.log("an error has occured while getting the offers: ", error)
            })

    }

}
