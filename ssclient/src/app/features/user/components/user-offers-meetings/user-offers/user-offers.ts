import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { ClickableComponent } from '../../../../general/components/clickable-component/clickable-component';
import { OffersService } from '../../../../../pages/services/offers-service';
import { OffersStateService } from '../../../../../pages/states/offers-state-service';
import { OfferChatWorkflowService } from '../../../services/offer-chat-workflow-service';
import { IUserAdvertOffersModel } from '../../../models/IUserAdvertOffersModel';
import { UserOfferChat } from '../../user-adverts/user-offer-chat/user-offer-chat';

@Component({
  selector: 'app-user-offers',
  imports: [ClickableComponent, NgClass, UserOfferChat],
  templateUrl: './user-offers.html',
  styleUrl: './user-offers.css',
})
export class UserOffers implements OnInit, OnDestroy {
  constructor(
    public OfferService: OffersService,
    public OfferStateService: OffersStateService,
    public offerChatWorkflowService: OfferChatWorkflowService) { }

  ngOnInit() {
    this.OfferService.LoadOffers()
      .subscribe({
        next: resp => { this.OfferStateService.myOffers.set(resp); console.log(resp) },
        error: err => console.log(err),
      });
  }
  ngOnDestroy(): void {
    this.OfferStateService.myOffers.set(null);
  }

  onCancel(id: number) {
    this.OfferService.CancelOffer(id).subscribe({
      next: resp => console.log(resp),
      error: err => console.log(err)
    })
  }

  onPageChange(param?: 'next') {
    let query;
    let currentPage = this.OfferStateService.myOffers()?.data.current_page ?? 1;
    let lastPage = this.OfferStateService.myOffers()?.data.last_page ?? 1;

    if (param) {
      if (currentPage < lastPage)
        query = this.OfferService.LoadOffers(currentPage + 1);
    }
    else {
      if (currentPage > 1)
        query = this.OfferService.LoadOffers(currentPage - 1);
    }
    return query?.subscribe({
      next: resp => this.OfferStateService.myOffers.set(resp),
      error: err => console.log(err)
    })
  }

  onSelectOffer(offer: IUserAdvertOffersModel) {
    console.log("pffer", offer);
    this.offerChatWorkflowService.workflow(offer);
  }
}
