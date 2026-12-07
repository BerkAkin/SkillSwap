import { Component, OnInit } from '@angular/core';
import { AdvertCreator } from '../../../features/adverts/components/advert-creator/advert-creator';
import { UserAdvertList } from '../../../features/user/components/user-advert-list/user-advert-list';
import { UserAdvertService } from '../../../features/user/services/user-advert-service';
import { UserOfferChat } from '../../../features/user/components/user-offer-chat/user-offer-chat';
import { UserAdvertOffers } from '../../../features/user/components/user-advert-offers/user-advert-offers';
import { UserOfferMeeting } from '../../../features/user/components/user-offer-meeting/user-offer-meeting';

@Component({
  selector: 'app-my-adverts',
  imports: [AdvertCreator, UserAdvertList, UserAdvertOffers, UserOfferChat, UserOfferMeeting],
  templateUrl: './user-adverts.html',
  styleUrl: './user-adverts.css',
})
export class UserAdverts implements OnInit {
  constructor(
    public userAdvertService: UserAdvertService
  ) { }

  ngOnInit() {
    this.userAdvertService.loadAdverts();
  }

}
