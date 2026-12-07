import { Component } from '@angular/core';
import { InfoPillComponent } from '../../../general/components/info-pill-component/info-pill-component';
import { DatePipe } from '@angular/common';
import { UserAdvertStateService } from '../../states/user-advert-state-service';
import { UserAdvertService } from '../../services/user-advert-service';
import { AdvertOffersWorkflowService } from '../../services/advert-offers-workflow-service';

@Component({
  selector: 'app-user-advert-list',
  imports: [InfoPillComponent, DatePipe],
  templateUrl: './user-advert-list.html',
  styleUrl: './user-advert-list.css',
})
export class UserAdvertList {
  constructor(
    public userAdvertStateService: UserAdvertStateService,
    public userAdvertService: UserAdvertService,
    public advertOffersWFService: AdvertOffersWorkflowService,
  ) { }
}
