import { Component } from '@angular/core';
import { UserOffers } from '../../../features/user/components/user-offers-meetings/user-offers/user-offers';
import { UserOfferMeeting } from '../../../features/user/components/user-adverts/user-offer-meeting/user-offer-meeting';

@Component({
  selector: 'app-user-meetings-offers',
  imports: [UserOffers, UserOfferMeeting],
  templateUrl: './user-meetings-offers.html',
  styleUrl: './user-meetings-offers.css',
})
export class UserMeetingsOffers { }
