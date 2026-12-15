import { Component, input, signal, Signal } from '@angular/core';
import { ClickableComponent } from '../../../general/components/clickable-component/clickable-component';
import { OfferCard } from '../offer-card/offer-card';
import { IAdvertDataModel } from '../../models/IAdvertDataModel';

@Component({
  selector: 'app-advert-card',
  imports: [ClickableComponent, OfferCard],
  templateUrl: './advert-card.html',
  styleUrl: './advert-card.css',
})
export class AdvertCard {
  data = input<IAdvertDataModel>();

  chosenAdvert = signal<string | null>(null);

  chooseAdvert(id: string) {
    if (this.chosenAdvert()) {
      this.chosenAdvert.set(null);

    } else {
      this.chosenAdvert.set(id);
    }
  }
}
