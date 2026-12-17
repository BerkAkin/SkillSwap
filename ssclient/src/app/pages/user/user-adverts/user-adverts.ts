import { Component, OnInit } from '@angular/core';
import { UserAdvertService } from '../../../features/user/services/user-advert-service';
import { UserAdvertOffers } from '../../../features/user/components/user-adverts/user-advert-offers/user-advert-offers';
import { UserAdvertList } from '../../../features/user/components/user-adverts/user-advert-list/user-advert-list';
import { UserOfferChat } from '../../../features/user/components/user-adverts/user-offer-chat/user-offer-chat';
import { UserOfferMeeting } from '../../../features/user/components/user-adverts/user-offer-meeting/user-offer-meeting';

@Component({
  selector: 'app-my-adverts',
  imports: [UserAdvertList, UserAdvertOffers, UserOfferChat, UserOfferMeeting],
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
