import { Component } from '@angular/core';
import { UserAdvertDetailsService } from '../../services/user-advert-details-service';
import { DatePipe, NgClass } from '@angular/common';
import { UserChatService } from '../../services/user-chat-service';
import { UserOfferService } from '../../services/user-offer-service';
import { ClickableComponent } from '../../../general/components/clickable-component/clickable-component';

@Component({
  selector: 'app-user-advert-details',
  imports: [DatePipe, ClickableComponent, NgClass],
  templateUrl: './user-advert-details.html',
  styleUrl: './user-advert-details.css',
})
export class UserAdvertDetails {
  constructor(public userAdvertDetailService: UserAdvertDetailsService, public userChatService: UserChatService, public userOfferService: UserOfferService) { }

  onDecideOffer(decision: 'accepted' | 'rejected', id: number) {
    this.userOfferService.decideOffer(decision, id).subscribe({
      next: (resp) => console.log(resp),
      error: (err) => console.log(err)
    });
  }

  getMessages(offerId: number) {
    this.userChatService.clearChatWindow();
    this.userChatService.getMessages(offerId);
  }
}
