import { Component, OnDestroy } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { UserOfferService } from '../../../services/user-offer-service';
import { UserOfferStateService } from '../../../states/user-offer-state-service';
import { UserAdvertStateService } from '../../../states/user-advert-state-service';
import { OfferChatWorkflowService } from '../../../services/offer-chat-workflow-service';
import { ClickableComponent } from '../../../../general/components/clickable-component/clickable-component';
import { IUserAdvertOffersModel } from '../../../models/IUserAdvertOffersModel';
import { ToastAbstractComponent } from '../../../../general/components/toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-user-advert-offers',
  imports: [DatePipe, ClickableComponent, NgClass],
  templateUrl: './user-advert-offers.html',
  styleUrl: './user-advert-offers.css',
})
export class UserAdvertOffers extends ToastAbstractComponent implements OnDestroy {
  constructor(
    public userOfferService: UserOfferService,
    public userOfferStateService: UserOfferStateService,
    public userAdvertStateService: UserAdvertStateService,
    public offerChatWorkflowService: OfferChatWorkflowService
  ) {
    super()
  }

  ngOnDestroy(): void {
    this.userOfferStateService.selectedOfferDetails.set(null);
    this.userOfferStateService.offersResponse.set(null);
  }

  onDecideOffer(decision: 'accepted' | 'rejected', id: number) {
    this.userOfferService.decideOffer(decision, id).subscribe({
      next: resp => this.showSuccess(resp.message),
      error: err => this.showFail(err.error.message)
    });
  }

  onShowChat(offer: IUserAdvertOffersModel) {
    this.offerChatWorkflowService.workflow(offer);
  }

  onNextPage() {
    this.userOfferService.nextPage();
  }

  onPrevPage() {
    this.userOfferService.previousPage();
  }

}
