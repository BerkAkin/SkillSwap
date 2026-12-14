import { Component, input } from '@angular/core';
import { IAdvertModel } from '../../models/IAdvertCard';
import { OfferCard } from '../offer-card/offer-card';

@Component({
  selector: 'app-advert-table',
  imports: [OfferCard],
  templateUrl: './advert-table.html',
  styleUrl: './advert-table.css',
})
export class AdvertTable {
  data = input<IAdvertModel[] | null>(null);
}
