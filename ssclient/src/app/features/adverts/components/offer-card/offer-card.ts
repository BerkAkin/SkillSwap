import { Component, input } from '@angular/core';
import { AdvertsService } from '../../services/adverts-service';
import { ClickableComponent } from '../../../general/components/clickable-component/clickable-component';
import { FormsModule } from '@angular/forms';
import { UserInfoService } from '../../../user/services/user-info-service';
import { ToastAbstractComponent } from '../../../general/components/toast-abstract-component/toast-abstract-component';

@Component({
  selector: 'app-offer-card',
  imports: [ClickableComponent, FormsModule],
  templateUrl: './offer-card.html',
  styleUrl: './offer-card.css',
})
export class OfferCard extends ToastAbstractComponent {
  constructor(public advertService: AdvertsService, public userSkills: UserInfoService) {
    super()
  }

  advertId = input<string | null>(null);
  skillId: string | null = "";

  makeOffer() {
    const advertId = this.advertId();
    const skillId = this.skillId;

    if (!advertId || !skillId) return;

    this.advertService.makeOffer(advertId, skillId).subscribe({
      next: resp => this.showSuccess(resp.message),
      error: err => this.showFail(err.error.message),
    });
  }
}
