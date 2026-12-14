import { Component, input } from '@angular/core';
import { AdvertsService } from '../../services/adverts-service';
import { SkillService } from '../../../skills/services/skill-service';
import { ClickableComponent } from '../../../general/components/clickable-component/clickable-component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-offer-card',
  imports: [ClickableComponent, FormsModule],
  templateUrl: './offer-card.html',
  styleUrl: './offer-card.css',
})
export class OfferCard {
  constructor(public advertService: AdvertsService, public skillService: SkillService) { }

  advertId = input<string | null>(null);
  skillId: string | null = "";

  makeOffer() {
    const advertId = this.advertId();
    const skillId = this.skillId;

    if (!advertId || !skillId) return;

    this.advertService.makeOffer(advertId, skillId).subscribe({
      next: resp => console.log(resp),
      error: err => console.log(err)
    });
  }
}
