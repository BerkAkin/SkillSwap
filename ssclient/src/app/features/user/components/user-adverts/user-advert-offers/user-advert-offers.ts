import { Component } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { UserOfferService } from '../../../services/user-offer-service';
import { UserOfferStateService } from '../../../states/user-offer-state-service';
import { UserAdvertStateService } from '../../../states/user-advert-state-service';
import { OfferChatWorkflowService } from '../../../services/offer-chat-workflow-service';
import { ClickableComponent } from '../../../../general/components/clickable-component/clickable-component';
import { IUserAdvertOffersModel } from '../../../models/IUserAdvertOffersModel';

@Component({
  selector: 'app-user-advert-offers',
  imports: [DatePipe, ClickableComponent, NgClass],
  templateUrl: './user-advert-offers.html',
  styleUrl: './user-advert-offers.css',
})
export class UserAdvertOffers {
  constructor(
    public userOfferService: UserOfferService,
    public userOfferStateService: UserOfferStateService,
    public userAdvertStateService: UserAdvertStateService,
    public offerChatWorkflowService: OfferChatWorkflowService
  ) { }

  onDecideOffer(decision: 'accepted' | 'rejected', id: number) {
    this.userOfferService.decideOffer(decision, id).subscribe({
      next: (resp) => console.log(resp),
      error: (err) => console.log(err)
    });
  }

  onShowChat(offer: IUserAdvertOffersModel) {
    this.offerChatWorkflowService.workflow(offer);
  }
}
