import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserAdvertStateService } from '../states/user-advert-state-service';
import { UserOfferStateService } from '../states/user-offer-state-service';

@Injectable({
    providedIn: 'root'
})
export class UserMeetingsService {
    constructor(
        private httpClient: HttpClient,
        private userAdvertStateService: UserAdvertStateService,
        private userOfferStateService: UserOfferStateService,

    ) { }

    scheduleMeeting(date: string, place: number, offerId: number) {
        const meeting = {
            date: date,
            place: place,
            advertId: this.userAdvertStateService.selectedAdvertDetails()!.id,
            offerId: offerId,
            offererId: this.userOfferStateService.selectedOfferDetails()!.offer_user.id,
        }

        console.log("Scheduling meeting with data:", meeting);
    }
}
