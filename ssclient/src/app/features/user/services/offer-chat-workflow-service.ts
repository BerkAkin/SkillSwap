import { Injectable } from '@angular/core';
import { UserChatService } from './user-chat-service';
import { UserOfferStateService } from '../states/user-offer-state-service';
import { IUserAdvertOffersModel } from '../models/IUserAdvertOffersModel';

@Injectable({
    providedIn: 'root'
})

export class OfferChatWorkflowService {
    constructor(
        private userChatService: UserChatService,
        private userOfferStateService: UserOfferStateService,
    ) { }

    async workflow(offer: IUserAdvertOffersModel) {
        await this.userOfferStateService.selectedOfferDetails.set(offer);
        await this.userChatService.clearChatWindow();
        await this.userChatService.getMessages();
    }
}
