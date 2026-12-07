import { Injectable } from '@angular/core';
import { UserChatService } from './user-chat-service';
import { UserOfferStateService } from '../states/user-offer-state-service';
import { IUserAdvertOffersModel } from '../models/IUserAdvertOffersModel';
import { UserMeetingsService } from './user-meetings-service';

@Injectable({
    providedIn: 'root'
})

export class OfferChatWorkflowService {
    constructor(
        private userChatService: UserChatService,
        private userOfferStateService: UserOfferStateService,
        private userMeetingService: UserMeetingsService,
    ) { }

    async workflow(offer: IUserAdvertOffersModel) {
        await this.userOfferStateService.selectedOfferDetails.set(offer);
        await this.userChatService.clearChatWindow();
        await this.userChatService.getMessages();
        if (this.userOfferStateService.selectedOfferDetails()?.status === "scheduled") {
            this.userMeetingService.getMeetingDetails();
        }
    }
}
